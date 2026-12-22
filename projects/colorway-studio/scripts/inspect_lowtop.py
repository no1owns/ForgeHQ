#!/usr/bin/env python3
import json,struct,pathlib,collections,math
p=pathlib.Path('projects/colorway-studio/white-leather-sneaker.glb')
b=p.read_bytes();jl=struct.unpack_from('<I',b,12)[0];doc=json.loads(b[20:20+jl])
print('FILE',len(b),'materials',json.dumps(doc.get('materials',[]))[:3000])
print('MESHES',json.dumps(doc.get('meshes',[]))[:3000])
print('NODES',json.dumps(doc.get('nodes',[]))[:1600])
print('ACCESSORS',len(doc.get('accessors',[])),json.dumps(doc.get('accessors',[]))[:5500])
print('TEXTURES',json.dumps(doc.get('textures',[]))[:1200])
print('IMAGES',json.dumps(doc.get('images',[]))[:1200])
for i,m in enumerate(doc['meshes']):
 for prim in m['primitives']:
  a=doc['accessors'][prim['attributes']['POSITION']]
  print('POSITION',a.get('min'),a.get('max'),'count',a['count'],'indices',prim.get('indices'),'attrs',prim['attributes'])
