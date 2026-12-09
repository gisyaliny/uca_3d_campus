"use strict";

const campusFinishAssets=new URL("grounds/",document.currentScript.src);

// One-channel baked maps (sun shadow, lamp light; also immersive/building-stream.js).
// target() is the CustomShader that receives the texture as uniform `name`.
// The 2048 x 3072 shadow map has one channel. Loaded by URL, Cesium would
// upload it as RGBA (25 MB of GPU memory). Single channel halves that: R16F,
// because Cesium 1.127 gives RED + UNSIGNED_BYTE no sized (R8) format in WebGL2.
const halfOf=Uint16Array.from({length:256},(_,i)=>{   // byte/255 as IEEE half bits
  if(!i)return 0;const v=i/255,e=Math.floor(Math.log2(v));return ((e+15)<<10)+Math.round((v/2**e-1)*1024);
});
function campusSingleChannel(C,file,name,target){
  fetch(new URL(file,campusFinishAssets)).then(r=>{if(!r.ok)throw Error(file+" could not be opened.");return r.blob();})
    .then(createImageBitmap).then(bitmap=>{
      const {width:w,height:h}=bitmap,canvas=document.createElement("canvas");
      canvas.width=w;canvas.height=h;
      const g=canvas.getContext("2d",{willReadFrequently:true});g.drawImage(bitmap,0,0);bitmap.close();
      const rgba=g.getImageData(0,0,w,h).data,red=new Uint16Array(w*h);
      // Bottom row first: typed-array textures are not flipped the way image textures are.
      for(let y=0;y<h;y++){const from=(h-1-y)*w*4,to=y*w;for(let x=0;x<w;x++)red[to+x]=halfOf[rgba[from+4*x]];}
      if(!target().isDestroyed())target().setUniform(name,new C.TextureUniform({typedArray:red,width:w,height:h,
        pixelFormat:C.PixelFormat.RED,pixelDatatype:C.PixelDatatype.HALF_FLOAT,minificationFilter:C.TextureMinificationFilter.LINEAR,
        magnificationFilter:C.TextureMagnificationFilter.LINEAR}));
    }).catch(error=>console.warn("Baked ground light unavailable",file,error));
  // 1 x 1 until decoded; the shader treats that as "no shadow".
  return {type:C.UniformType.SAMPLER_2D,value:new C.TextureUniform({typedArray:new Uint16Array(1),width:1,height:1,
    pixelFormat:C.PixelFormat.RED,pixelDatatype:C.PixelDatatype.HALF_FLOAT})};
}

