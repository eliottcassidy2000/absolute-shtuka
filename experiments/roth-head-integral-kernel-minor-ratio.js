const G=(a,b)=>b?G(b,a%b):Math.abs(a);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const R=Array.from({length:125},(_,i)=>[i%5-2,Math.floor(i/5)%5-2,Math.floor(i/25)-2]);
let rows=0, primes=0;
for(const a of R)for(const b of R){const c=cross(a,b),g=c.reduce(G,0);if(!g)continue;
const prim=c.map(x=>x/g);
for(const e of [[1,2,3],[2,-1,3],[0,0,1]]) {if(dot(a,prim)||dot(b,prim))throw Error("kernel");
const d=dot(e,c);if(Math.abs(dot(e,prim))!==Math.abs(d)/g)throw Error("minor ratio");
for(const p of [2,3,5]){if(g%p===0)continue;const M=x=>(x%p+p)%p;let exists=false;
for(let j=0;j<p**3;j++){let v=[j%p,Math.floor(j/p)%p,Math.floor(j/p**2)];if(!M(dot(a,v))&&!M(dot(b,v))&&M(dot(e,v)))exists=true;}
if(exists!==(d%p!==0))throw Error("good reduction");primes++;}
rows++;
}}
console.log({rows,primes});