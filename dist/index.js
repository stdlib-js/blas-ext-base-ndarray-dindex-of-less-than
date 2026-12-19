"use strict";var q=function(i,e){return function(){try{return e||i((e={exports:{}}).exports,e),e.exports}catch(r){throw (e=0, r)}};};var f=q(function(I,d){
var x=require('@stdlib/ndarray-base-numel-dimension/dist'),c=require('@stdlib/ndarray-base-stride/dist'),o=require('@stdlib/ndarray-base-offset/dist'),l=require('@stdlib/ndarray-base-data-buffer/dist'),s=require('@stdlib/ndarray-base-ndarraylike2scalar/dist'),m=require('@stdlib/ndarray-base-clip-index/dist'),g=require('@stdlib/blas-ext-base-dindex-of-less-than/dist').ndarray;function p(i){var e,r,v,u,n,a,t;return t=i[0],e=s(i[1]),r=s(i[2]),a=x(t,0),r=m(r,a),r>=a?-1:(a-=r,v=c(t,0),u=o(t)+v*r,n=g(a,e,l(t),v,u),n>=0&&(n+=r),n)}d.exports=p
});var h=f();module.exports=h;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
