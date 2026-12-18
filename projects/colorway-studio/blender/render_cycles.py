#!/usr/bin/env python3
"""BrandKicks offline product photography using Blender Cycles.

Run: blender -b -t 2 --python render_cycles.py -- --shoe runner --scene winter
     --brand figma --samples 64 --width 1600 --height 1100 --out /tmp/shoe.png

Never substitutes a photo for the customer's actual 3D colorway. Render specs
are portable JSON and compatible with the in-browser export action.
"""
import argparse, json, math, os, random, sys
from pathlib import Path

import bpy
from mathutils import Vector, noise

ROOT = Path(__file__).resolve().parent.parent
FILES = {
    "runner": ROOT / "candidates" / "running-brandready.glb",
    "lifestyle": ROOT / "candidates" / "court-brandready.glb",
}
GROUPS = {
    "runner": {
        "upper": ["Knit", "Knit_Dark"],
        "overlay": ["Film", "Film_Dark"],
        "heel": ["Shell"],
        "laces": ["Lace"],
        "midsole": ["Foam"],
        "outsole": ["Rubber_Tread"],
        "lining": ["Lining", "Insole", "Dark"],
        "eyelets": ["Accent", "Aglet"],
    },
    "lifestyle": {
        "upper": ["Leather_White"],
        "overlay": ["Leather_Grey"],
        "heel": ["Leather_Green"],
        "laces": ["Lace_White"],
        "midsole": ["Cupsole"],
        "outsole": ["Gum_Tread"],
        "lining": ["Lining", "Lining_White", "Insole"],
        "eyelets": ["Aglet", "Thread", "Dark"],
    },
}
PALETTES = {
    "figma": ["#F24E1E", "#0ACF83", "#1ABCFE"],
    "spotify": ["#1ED760", "#191414", "#FFFFFF"],
    "slack": ["#4A154B", "#36C5F0", "#ECB22E"],
    "stripe": ["#635BFF", "#0A2540", "#F6F9FC"],
    "adobe": ["#EB1000", "#171717", "#FFFFFF"],
    "notion": ["#1B1B1B", "#F7F7F5", "#C7C4BB"],
    "salesforce": ["#0176D3", "#D8EDFF", "#032D60"],
    "custom": ["#294A6D", "#E9EDE7", "#E2A84E"],
}

def parse():
    ap=argparse.ArgumentParser()
    ap.add_argument('--shoe',choices=list(FILES),default='runner')
    ap.add_argument('--scene',choices=['winter','studio'],default='winter')
    ap.add_argument('--brand',choices=list(PALETTES),default='figma')
    ap.add_argument('--treatment',choices=['balanced','tonal','statement'],default='balanced')
    ap.add_argument('--colors',nargs=3,metavar=('PRIMARY','SECONDARY','ACCENT'))
    ap.add_argument('--spec',help='Portable BrandKicks render brief JSON')
    ap.add_argument('--samples',type=int,default=64)
    ap.add_argument('--width',type=int,default=1600)
    ap.add_argument('--height',type=int,default=1100)
    ap.add_argument('--out',default='brandkicks-cycles.png')
    a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
    args=ap.parse_args(a)
    if args.spec:
        data=json.loads(Path(args.spec).read_text())
        args.shoe=data.get('shoe',args.shoe)
        args.scene=data.get('scene',args.scene)
        args.treatment=data.get('treatment',args.treatment)
        args.brand=data.get('brand',args.brand)
        args.colors=data.get('palette',args.colors)
        if 'parts' in data:args.part_colors=data['parts']
        else:args.part_colors={}
    else: args.part_colors={}
    assert args.shoe in FILES and args.scene in ('studio','winter')
    assert args.treatment in ('balanced','statement','tonal')
    assert args.samples>0 and args.samples<=512
    assert 256<=args.width<=3000 and 256<=args.height<=3000
    return args

def linear(v):
    return v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4

def rgba(h):
    assert isinstance(h,str) and len(h)==7 and h[0]=='#' and all(c in '0123456789abcdefABCDEF' for c in h[1:]), h
    return tuple(linear(int(h[i:i+2],16)/255) for i in (1,3,5))+(1.0,)

