function v(a,p){if(a===0)return Infinity;let t=0;while(a%p===0){a/=p;t++}return t}
const mod=(x,m)=>(x%m+m)%m;
function polys(a,m){let b=[1];for(const x of a){let c=Array(b.length+1).fill(0);for(let i=0;i<b.length;i++){c[i]=mod(c[i]-x*b[i],m);c[i+1]=mod(c[i+1]+b[i],m)}b=c}return b}
let cases=0, local=0, keys=0;
for(const [p,n,k] of [[2,2,4],[2,3,4],[2,4,4],[3,2,3],[3,3,3],[5,3,2],[7,3,2]]){
 const M=p**k,r=p**Math.ceil(k/n),seen=new Map();
 function go(a){if(a.length<n){for(let j=a.at(-1)??0;j<M;j++)go([...a,j]);return}
  const pol=polys(a,M),key=pol.join(),sig=a.map(x=>x%r).sort((x,y)=>x-y).join();if(seen.has(key)&&seen.get(key)!==sig)throw Error("collision");seen.set(key,sig);cases++;
  for(let s=0;s<k;s++)for(let b=0;b<Math.min(p**s,4);b++){const G=a.reduce((z,x)=>z+Math.min(s,v(x-b,p)),0);if(G>=k)continue;
   const tr=Array.from({length:n+1},(_,j)=>mod(pol.reduce((z,c,i)=>i<j?z:z+c*bin(i,j)*b**(i-j)*p**(s*j),0),M));
   if(Math.min(...tr.map(x=>v(x,p)))!==G)throw Error("Gauss");
   for(let c=0;c<p;c++){const cp=tr.map(x=>x/p**G%p);let mult=0;while(mult<cp.length&&mod(cp.reduce((z,x,i)=>i<mult?z:z+x*bin(i,mult)*c**(i-mult),0),p)===0)mult++;
    if(mult!==a.filter(x=>mod(x-b-p**s*c,p**(s+1))===0).length)throw Error("child");local++;
   }
  }
 }
 go([]);keys+=seen.size;
}
function bin(n,k){let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return z}
console.log({cases,local,keys});