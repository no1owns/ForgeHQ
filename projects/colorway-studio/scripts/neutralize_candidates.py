#!/usr/bin/env python3
"""Build brand-ready GLBs from authored CC BY source models.

Only selected diffuse/albedo textures are neutralized, retaining weave and
leather grain; geometry, UVs, normals, roughness and all authored panels stay
intact. Original authorship and copyright fields remain untouched.
"""
from pathlib import Path
from PIL import Image,ImageOps,ImageEnhance,ImageFilter
import io,json,struct,sys,copy
root=Path(__file__).resolve().parent.parent
config={
 'running-shoe.glb':('running-brandready.glb',{'Knit','Knit_Dark'}),
 'court-sneaker.glb':('court-brandready.glb',{'Leather_White','Leather_Green','Leather_Grey'})
}
def pad(b,c):return b+c*((-len(b))%4)
for name,(dstname,groups) in config.items():
 path=root/'candidates'/name
 raw=path.read_bytes()
 h=struct.unpack_from('<4sII',raw,0)
 assert h[0]==b'glTF' and h[1]==2 and h[2]==len(raw)
 jlen,typ=struct.unpack_from('<I4s',raw,12)
 assert typ==b'JSON'
 g=json.loads(raw[20:20+jlen])
 boff=20+jlen
 blen,btyp=struct.unpack_from('<I4s',raw,boff)
 assert btyp==b'BIN\0'
 binary=bytearray(raw[boff+8:boff+8+blen])
 converted={}
 for mat in g['materials']:
  if mat.get('name') not in groups:continue
  pbr=mat['pbrMetallicRoughness']
  original_texture=pbr.get('baseColorTexture')
  if not original_texture:continue
  tex=g['textures'][original_texture['index']]
  idx=tex['source']
  if idx not in converted:
   ref=g['images'][idx]
   bv=g['bufferViews'][ref['bufferView']]
   start=bv.get('byteOffset',0)
   original=binary[start:start+bv['byteLength']]
   img=Image.open(io.BytesIO(original)).convert('RGBA')
   luminance=ImageOps.grayscale(img)
   luminance=ImageEnhance.Contrast(luminance).enhance(1.05)
   luminance=luminance.filter(ImageFilter.UnsharpMask(radius=.9,percent=55,threshold=3))
   # Keep the texture microstructure. The albedo becomes neutral to accept
   # accurate brand tint factors; normal and roughness maps are unchanged.
   value=luminance.point(lambda x:max(153,min(253,round(219+(x-128)*.38))))
   white=Image.merge('RGBA',(value,value,value,img.getchannel('A')))
   buf=io.BytesIO();white.save(buf,'PNG',compress_level=6)
   image_data=buf.getvalue()
   binary.extend(b'\0'*((-len(binary))%4))
   offset=len(binary)
   binary.extend(image_data)
   view_id=len(g['bufferViews'])
   g['bufferViews'].append({'buffer':0,'byteOffset':offset,'byteLength':len(image_data)})
   image_id=len(g['images'])
   g['images'].append({'bufferView':view_id,'mimeType':'image/png','name':mat['name']+'_neutral'})
   newtexture=copy.deepcopy(tex)
   newtexture['source']=image_id
   texture_id=len(g['textures'])
   g['textures'].append(newtexture)
   converted[idx]=texture_id
  pbr['baseColorTexture']['index']=converted[idx]
  pbr['baseColorFactor']=[1,1,1,1]
 g['buffers'][0]['byteLength']=len(binary)
 g['asset'].setdefault('extras',{})['brandkicksNeutral']={'version':'v10','zones':sorted(groups),'originalSource':name}
 js=pad(json.dumps(g,separators=(',',':')).encode(),b' ')
 data=pad(bytes(binary),b'\0')
 content=struct.pack('<4sII',b'glTF',2,28+len(js)+len(data))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(data),b'BIN\0')+data
 out=root/'candidates'/dstname;out.write_bytes(content)
 assert len(content)==struct.unpack_from('<I',content,8)[0]
 print('BRAND_READY',dstname,'bytes',len(content),'neutralized images',len(converted),'materials',len(g['materials']))