def palette(args):
    p=args.colors or PALETTES[args.brand]
    assert len(p)==3
    p=[x.upper() for x in p]
    primary,secondary,accent=p
    if args.treatment=='statement':
        return dict(upper=accent,overlay=primary,heel=secondary,laces='#F7F5F0',midsole='#EFEDE8',outsole='#252525',lining='#252525',eyelets=accent)
    if args.treatment=='tonal':
        return dict(upper=primary,overlay=primary,heel=primary,laces=secondary,midsole=secondary,outsole='#333333',lining='#333333',eyelets=accent)
    return dict(upper=primary,overlay=secondary,heel=accent,laces='#F7F5F0',midsole='#EDEAE4',outsole='#292A29',lining='#292A29',eyelets=accent)

def reset():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    for world in bpy.data.worlds:
        if world.users==0:bpy.data.worlds.remove(world)

def import_shoe(path, shoe, color_by_part):
    assert path.exists(),f"Missing GLB {path}"
    existing=set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(path))
    imported=list(set(bpy.data.objects)-existing)
    meshes=[o for o in imported if o.type=='MESH']
    assert meshes,'No shoe mesh imported'
    materials={m.name:m for o in meshes for m in o.data.materials if m}
    mapped=set()
    for key,names in GROUPS[shoe].items():
        assert any(x in materials for x in names),f"Missing '{key}' material zone: {names}"
        for name in names:
            if name not in materials:continue
            mapped.add(name)
            mat=materials[name]
            mat.use_nodes=True
            bsdf=next((n for n in mat.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None)
            if not bsdf:continue
            wanted=rgba(color_by_part[key])
            # Input Base Color may already have a texture connection. GLTF
            # importer emits a texture * mix color chain; updating baseColorFactor
            # nodes in-place would require tracing that tree. Instead multiply
            # the original neutral albedo directly before the shader input.
            dest=bsdf.inputs.get('Base Color')
            if not dest:continue
            nodes=mat.node_tree.nodes
            links=mat.node_tree.links
            linked=dest.links[0] if dest.is_linked else None
            source_socket=linked.from_socket if linked else None
            if linked:links.remove(linked)
            mix=nodes.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY'
            mix.inputs[0].default_value=1.0
            if source_socket:links.new(source_socket,mix.inputs[1])
            else:mix.inputs[1].default_value=(.92,.92,.92,1.0)
            mix.inputs[2].default_value=wanted
            links.new(mix.outputs[0],dest)
            metallic=bsdf.inputs.get('Metallic')
            if metallic:metallic.default_value=.08 if name=='Aglet' else 0
            rough=bsdf.inputs.get('Roughness')
            if rough and not rough.is_linked:
                rough.default_value=.91 if key in ('outsole','lining') else .76 if key in ('upper','laces') else .66
    assert len(mapped)>=8,(shoe,mapped)
    # Preserve imported hierarchy by parenting only top-level roots to a
    # common transform (without changing local transforms).
    roots=[o for o in imported if o.parent not in imported]
    points=[o.matrix_world @ Vector(corner) for o in meshes for corner in o.bound_box]
    lo=Vector(tuple(min(p[i] for p in points) for i in range(3)))
    hi=Vector(tuple(max(p[i] for p in points) for i in range(3)))
    length=max(hi.x-lo.x,hi.y-lo.y)
    assert length>0,'GLB has zero-size geometry'
    factor=.37/length
    root=bpy.data.objects.new('BRANDKICKS_shoe_root',None)
    bpy.context.scene.collection.objects.link(root)
    for o in roots:
        transform=o.matrix_world.copy()
        o.parent=root
        o.matrix_world=transform
    root.scale=(factor,)*3
    root.location=(-((lo.x+hi.x)/2)*factor,-((lo.y+hi.y)/2)*factor,-lo.z*factor+.0003)
    bpy.context.view_layer.update()
    coords=[o.matrix_world @ Vector(corner) for o in meshes for corner in o.bound_box]
    bounds=[(min(v[i] for v in coords),max(v[i] for v in coords)) for i in range(3)]
    print('BRANDKICKS_IMPORT',shoe,'meshes',len(meshes),'mapped',sorted(mapped),'bounds',bounds)
    return bounds

def orient_to(obj,point):
    direction=Vector(point)-obj.location
    obj.rotation_euler=direction.to_track_quat('-Z','Y').to_euler()

def world(scene,kind):
    w=bpy.data.worlds.new('Photographic HDRI')
    scene.world=w;w.use_nodes=True
    nodes=w.node_tree.nodes;nodes.clear()
    env=nodes.new('ShaderNodeTexEnvironment')
    path=ROOT/'scenes'/('winter-light-1k.hdr' if kind=='winter' else 'studio-light-1k.hdr')
    if path.exists():env.image=bpy.data.images.load(str(path),check_existing=True)
    bg=nodes.new('ShaderNodeBackground');bg.inputs['Strength'].default_value=.50 if kind=='winter' else .8
    output=nodes.new('ShaderNodeOutputWorld')
    w.node_tree.links.new(env.outputs['Color'],bg.inputs['Color'])
    w.node_tree.links.new(bg.outputs['Background'],output.inputs['Surface'])

def principled(name,base,roughness=.8,subsurface=0):
    mat=bpy.data.materials.new(name);mat.use_nodes=True
    node=mat.node_tree.nodes.get('Principled BSDF')
    node.inputs['Base Color'].default_value=base
    node.inputs['Roughness'].default_value=roughness
    if 'Subsurface Weight' in node.inputs:node.inputs['Subsurface Weight'].default_value=subsurface
    return mat

def surface_winter(bounds):
    random.seed(42)
    # Physically modeled snow: tiny crystal variation, low-frequency drift,
    # and a shallow depression under the center of the shoe.
    # Shadows are genuine Cycles path-traced occlusion, not canvas ellipses.
    grid=146;size=2.2
    vertices=[];faces=[]
    lx=max(.17,(bounds[0][1]-bounds[0][0])*.70)
    ly=max(.13,(bounds[1][1]-bounds[1][0])*.70)
    for y in range(grid+1):
        vy=(y/grid-.5)*size
        for x in range(grid+1):
            vx=(x/grid-.5)*size
            n=Vector((vx*2.7,vy*2.7,2.4))
            large=noise.noise(n)*.011
            granular=noise.noise(n*8.1)*.0011
            d=((vx/lx)**2+(vy/ly)**2)
            indent=-.003*math.exp(-d*1.9)
            z=large+granular+indent+.0004
            vertices.append((vx,vy,z))
    for y in range(grid):
        for x in range(grid):
            i=y*(grid+1)+x
            faces.append((i,i+1,i+grid+2,i+grid+1))
    mesh=bpy.data.meshes.new('SnowGeometry')
    mesh.from_pydata(vertices,[],faces);mesh.update()
    obj=bpy.data.objects.new('Real snow with micro relief',mesh)
    bpy.context.collection.objects.link(obj)
    for face in mesh.polygons:face.use_smooth=True
    mat=principled('Snow crystals · rough ice',(.68,.74,.80,1),.91,.06)
    nodes=mat.node_tree.nodes;links=mat.node_tree.links
    bsdf=nodes.get('Principled BSDF')
    # Project the licensed real-snow plate onto the 3D snowy ground.
    # Mesh relief and path-traced shadows are still physical, but the albedo
    # gets photographic variation that procedural white snow lacks.
    albedo_path=ROOT/'scenes'/'winter-snow.jpg'
    if albedo_path.exists():
        photo=nodes.new('ShaderNodeTexImage')
        photo.image=bpy.data.images.load(str(albedo_path),check_existing=True)
        photo.extension='EXTEND'
        coord=nodes.new('ShaderNodeTexCoord')
        links.new(coord.outputs['Generated'],photo.inputs['Vector'])
        lum=nodes.new('ShaderNodeRGBToBW')
        links.new(photo.outputs['Color'],lum.inputs['Color'])
        ramp=nodes.new('ShaderNodeValToRGB')
        ramp.color_ramp.elements[0].position=.12
        ramp.color_ramp.elements[0].color=(.53,.58,.64,1)
        ramp.color_ramp.elements[1].position=.96
        ramp.color_ramp.elements[1].color=(.91,.93,.96,1)
        links.new(lum.outputs['Val'],ramp.inputs['Fac'])
        links.new(ramp.outputs['Color'],bsdf.inputs['Base Color'])
    tex=nodes.new('ShaderNodeTexNoise')
    tex.inputs['Scale'].default_value=330
    tex.inputs['Detail'].default_value=3.0
    bump=nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value=.21
    bump.inputs['Distance'].default_value=.0013
    links.new(tex.outputs['Fac'],bump.inputs['Height'])
    links.new(bump.outputs['Normal'],bsdf.inputs['Normal'])
    obj.data.materials.append(mat)
    # Scatter tiny ice grains sparsely around shoe; don't intersect upper.
    crystal=principled('Sparse frost crystals',(.85,.92,.98,1),.22)
    for i in range(85):
        x=random.uniform(-.65,.65);y=random.uniform(-.5,.5)
        if abs(x)<.19 and abs(y)<.14:continue
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=0,radius=random.uniform(.0008,.0025),location=(x,y,.004))
        g=bpy.context.object;g.name='Ice grain %03d'%i;g.data.materials.append(crystal)

