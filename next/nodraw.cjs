// Optional simulation/HUD acceleration for software-rendered browser tests.
// Never use for screenshots, visual evidence, GPU performance or render correctness.
module.exports=async page=>{
 if(process.env.NODRAW!=='1')return;
 await page.addInitScript(()=>{
  for(const T of [window.WebGLRenderingContext,window.WebGL2RenderingContext]){
   if(!T)continue;
   for(const name of ['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced','drawRangeElements'])
    if(typeof T.prototype[name]==='function')T.prototype[name]=function(){};
  }
 });
};
