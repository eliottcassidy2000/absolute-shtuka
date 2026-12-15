const mod=(x,p)=>(x%p+p)%p;
function det(A,p){let sum=0;const n=A.length;function go(i,right,used,weight){if(i===n){sum=mod(sum+weight,p);return} for(let j=0;j<n;j++)if(!(used>>j&1)&&A[i][j]){let f=0;for(let k=j+1;k<n;k++)f+=(used>>k)&1;go(i+1,right,used|1<<j,mod(weight*A[i][j]*(f%2?-1:1),p));}}go(0,0,0,1);return sum}
function syl(f,g,p) {const d=f.length-1,e=g.length-1,n=d+e;return det(Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i<e?(f[d-(j-i)]??0):(g[e-(j-(i-e))]??0))),p)}
let c=0;for(const p of [2,3,5,7,11])for(let d=2;d<=7;d++)for(let x=0;x<p;x++)for(let z=0;z<p;z++){const f=[z,x,...Array(d-2).fill(0),1];if(syl(f,[0,1],p)!==mod((d%2?-1:1)*z,p))throw Error("resultant");c++}
function pow(a,n,p){let t=1;for(let i=0;i<n;i++)t=t*a%p;return t}
let pc=0;for(const p of [2,3,5]){const n=p+2;const pairs=new Map();function test(m){const t=Array.from({length:p},(_,x)=>m.reduce((s,k,i)=>(s+k*pow(i,x,p))%p,0)).join(",");const b=m.map(x=>x%p).join(",");if(pairs.has(t)&&pairs.get(t)!==b)throw Error("trace alias");pairs.set(t,b);pc++}function gen(a,k){if(a.length===p-1){test([...a,k]);return}for(let i=0;i<=k;i++)gen([...a,i],k-i)}gen([],n)}
console.log({resultants:c,spectra:pc});