// Campus-space metres keep the grass and mapped contact continuous across batches.
function CampusSurfaceFinish(C){
  const surfaces=[
    ["#9fae80","#94a777","#acb58a","#839572","#829e78","#79845e"],
    ["#74767b","#85868a","#878789"],
    ["#d5cdbc","#b7b19e","#b0aba3","#c1bba9","#afa89a","#a29f94"],
    ["#ac7969","#bc907d","#b38e7c","#a17c6c"],
    ["#83b4ae","#80a9a6"],
    ["#d8cab3","#ece3d0"],
    ["#806c56"]
  ];
  function linear(hex){
    return Array.from({length:3},(_,i)=>{
      const s=parseInt(hex.slice(1+2*i,3+2*i),16)/255;
      return (s<.04045?s/12.92:((s+.055)/1.055)**2.4).toFixed(6);
    }).join(",");
  }
  const classify=surfaces.map((group,i)=>{
    const matches=group.map(hex=>"distance(rgb,vec3("+linear(hex)+")) < .005").join(" || ");
    return "if("+matches+") return "+(i+1)+".0;";
  }).join("\n");
  function field(file,repeat){
    return {type:C.UniformType.SAMPLER_2D,value:new C.TextureUniform({
      url:new URL(file,campusFinishAssets).href,repeat,
      minificationFilter:repeat?C.TextureMinificationFilter.LINEAR_MIPMAP_LINEAR:C.TextureMinificationFilter.LINEAR,
      magnificationFilter:C.TextureMagnificationFilter.LINEAR,maximumAnisotropy:repeat?4:1
    })};
  }
  const shader=new C.CustomShader({
    uniforms:{u_grassBlade:field("surface-kernels.jpg",true),u_groundContact:field("surface-contact.png",false),
      u_sunShadow:campusSingleChannel(C,"surface-shadow.jpg","u_sunShadow",()=>shader),
      // Street lamps' light, baked (scripts/bake_lamp_light.py); night only.
      u_lampLight:campusSingleChannel(C,"surface-lamps.jpg","u_lampLight",()=>shader),
      u_night:{type:C.UniformType.FLOAT,value:0}},
    varyings:{v_finish:C.VaryingType.FLOAT,v_surveyXY:C.VaryingType.VEC2},
    vertexShaderText:`
      float surfaceClass(vec3 rgb){${classify} return 0.0;}
      void vertexMain(VertexInput vsInput,inout czm_modelVertexOutput vsOutput){
        v_finish=surfaceClass(vsInput.attributes.color_0.rgb);
        v_surveyXY=vsInput.attributes.positionMC.xz*vec2(1.0,-1.0);
      }`,
    fragmentShaderText:`
      float grainSeed(vec2 cell){
        vec3 q=fract(vec3(cell.xyx)*.1031);
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float grain(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.0-2.0*f);
        return mix(mix(grainSeed(i),grainSeed(i+vec2(1,0)),f.x),
                   mix(grainSeed(i+vec2(0,1)),grainSeed(i+1.0),f.x),f.y);
      }
      void fragmentMain(FragmentInput fsInput,inout czm_modelMaterial material){
        if(v_finish<.5)return;
        vec2 p=v_surveyXY;
        // Baked shadows of buildings and crowns for the fixed campus sun
        // (scripts/bake_sun_shadows.py). Shaded ground keeps only the cool sky
        // light. Applied last so the lawn tone mixing below cannot dilute it.
        float sun=texture(u_sunShadow,(p+vec2(720.,1450.))/vec2(1536.,2304.)).r;
        if(textureSize(u_sunShadow,0).x<2)sun=0.;  // 1 × 1 placeholder while decoding
        vec3 shade=mix(vec3(1.),vec3(.50,.54,.62),sun*(1.-u_night));
        // Lamp pools: added as emission, so moonlight does not dim them.
        float lamp=texture(u_lampLight,(p+vec2(720.,1450.))/vec2(1536.,2304.)).r;
        vec3 glow=u_night*lamp*lamp*vec3(1.,.72,.42)*1.25;
        float pixel=max(length(dFdx(p)),length(dFdy(p)));
        if(pixel>.65){material.diffuse*=shade;material.emissive+=glow*material.diffuse;return;}
        float close=1.0-smoothstep(.035,.22,pixel);
        float tiny=1.0-smoothstep(.007,.045,pixel);
        float coarse=grain(p*.64)-.5;
        float coverage=1.0-smoothstep(.20,.65,pixel);
        vec3 contact=vec3(0.);
        if(v_finish<4.5){
          vec2 atlasUV=(p+vec2(720.,1450.))/vec2(1536.,2304.);
          contact=texture(u_groundContact,atlasUV).rgb;
          // Cesium binds a 1 × 1 white fallback during the initial decode.
          if(textureSize(u_groundContact,0).x<2)contact=vec3(0.);
          float shelter=clamp(contact.r*1.30+contact.b*.27,0.,1.);
          material.diffuse*=mix(vec3(1.),vec3(.67,.64,.61),shelter*coverage);
        }
        if(v_finish<1.5){
          float blade=texture(u_grassBlade,p/2.56).r-.5;
          if(textureSize(u_grassBlade,0).x<2)blade=0.;
          float grassVariation=grain(p*.24+coarse*.18)-.5;
          float worn=clamp(contact.g*(1.38+.35*coarse),0.,1.);
          // Unify overlapping lawn polygons while retaining the mapped woodland
          // and meadow tones at a distance.
          vec3 green=mix(material.diffuse,vec3(.279,.357,.174),.70);
          vec3 turf=green*mix(vec3(.80,.96,.67),vec3(1.13,.94,.74),worn);
          turf*=1.+.70*grassVariation+.25*coarse+.93*blade*close;
          material.diffuse=mix(material.diffuse,turf,coverage);
        }else if(v_finish<2.5){
          material.diffuse*=vec3(.86,.87,.88)*(1.0+.10*coarse+.22*(grain(p*65.)-.5)*tiny);
          float shoulder=(1.-smoothstep(.43,.98,contact.g))*coverage;
          material.diffuse*=mix(vec3(1.),vec3(1.18,1.10,.99),shoulder);
        }else if(v_finish<3.5 || v_finish>5.5){
          float flecks=(grain(p*48.)-.5)*tiny;
          material.diffuse*=1.0+.11*coarse+.15*flecks;
        }else if(v_finish<4.5){
          vec2 brick=p*mat2(.924,-.383,.383,.924)/vec2(.212,.103);
          brick.x+=.5*mod(floor(brick.y),2.0);
          vec2 edge=(.5-abs(fract(brick)-.5))*vec2(.212,.103);
          float joint=1.0-smoothstep(.001,.004+min(pixel,.02),min(edge.x,edge.y));
          float tint=grainSeed(floor(brick))-.5;
          material.diffuse*=1.0+.11*coarse+close*(tint*.30+joint*.32)+tiny*.10*(grain(p*60.)-.5);
        }else{
          float wobble=grain(p*.95);
          float waves=sin(p.x*11.+p.y*7.+wobble*4.)*.5+sin(p.y*17.-p.x*3.+wobble*5.)*.5;
          float crest=smoothstep(.4,.96,waves)*close;
          float fresnel=pow(1.0-clamp(abs(dot(normalize(material.normalEC),normalize(-fsInput.attributes.positionEC))),0.,1.),3.);
          material.diffuse=mix(vec3(.072,.23,.214),vec3(.29,.48,.49),fresnel*.7+wobble*.25);
          material.emissive+=vec3(.08,.13,.14)*crest;
          material.roughness=.30;
        }
        material.diffuse*=shade;
        material.emissive+=glow*material.diffuse;
      }`
  });
  if(typeof CampusEvening!=="undefined")CampusEvening.onChange(night=>{if(!shader.isDestroyed())shader.setUniform("u_night",night?1:0);});
  return shader;
}

// Night: street-lamp globes (grounds/street-lamps.glb material "globe") glow.
// Their light on the ground and walls is baked (scripts/bake_lamp_light.py).
function CampusLampGlow(C){
  const shader=new C.CustomShader({uniforms:{u_night:{type:C.UniformType.FLOAT,value:0}},
    fragmentShaderText:`
      void fragmentMain(FragmentInput fsInput,inout czm_modelMaterial material){
        if(distance(material.diffuse,vec3(.807,.723,.497))<.03)material.emissive+=u_night*vec3(1.,.80,.52)*2.4;
      }`});
  CampusEvening.onChange(night=>{if(!shader.isDestroyed())shader.setUniform("u_night",night?1:0);});
  return shader;
}
