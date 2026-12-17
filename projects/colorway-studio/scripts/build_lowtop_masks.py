#!/usr/bin/env python3
"""Paint editable color masks in the original low-top's UV atlas.

This deliberately preserves the ORIGINAL one-material mesh. The previous
approach divided its overlapping scans into separate PBR material primitives
and introduced jagged colored facets. The new masks are blended in texture
space, not across triangle-level material boundaries.
"""
from pathlib import Path
import io, json, struct, collections
from PIL import Image, ImageDraw, ImageFilter
ROOT=Path(__file__).resolve().parent.parent
src=ROOT/'white-leather-sneaker.glb'
b=src.read_bytes()
assert b[:4]==b'glTF' and struct.unpack_from('<I',b,8)[0]==len(b)
jl=struct.unpack_from('<I',b,12)[0]
g=json.loads(b[20:20+jl])
blob_offset=20+jl+8
blob=b[blob_offset:]
prim=g['meshes'][0]['primitives'][0]
assert len(g['meshes'])==1 and len(g['meshes'][0]['primitives'])==1
def access(index):
    a=g['accessors'][index];v=g['bufferViews'][a['bufferView']]
    start=v.get('byteOffset',0)+a.get('byteOffset',0)
    kind={5126:'f',5125:'I',5123:'H',5121:'B'}[a['componentType']]
    cols={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']]
    step=struct.calcsize('<'+kind*cols)
    stride=v.get('byteStride',step)
    return [struct.unpack_from('<'+kind*cols,blob,start+i*stride) for i in range(a['count'])]
positions=access(prim['attributes']['POSITION'])
uvs=access(prim['attributes']['TEXCOORD_0'])
indices=[i[0] for i in access(prim['indices'])]
image=g['images'][g['textures'][g['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]
view=g['bufferViews'][image['bufferView']]
base=Image.open(io.BytesIO(blob[view.get('byteOffset',0):view.get('byteOffset',0)+view['byteLength']])).convert('RGB')
w,h=base.size
base.save(ROOT/'lowtop-original-albedo.jpg',quality=94,optimize=True)
# Union shared indices: original model has 799 small connected surface shells.
parent=list(range(len(positions)))
def find(i):
    while parent[i]!=i:
        parent[i]=parent[parent[i]]
        i=parent[i]
    return i
def union(a,b):
    a=find(a);b=find(b)
    if a!=b:parent[b]=a
faces=[]
for k in range(0,len(indices),3):
    tri=indices[k:k+3]
    union(tri[0],tri[1]);union(tri[0],tri[2])
    faces.append(tri)
groups=collections.defaultdict(list)
for tri in faces:groups[find(tri[0])].append(tri)
# Region keys match the existing configurator's six part controls.
names=['upper','overlay','heel','laces','midsole','outsole']
masks=[Image.new('L',(w,h),0) for _ in names]
draws=[ImageDraw.Draw(m) for m in masks]
for triangles in groups.values():
    verts={i for tri in triangles for i in tri}
    coords=[positions[i] for i in verts]
    x=sum(a[0] for a in coords)/len(coords)
    y=sum(a[1] for a in coords)/len(coords)
    z=sum(a[2] for a in coords)/len(coords)
    top=max(a[1] for a in coords)
    if top < -.29 or y < -.35: zone=5
    elif y < -.205:zone=4
    elif z > .50:zone=1
    elif z < -.58:zone=2
    elif y > .16:zone=3
    else:zone=0
    draw=draws[zone]
    for tri in triangles:
        uv=[(round(uvs[i][0]*(w-1)),round((1-uvs[i][1])*(h-1))) for i in tri]
        draw.polygon(uv,fill=255)
# Soften the border of each UV island without altering mesh normals or texture.
masks=[m.filter(ImageFilter.GaussianBlur(radius=5)) for m in masks]
for k in range(2):
    channels=[masks[k*3+i] for i in range(3)]
    out=Image.merge('RGB',tuple(channels))
    out.save(ROOT/('lowtop-color-mask-%d.png'%k),optimize=True)
    print('Created mask',k,'size', (ROOT/('lowtop-color-mask-%d.png'%k)).stat().st_size)
print('Original low-top preserved, atlas',w,h,'connected shells',len(groups),
      'output:',(ROOT/'lowtop-original-albedo.jpg').stat().st_size)
