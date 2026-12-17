// Adapt the bundled glass shader at build time. Keep the native app package intact.
const fs = require('fs')
function patch(source, from, to) {
  if (!source.includes(from)) throw Error('Unexpected open-bot-avatar renderer: '+from)
  return source.replace(from,to)
}
module.exports = {name:'glass-morph',setup(build){
 build.onLoad({filter:/dom\/glass\/(renderer|shaders)\.js$/},({path})=>{
   let s=fs.readFileSync(path,'utf8')
   if(path.endsWith('shaders.js')){
     // Blended glass can extend in front of either original eye depth.
     s=patch(s,'p.z <= e.w + 2.5','(phase > 0.0 || p.z <= e.w + 2.5)')
     s=patch(s,'uniform highp sampler3D volumeField;',`uniform highp sampler3D volumeField;
uniform highp sampler3D nextField;
uniform float phase;`)
     s=patch(s,'float sdInsidePos = texture(volumeField, uvw).r;',`
  float sdInsidePos = texture(volumeField, uvw).r;
  if (phase > 0.0) {
    float dest = texture(nextField, uvw).r;
    // A rounded middle volume keeps the face together as leaves and points emerge.
    float bridge = 25.0-length((q-vec3(50.,53.,0.))*vec3(.89,1.,1.35));
    float bulge = 4.0*phase*(1.0-phase);
    sdInsidePos = mix(mix(sdInsidePos,dest,phase),bridge,.56*bulge*bulge);
  }`)
   }else{
     // A common sampling box makes points on the two surfaces correspond.
     s=patch(s,'const maxHalfZ = Math.max(2, ...vol.parts.map((p) => p.depth / 2)) + 1.0;', 'const maxHalfZ = 30;')
     s=patch(s,'const b = vol.bounds;', 'const b = {minX:5,minY:5,maxX:95,maxY:95};')
     s=patch(s,'const b = shape.bounds;', 'const b = isCapsule(shape)?shape.bounds:{minX:5,minY:5,maxX:95,maxY:95};')
     s=patch(s,'gl.uniform1i(u.volumeField, 0);',`gl.uniform1i(u.volumeField, 0);
       gl.uniform1i(uniform('nextField'),2);
       const phaseLocation=uniform('phase');`)
     s=patch(s,'const { cx, cy, radius } = baked;',`const next = look.destination ? shapeOf(look.destination,scale>=1.4) : baked;
       const { cx, cy, radius } = baked;`)
     s=patch(s,'if (shown.baked === baked', 'if (!look.phase && !shown.phase && shown.baked === baked')
     s=patch(s,'shown.baked = baked;',`shown.phase=look.phase||0;
       gl.uniform1f(phaseLocation,shown.phase);
       gl.activeTexture(gl.TEXTURE2);
       gl.bindTexture(gl.TEXTURE_3D,next.texture??dummyTex);
       shown.baked = baked;`)
   }
   return {contents:s}
 })
}}
