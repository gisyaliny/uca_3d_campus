"use strict";

// The campus clock, sky and ambient light stay fixed across every streamed model.
const CampusEvening=(()=>{
  let modelOptions;
  function apply(C,viewer){
    const scene=viewer.scene;
    const time=C.JulianDate.fromIso8601("2025-10-15T23:20:00Z");
    viewer.clock.currentTime=time;
    viewer.clock.shouldAnimate=false;
    const enu=C.Transforms.eastNorthUpToFixedFrame(C.Cartesian3.fromDegrees(-92.457631,35.0779143));
    const direction=C.Matrix4.multiplyByPointAsVector(enu,new C.Cartesian3(.82,.25,-.50),new C.Cartesian3());
    scene.light=new C.DirectionalLight({direction:C.Cartesian3.normalize(direction,direction),
      color:C.Color.fromCssColorString("#ffe0c4"),intensity:1.14});
    if(scene.skyAtmosphere)scene.skyAtmosphere.show=false;
    if(scene.sun)scene.sun.show=false;
    if(scene.moon)scene.moon.show=false;
    scene.fog.enabled=false;
    scene.backgroundColor=C.Color.fromCssColorString("#e5c6b6");
    scene.skyBox=new C.SkyBox({sources:skyFaces(C,time,enu)});

    const ambient=C.DynamicEnvironmentMapManager.DEFAULT_SPHERICAL_HARMONIC_COEFFICIENTS.slice();
    ambient[0]=new C.Cartesian3(.67,.68,.72);
    modelOptions={environmentMapOptions:{enabled:false},imageBasedLighting:new C.ImageBasedLighting({
      sphericalHarmonicCoefficients:ambient,imageBasedLightingFactor:new C.Cartesian2(1,0)
    })};
  }
  function skyFaces(C,time,enu){
    // Project skybox rays to campus east/north/up once, when the scene opens.
    const local=C.Matrix3.transpose(C.Matrix4.getMatrix3(enu,new C.Matrix3()),new C.Matrix3());
    const basis=C.Matrix3.multiply(local,C.Transforms.computeTemeToPseudoFixedMatrix(time),new C.Matrix3());
    const faces={positiveX:(u,v)=>[1,-v,-u],negativeX:(u,v)=>[-1,-v,u],
      positiveY:(u,v)=>[u,1,v],negativeY:(u,v)=>[u,-1,-v],
      positiveZ:(u,v)=>[u,-v,1],negativeZ:(u,v)=>[-u,-v,-1]};
    const result={},size=64;
    for(const [name,ray] of Object.entries(faces)){
      const canvas=document.createElement("canvas");canvas.width=canvas.height=size;
      const ctx=canvas.getContext("2d"),img=ctx.createImageData(size,size);
      for(let y=0;y<size;y++)for(let x=0;x<size;x++){
        const [a,b,c]=ray(2*(x+.5)/size-1,1-2*(y+.5)/size);
        const norm=Math.hypot(a,b,c);
        const east=(basis[0]*a+basis[3]*b+basis[6]*c)/norm;
        const up=Math.max(0,(basis[2]*a+basis[5]*b+basis[8]*c)/norm);
        const t=Math.sqrt(up),warm=Math.pow(Math.max(0,-east),4)*(1-t);
        const i=4*(y*size+x);
        img.data[i]=213-103*t+32*warm;
        img.data[i+1]=202-73*t+3*warm;
        img.data[i+2]=202-41*t-27*warm;
        img.data[i+3]=255;
      }
      ctx.putImageData(img,0,0);result[name]=canvas;
    }
    return result;
  }
  return {apply,get modelOptions(){return modelOptions;}};
})();
