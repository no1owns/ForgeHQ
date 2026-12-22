#!/usr/bin/env python3
"""Split a one-material lifestyle low-top into independently tintable glTF primitives.

This is a geometry-based preview segmentation, not a hand-authored leather
pattern. Keeps source vertices, normals, UVs, texture maps and mesh untouched.
Replaces only triangle index sets and creates region-specific PBR materials.
"""
import json, math, pathlib, struct, copy, collections
ROOT=pathlib.Path("projects/colorway-studio")
src=ROOT/"white-leather-sneaker.glb"
dst=ROOT/"white-leather-sneaker-editable.glb"
raw=src.read_bytes()
magic,version,total=struct.unpack_from("<4sII",raw,0)
assert magic==b"glTF" and version==2 and total==len(raw)
length,jkind=struct.unpack_from("<I4s",raw,12)
assert jkind==b"JSON"
doc=json.loads(raw[20:20+length])
off=20+length
blen,bkind=struct.unpack_from("<I4s",raw,off)
assert bkind==b"BIN\0"
blob=bytearray(raw[off+8:off+8+blen])
mesh=doc["meshes"][0]
assert len(mesh["primitives"])==1
prim=mesh["primitives"][0]
assert prim.get("mode",4)==4
assert "POSITION" in prim["attributes"] and "indices" in prim
def read_accessor(i):
 a=doc["accessors"][i]; v=doc["bufferViews"][a["bufferView"]]
 st=v.get("byteOffset",0)+a.get("byteOffset",0)
 cnt=a["count"]; t=a["componentType"]; n={"SCALAR":1,"VEC2":2,"VEC3":3,"VEC4":4}[a["type"]]
 fmt={5126:"f",5125:"I",5123:"H",5121:"B"}[t]; size=struct.calcsize("<"+fmt)
 stride=v.get("byteStride",size*n)
 out=[]
 for j in range(cnt):
  out.append(struct.unpack_from("<"+fmt*n,blob,st+j*stride))
 return out
vertices=read_accessor(prim["attributes"]["POSITION"])
faces=read_accessor(prim["indices"])
assert len(faces)%3==0
bounds=doc["accessors"][prim["attributes"]["POSITION"]]
low=bounds["min"];high=bounds["max"]
norm=lambda n,axis:(n-low[axis])/(high[axis]-low[axis])
zones=["Leather toe","Leather quarter","Leather heel","Collar & tongue","Sole edge","Rubber base"]
colors=["#F5F3EF","#EBE9E3","#EFEDE7","#E8E6E0","#E7E6E1","#292B2A"]
byzone={z:[] for z in zones}
# Keep connected mesh shells intact: this source file contains separate
# modeled surfaces for quarter panels, lacing, sole and smaller details.
# Cutting individual triangles by XYZ coordinate created unacceptable zigzags.
vertex_count=len(vertices)
parent=list(range(vertex_count))
def find(x):
    while parent[x]!=x:
        parent[x]=parent[parent[x]]
        x=parent[x]
    return x
def union(a,b):
    aa=find(a);bb=find(b)
    if aa!=bb:parent[bb]=aa
triangles=[]
for at in range(0,len(faces),3):
    ids=[faces[at+j][0] for j in range(3)]
    union(ids[0],ids[1]);union(ids[0],ids[2])
    triangles.append(ids)
components={}
for ids in triangles:
    components.setdefault(find(ids[0]),[]).append(ids)
for shell in components.values():
    ids=list({i for tri in shell for i in tri})
    points=[vertices[i] for i in ids]
    x=sum(p[0] for p in points)/len(points)
    y=sum(p[1] for p in points)/len(points)
    z=sum(p[2] for p in points)/len(points)
    lowest=min(p[1] for p in points)
    highest=max(p[1] for p in points)
    # Classify the *entire* connected surface, not triangles within it.
    # This aligns region edges with preexisting mesh-shell boundaries.
    if highest<-.29 or y<-.35:
        zone="Rubber base"
    elif y<-.205:
        zone="Sole edge"
    elif z>.50:
        zone="Leather toe"
    elif z<-.58:
        zone="Leather heel"
    elif y>.16:
        zone="Collar & tongue"
    else:
        zone="Leather quarter"
    for tri in shell: byzone[zone].extend(tri)
print('Connected material surfaces',len(components),'partitioned by intact mesh shells')
assert sum(map(len,byzone.values()))==len(faces)
assert all(len(byzone[z])>=3 for z in zones),{z:len(v) for z,v in byzone.items()}
original=doc["materials"][prim.get("material",0)]
doc["materials"]=[]
newprims=[]
for idx,zone in enumerate(zones):
 mat=copy.deepcopy(original)
 mat["name"]=zone
 pbr=mat.setdefault("pbrMetallicRoughness",{})
 # Leather/foam/rubber are not metallic. Original asset had metallic=1.
 pbr["metallicFactor"]=0.0
 pbr["roughnessFactor"]=0.72 if idx<4 else 0.91
 pbr["baseColorFactor"]=[1,1,1,1]
 doc["materials"].append(mat)
 while len(blob)%4:blob.append(0)
 start=len(blob)
 ids=byzone[zone]
 blob.extend(struct.pack("<"+"I"*len(ids),*ids))
 view_index=len(doc["bufferViews"])
 doc["bufferViews"].append({"buffer":0,"byteOffset":start,"byteLength":len(ids)*4,"target":34963})
 accessor_index=len(doc["accessors"])
 doc["accessors"].append({"bufferView":view_index,"byteOffset":0,"componentType":5125,"count":len(ids),"type":"SCALAR"})
 fresh=copy.deepcopy(prim)
 fresh["indices"]=accessor_index
 fresh["material"]=idx
 newprims.append(fresh)
mesh["primitives"]=newprims
doc["buffers"][0]["byteLength"]=len(blob)
doc["asset"].setdefault("extras",{})["brandkicksPartition"]="connected-shells-v2"
js=json.dumps(doc,separators=(",",":")).encode()
js+=b" "*((-len(js))%4)
blob.extend(b"\0"*((-len(blob))%4))
glb=struct.pack("<4sII",b"glTF",2,28+len(js)+len(blob))+struct.pack("<I4s",len(js),b"JSON")+js+struct.pack("<I4s",len(blob),b"BIN\0")+blob
dst.write_bytes(glb)
print("Created",dst,len(glb),"bytes;",len(newprims),"separate editable materials, regions", {z:len(byzone[z])//3 for z in zones})
assert sum(doc["accessors"][p["indices"]]["count"] for p in newprims)==len(faces)