def surface_studio():
    bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.004))
    plane=bpy.context.object;plane.name='Matte photographic sweep'
    plane.data.materials.append(principled('Warm ivory studio',(.76,.73,.68,1),.84))

def area(name,pos,power,size,color,target):
    data=bpy.data.lights.new(name,'AREA')
    obj=bpy.data.objects.new(name,data);bpy.context.collection.objects.link(obj)
    obj.location=pos;data.energy=power;data.shape='DISK';data.size=size;data.color=color
    orient_to(obj,target)

def camera(bounds,scene):
    # Aim at the physically normalized product. Orthographic commercial
    # product angle preserves dimensions and eliminates forced perspective.
    length_x=bounds[0][1]-bounds[0][0]
    length_y=bounds[1][1]-bounds[1][0]
    if length_x>=length_y:direction=Vector((1.0,-.82,.68))
    else:direction=Vector((.83,-1.0,.67))
    data=bpy.data.cameras.new('BrandKicks 70mm product camera')
    obj=bpy.data.objects.new('BrandKicks camera',data)
    bpy.context.collection.objects.link(obj)
    obj.location=direction.normalized()*1.07+Vector((0,0,.10))
    orient_to(obj,(0,0,.067))
    data.type='ORTHO';data.ortho_scale=.49 if scene=='winter' else .54
    data.lens=70
    bpy.context.scene.camera=obj

