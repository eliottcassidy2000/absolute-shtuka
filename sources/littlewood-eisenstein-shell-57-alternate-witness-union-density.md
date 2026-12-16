# Alternate inert witnesses amplify the shell-57 depth family

Keep the fixed-determinant index-two kernel and the [shell-57 seed (761,2022)](https://github.com/eliottcassidy2000/absolute-shtuka/blob/79607579fd0addcd1709d60a45dbd52d12a2d0c1/sources/littlewood-eisenstein-fixed-determinant-shell-57-grid.md). For each of the 28 odd-shell/sign conditions, allow **any** seed valuation-one inert prime at most 100,000. Every certified depth must still have a witness for every sign. The even shells already fail at 2 everywhere.

The density across all nonnegative depth pairs of this explicit union is exactly

[
\frac{2008192059877647974400}{476583104247096957829003280843507493733782974420724915179}
   \approx4.213\times10^{-36}.
]

This is **4.423 times** the density of the original named witness bank and **1.437 times** the best single named bank out of the 384 possible choices. It is the density of this finite collection of certificates, not the density of all depth pairs that exclude the shells.

## Why the union can be counted exactly

A sign-condition is a union of its available valuation-one tests. Expand each such clause by inclusion–exclusion over its nonempty subsets, then intersect across the 28 clauses. This gives 15,309 signed selections but just 1,728 different prime sets at the divisibility stage. All divisibility conditions in any one selection hold at the same seed. Their simultaneous first-level lattice is therefore the kernel of the maps ((a,b)\mapsto 7^a349^b\bmod p), translated to the seed, for the primes present in that selection.

Use the [skew-lattice and valuation character method](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c095fe639fd3e120c3b14533fb4da6a046ea635b/sources/ramanujan-eisenstein-shell-37-skew-lattice-and-valuation-density.md) to compute its index. On this lattice an active prime's next-digit character is onto and forbids a residue for every sign using that prime. Equal forbidden residues are counted only once; inactive primes impose no extra restriction because the seed passes. The additive targets at distinct active primes have coprime orders, so surjectivity to each implies surjectivity to their product. Multiply the surviving local fractions, then divide by the first-level lattice index to get the density in all depth pairs. Add these fractions with the inclusion–exclusion signs.

For example, replacing 4493 by the *larger* prime 9803 for shell 3 plus, and replacing 23 by 71 for shell 9 plus, gives the best single bank. The two replacements together reduce the first-level lattice index: these primes impose partly redundant conditions with the other witnesses. Neither smallest-prime selection nor multiplying per-sign probabilities correctly prices the full family. The expanded union also avoids committing to only one set of witnesses.

The replay records the alternate primes, validates valuation one at the seed, and computes the density. It reuses the published HNF update with modular products widened where necessary. The cap-100000 inventory was obtained by trial division of the 28 shifted values. The exact union count relies only on the finite inventory shown, not on the absence of other witnesses.

```js
let P;
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a, mod=(a,m)=>(a%m+m)%m;
function inv(a,m){let [r,s,x,y]=[a,m,1n,0n];while(s){const q=r/s;[r,s,x,y]=[s,r-q*s,y,x-q*y];}if(r!==1n)throw Error("inverse");return mod(x,m);}
function pw(a,n,m){let y=1n,x=BigInt(a),Q=BigInt(m);for(;n;n=Math.floor(n/2),x=x*x%Q)if(n%2)y=y*x%Q;return Number(y);}
function factors(n){let a=[];for(let d=2;d*d<=n;d++)if(n%d===0){a.push(d);while(n%d===0)n/=d;}return n>1?[...a,n]:a;}
const logMemo=new Map; function logsRaw(p,e){
 const m=p**e,L=p**(e-1)*(p-1),F=factors(L);let g=2;
 while(g%p===0||F.some(q=>pw(g,L/q,m)===1))g++;
 const B=Math.ceil(Math.sqrt(L)), T=new Map();
 for(let i=0,z=1;i<B;i++,z=z*g%m)T.set(z,i);
 const d=BigInt(pw(g,(L-B%L)%L,m)), mm=BigInt(m);
 function log(x0){let x=BigInt(x0);for(let i=0;i<=B;i++,x=x*d%mm)if(T.has(Number(x)))return (i*B+T.get(Number(x)))%L;throw Error("log");}
 return [log(7%m),log(349%m),L].map(BigInt);
}
function logs(p,e){let k=p+','+e;if(!logMemo.has(k))logMemo.set(k,logsRaw(p,e));return logMemo.get(k);} function HNF(e){
 let [a,b,c,L]=[1n,0n,1n,1n];
 for(const p of P){
  const [x,y,k]=logs(p,e);L=L*k/gcd(L,k);
  const A=mod(x*a,k), B=mod(x*b+y*c,k), d=gcd(A,k), s=k/d, j=d/gcd(d,B);
  const i=s===1n?0n:mod(-(B*j/d)*inv(A/d,s),s);
  const Anew=a*s;
  [a,b,c]=[Anew,mod(a*i+b*j,Anew),c*j];
  if(mod(x*a,k)||mod(x*b+y*c,k))throw Error("HNF");
 }
 return {a,b,c,L,index:a*c,gain:L*L/(a*c)};
}

let rows;
const W=(a,n,m)=>{let y=1n;for(;n;n>>=1n,a=a*a%m)if(n&1n)y=y*a%m;return y;};
let pre;
function rates(){
 let den=1n,num=1n;const out=[];
 for(const q of P.filter(x=>x>2)){
  const p=BigInt(q),m=p*p,N=W(7n,761n,m)*W(349n,2022n,m)%m;
  const A=(W(7n,pre.a,m)-1n)/p;
  const B=((W(7n,pre.b,m)*W(349n,pre.c,m))%m-1n)/p;
  const bad=new Set();
  for(const [t,a,b] of rows)for(const [s,which] of [[-6,a],[6,b]])if(which===q){
   const h=BigInt(t), F=mod(h*N+BigInt(s),m);
   if(F===0n||F%p!==0n)throw Error("invalid starting certificate");
   bad.add(mod(-F/p*inv(mod(h*N,p),p),p));
  }
  if(A===0n&&B===0n){out.push([q,0]);continue;}
  num*=p-BigInt(bad.size);den*=p;out.push([q,bad.size]);
 }
 return {out,num,den,ratio:Number(num)/Number(den),full:den};
}

const charts=[[1,[[17],[8699]]],[3,[[5],[4493,9803]]],[7,[[53],[5,701,7901]]],[9,[[11],[23,71]]],[13,[[5],[11]]],[19,[[827],[1493]]],[21,[[41,5039],[107]]],[25,[[47],[29]]],[27,[[101],[5]]],[31,[[11,269],[317]]],[37,[[23],[5,281]]],[39,[[7349],[167,5297]]],[43,[[5,197],[311]]],[49,[[14891],[1931]]]];
const clauses=charts.flatMap(([t,[A,B]])=>[[t,0,A],[t,1,B]]);
const E=[[4,2,2],[12,2,2],[16,2,2],[28,2,2],[36,2,2],[48,2,2],[52,2,2]];
let Z=0n,D=1n,tally=0;
const add=(n,d)=>{const g=gcd(D,d);Z=Z*(d/g)+n*(D/g);D=D/g*d;const v=gcd(Z,D);Z/=v;D/=v;};
const H=new Map;
function f(i,R,sign){
 if(i===clauses.length){
   const keys=[...new Set(R.map(x=>x[2]))].sort((a,b)=>a-b);P=keys;
   const k=keys.join();if(!H.has(k))H.set(k,HNF(1));pre=H.get(k);
   rows=R.map(([t,j,q])=>[t,j===0?q:-1,j===1?q:-1]);
   const a=rates();add(BigInt(sign)*a.num,a.den*pre.index);tally++;return;
 }
 let [t,j,V]=clauses[i];
 for(let s=1;s<(1<<V.length);s++){
  let L=V.flatMap((q,z)=>s>>z&1?[[t,j,q]]:[]);
  f(i+1,R.concat(L),L.length%2?sign:-sign);
 }
}
f(0,[],1);
if(Z!==2008192059877647974400n||
 D!==476583104247096957829003280843507493733782974420724915179n||
 tally!==15309||H.size!==1728)throw Error("union density");
const seed=7n**761n*349n**2022n;
for(const [t,j,V] of clauses)for(const q of V){
 const p=BigInt(q),F0=seed*BigInt(t)+BigInt(j?6:-6);
 if(q%3!==2||F0%p||!(F0%(p*p)))throw Error("certificate prime");
}
```
