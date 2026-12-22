#!/usr/bin/env python3
"""Build a neutral recolorable sneaker GLB from the source model.
Preserves all original geometry, UV data, normal maps, and PBR values.
Only replaces embedded base-color JPEGs. Requires Pillow.
"""
import io, json, struct, sys
from pathlib import Path
from PIL import Image, ImageOps, ImageEnhance, ImageFilter

EXPECTED={'Blue engineered knit mesh','Grey synthetic overlay','White heel counter','White flat lace','White EVA foam midsole','Black rubber','Black twill lining','Grey moulded plastic'}

def pad(data,fill=b' '):
    return data + fill*((-len(data))%4)

def build(src,dst):
    raw=Path(src).read_bytes()
    magic,version,length=struct.unpack_from('<4sII',raw,0)
    assert magic==b'glTF' and version==2 and len(raw)==length,'Invalid glTF header'
    json_size,ctype=struct.unpack_from('<I4s',raw,12)
    assert ctype==b'JSON'
    gltf=json.loads(raw[20:20+json_size])
    off=20+json_size
    binlen,btype=struct.unpack_from('<I4s',raw,off)
    assert btype==b'BIN\0'
    binary=bytearray(raw[off+8:off+8+binlen])
    assert EXPECTED <= {m.get('name') for m in gltf['materials']}
    done=set()
    for mat in gltf['materials']:
        if mat.get('name') not in EXPECTED:continue
        pbr=mat['pbrMetallicRoughness']
        tex=gltf['textures'][pbr['baseColorTexture']['index']]
        image_idx=tex['source']
        if image_idx not in done:
            ref=gltf['images'][image_idx]
            view=gltf['bufferViews'][ref['bufferView']]
            start=view.get('byteOffset',0)
            data=binary[start:start+view['byteLength']]
            img=Image.open(io.BytesIO(data)).convert('RGB')
            # Keep fabric weave and microcontrast. Previous texture compression
            # erased much of the original sneaker's photographic albedo.
            value=ImageOps.grayscale(img)
            value=ImageEnhance.Contrast(value).enhance(1.12)
            value=value.filter(ImageFilter.UnsharpMask(radius=1.1, percent=65, threshold=3))
            value=value.point(lambda x:max(161,min(250,round(206+(x-128)*0.50))))
            neutral=Image.merge('RGB',(value,value,value))
            output=io.BytesIO()
            neutral.save(output,'JPEG',quality=90,optimize=True)
            binary.extend(b'\0' * ((-len(binary))%4))
            image_bytes=output.getvalue()
            offset=len(binary)
            binary.extend(image_bytes)
            ref['bufferView']=len(gltf['bufferViews'])
            gltf['bufferViews'].append({'buffer':0,'byteOffset':offset,'byteLength':len(image_bytes)})
            ref['mimeType']='image/jpeg'
            done.add(image_idx)
        pbr['baseColorFactor']=[1,1,1,1]
    gltf['buffers'][0]['byteLength']=len(binary)
    gltf['asset'].setdefault('extras',{})['colorwayNeutralized']=True
    gltf['asset']['extras']['brandkicksTextureVersion']='v9-detail'
    js=pad(json.dumps(gltf,separators=(',',':')).encode())
    binchunk=pad(bytes(binary),b'\0')
    data=struct.pack('<4sII',b'glTF',2,28+len(js)+len(binchunk))
    data+=struct.pack('<I4s',len(js),b'JSON')+js
    data+=struct.pack('<I4s',len(binchunk),b'BIN\0')+binchunk
    Path(dst).write_bytes(data)
    print('Neutral GLB generated: ', len(data),'bytes; base-color textures neutralized: ',len(done))

if __name__=='__main__':
    build(sys.argv[1],sys.argv[2])