def render(args):
    reset()
    scene=bpy.context.scene
    scene.render.engine='CYCLES'
    scene.cycles.samples=args.samples
    scene.cycles.use_denoising=False  # Ubuntu apt Blender lacks OpenImageDenoiser
    if hasattr(bpy.context.view_layer.cycles,'use_denoising'):
        bpy.context.view_layer.cycles.use_denoising=False
    scene.render.resolution_x=args.width
    scene.render.resolution_y=args.height
    scene.render.resolution_percentage=100
    scene.render.image_settings.file_format='PNG'
    scene.render.image_settings.color_mode='RGBA'
    scene.render.film_transparent=False
    scene.view_settings.view_transform='AgX'
    scene.view_settings.look='AgX - Medium High Contrast'
    color_by_part=palette(args)
    color_by_part.update({k:v for k,v in args.part_colors.items() if k in GROUPS[args.shoe]})
    color_by_part={k:color_by_part[k] for k in GROUPS[args.shoe]}
    bounds=import_shoe(FILES[args.shoe],args.shoe,color_by_part)
    world(scene,args.scene)
    if args.scene=='winter':surface_winter(bounds)
    else:surface_studio()
    area('Giant softbox',(-.62,-.44,.93),34,1.05,(.91,.95,1.0),(0,0,0))
    area('Cool rim',(.55,.35,.65),28,.75,(.82,.90,1.0),(0,0,.06))
    area('Subtle fill',(-.2,.67,.48),11,.85,(1,1,1),(0,0,0))
    camera(bounds,args.scene)
    out=Path(args.out).expanduser().resolve()
    out.parent.mkdir(parents=True,exist_ok=True)
    scene.render.filepath=str(out)
    bpy.ops.render.render(write_still=True)
    if not out.exists() or out.stat().st_size<5000:raise RuntimeError('Render did not produce PNG')
    manifest={
      'shoe':args.shoe,'scene':args.scene,'brand':args.brand,'treatment':args.treatment,
      'palette':args.colors or PALETTES[args.brand],
      'parts':color_by_part,'samples':args.samples,'width':args.width,'height':args.height,
      'renderer':'Blender Cycles','image':out.name,'bytes':out.stat().st_size,
      'license':'Original models: vinish.dev CC BY 4.0; HDRI: Poly Haven CC0'
    }
    out.with_suffix('.json').write_text(json.dumps(manifest,indent=2))
    print('BRANDKICKS_RENDER_SUCCESS',json.dumps(manifest))

if __name__=='__main__':
    render(parse())
