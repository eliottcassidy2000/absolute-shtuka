# Exact rank-two repair of the degree-31 binary near-witness

The [degree-31 near-witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e777c73aaf8b9a5a0ef8660b2ebfd598b6791528/sources/heraclitus_project04_binary_four_trace_degree31_fourteen_directions.md) misses one direction. Its [rank-one repair price](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3ef9d93cdcd3dfd07984ca81ec9044d1558b085d/sources/project04-binary-degree31-near-witness-exact-rank-one-repair.md) is 50. Allowing polynomial corrections in any two fixed binary coefficient directions, and stripping **all** common content afterward, lowers the sharp price to **44**. This is a constrained repair result for that one vector, not a change to the unrestricted four-trace bracket.

## Fix two quotient traces, then enumerate actual CRT remainders

Let V be the published near-witness. A two-direction correction leaves unchanged a two-dimensional quotient, read by any independent pair a,b spanning its annihilator. If the corrected vector has common content g, then g divides gcd(a·V,b·V). After stripping g the quotient trace pair is (X,Y)=(a·V/g,b·V/g). Conversely, any primitive tuple with that quotient is reachable: multiply it by g and subtract V. The difference is in the coefficient plane annihilated by a,b.

The 15 nonzero directions split into three kernel directions and three blocks of four, indexed by nonzero pairs in F₂². A factor for a kernel direction must divide gcd(X,Y). A factor for one of the other blocks must divide Y, X, or X+Y, respectively, but not gcd(X,Y). These possibilities are from complete factorization, not a cheap list of initial CRT marks. Choose four distinct factors in each outer block and biject them with its four directions. Since a nonzero quotient trace is available at each such factor, it fixes the scalar of the residue, and therefore fixes the two remaining coordinates at each of the twelve factors.

At degree at most 43 the product of the twelve factors has degree strictly larger than the cap for every viable quotient. Thus the two free coordinates are exactly their canonical CRT remainders. Compute each of the three block contributions independently. A hash join on the coefficients above degree 43 matches all and only triples whose high coefficients cancel in both coordinates. It leaves 30,624 ordered candidates, none of which realizes all three kernel directions at nonzero residues. No trial of correction degree or early truncation is involved.

At degree 44 an explicit primitive witness is
```
(6482980006555, 3461666914, 33920570015580, 29947652744790).
```
Its traces at masks 2 and 13 agree exactly with V, so this is a valid rank-two correction with g=1. The directional gcds in mask order 1–15 are
```
2 3 61 13 97 19 37 67 31 59 47 55 11 25 7 .
```
Each is a distinct irreducible; all directional gcds are nonconstant whereas the coordinate gcd is 1.

## Replay

```js
const base=[1857034867n,3461666914n,2696719834n,2768651320n];
const deg=n=>n===0n?-1:n.toString(2).length-1;
function div(a,b){let q=0n,db=deg(b);for(let d=deg(a);d>=db;d=deg(a)){let j=BigInt(d-db);q^=1n<<j;a^=b<<j;}return [q,a];}
const rem=(a,b)=>div(a,b)[1];
function mul(a,b){let s=0n;for(;b;b>>=1n,a<<=1n)if(b&1n)s^=a;return s;}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a;}
function inv(a,m){let A=m,C=1n,D=0n;while(A){const [q,r]=div(a,A);[a,A]=[A,r];[C,D]=[D,C^mul(q,D)];}if(a!==1n)throw Error("inv");return rem(C,m);}
const q=(a,b)=>div(a,b)[0], pc=x=>((x&1)^((x>>1)&1)^((x>>2)&1)^((x>>3)&1)), read=(u,V)=>V.reduce((s,a,i)=>(u>>i)&1?s^a:s,0n);
const primes=[];for(let n=2n;n<65536n;n++){if(!(n&1n)&&n!==2n)continue;let yes=true;for(let p of primes){if(2*deg(p)>deg(n))break;if(!rem(n,p)){yes=false;break;}}if(yes)primes.push(n);}
const fcache=new Map();
function fact(n){if(fcache.has(n))return fcache.get(n);let x=n,s=[];for(const p of primes){if(2*deg(p)>deg(x))break;if(rem(x,p))continue;let e=0;while(!rem(x,p)){x=q(x,p);e++;}s.push([p,e]);}if(x>1n)s.push([x,1]);fcache.set(n,s);return s;}
const factors=n=>fact(n).map(x=>x[0]);
function dirs(a,b){return Array.from({length:15},(_,i)=>i+1).filter(x=>!pc(x&a)&&!pc(x&b));}
const models=[];for(let a=1;a<16;a++)for(let b=a+1;b<16;b++)if((a^b)>b){
 const n=dirs(a,b), A=read(a,base),B=read(b,base),G=gcd(A,B);
 const coords=[A,B,A^B];
 models.push({a,b,n,A,B,G,counts:[factors(G).length,...[B,A,A^B].map(p=>factors(p).filter(f=>rem(G,f)).length)],v:coords.map(deg)});
}
function allDiv(x){let L=[1n];for(const [p,e] of fact(x)){let A=[...L],y=1n;for(let i=1;i<=e;i++){y=mul(y,p);L.push(...A.map(x=>mul(x,y)));}}return L;}
const bins=[];
for(const {a,b,A,B,G} of models)for(const g of allDiv(G)){
 let X=q(A,g),Y=q(B,g),G0=gcd(X,Y),fz=factors(G0);
 let F=[Y,X,X^Y].map(p=>factors(p).filter(f=>rem(G0,f)).sort((a,b)=>deg(a)-deg(b)));
 if(F.some(a=>a.length<4))continue;
 bins.push({a,b,g,X,Y,G0,fz,F,cap:F.reduce((s,L)=>s+L.slice(0,4).reduce((a,b)=>a+deg(b),0),0)});
}
function basis(a,b){
 const U=[a,b];for(let n=1;n<16&&U.length<4;n++){let span=[0];for(const s of U)span=span.concat(span.map(x=>x^s));if(!span.includes(n))U.push(n);}
 return U;
}
function product(L){return L.reduce(mul,1n);}
function perm(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(y=>[x,...y]));}
function comb(L,k){if(!k)return [[]];return L.flatMap((v,i)=>L.length-i<k?[]:comb(L.slice(i+1),k-1).map(a=>[v,...a]));}
function hit(F,G,f){const x=rem(F,f),y=rem(G,f);return x===0n?(y!==0n?2:0):y===0n?1:x===y?3:0;}
function solvez(K,H,X,Y,F,G,mask){const V=[X,Y,F,G];return [1,2,4,8].map(j=>{const u=Array.from({length:16},(_,i)=>i).find(u=>K.reduce((a,k,i)=>(u>>i)&1?a^k:a,0)===j);return read(u,V);});}
function run(N){
 let checked=0,passes=0, best=null;
 for(const {a,b,g,X,Y,G0,fz,F} of bins){
 if(fz.length<3)continue;
 const K=basis(a,b), C=Array.from({length:3},(_,j)=>Array.from({length:15},(_,n)=>n+1).filter(n=>(pc(n&a)+2*pc(n&b))===j+1));
 for(const u of comb(F[0],4))for(const v of comb(F[1],4))for(const w of comb(F[2],4)){
 const arr=[u,v,w], as=arr.flat(), A=product(as);if(deg(A)<=N)continue; 
 const e=arr.map((fs,j)=>fs.map(f=>{const cof=q(A,f);return mul(cof,rem(mul(inv(rem(cof,f),f),rem(j===1?Y:X,f)),f));}));
 const P=e.map((vs,j)=>perm(C[j]).map(P=>vs.reduce(([a,b],val,i)=>[a^(pc(P[i]&K[2])?val:0n),b^(pc(P[i]&K[3])?val:0n)],[0n,0n])));
 const shift=BigInt(N+1),key=(x,y)=>String(x>>shift)+','+String(y>>shift);
 const map=new Map();
 for(const [x,y] of P[0])for(const [z,t] of P[1]){const l=key(x^z,y^t);if(!map.has(l))map.set(l,[]);map.get(l).push([x^z,y^t]);}
 for(const [x,y] of P[2])for(const [z,t] of map.get(key(x,y))??[]){
  checked++;const b=x^z,c=y^t;if(deg(b)>N||deg(c)>N)throw Error("hi");
  let m=0;for(const f of fz){const h=hit(b,c,f);if(h)m|=1<<h;}
  if(m!==14)continue;++passes;
  let ans=solvez(K,0,X,Y,b,c);const g1=ans.reduce(gcd);ans=ans.map(v=>q(v,g1));const d=Math.max(...ans.map(deg));if(!best||d<best.d)best={d,a:K[0],b:K[1],g:String(g),ans:ans.map(String)};
 }
 }
 }
 return {checked,passes,best,ignored:bins.filter(x=>x.fz.length>=3&&x.cap<=N).length};
}
const r=run(43);
if(r.checked!==30624||r.passes!==0||r.ignored!==0)throw Error(JSON.stringify(r));
const V=[6482980006555n,3461666914n,33920570015580n,29947652744790n];
if(read(2,V)!==read(2,base)||read(13,V)!==read(13,base)||V.reduce(gcd)!==1n||Math.max(...V.map(deg))!==44)throw Error("witness");
const H=[];
for(let j=1;j<=15;j++){
 const A=Array.from({length:15},(_,i)=>i+1).filter(i=>!pc(i&j)).map(i=>read(i,V)).reduce(gcd);
 if(A===1n||fact(A).length!==1||fact(A)[0][1]!==1)throw Error("direction");
 H.push(String(A));
}
if(H.join()!=="2,3,61,13,97,19,37,67,31,59,47,55,11,25,7")throw Error("gcds");
```

The [ternary sector test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ed5622f11939757b91cedf956e61d38bfb7be097/sources/project04-ternary-three-trace-excludes-degree-11.md) suggests solving the free coordinates from the named quotient sectors, the [Smith ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/eb81a171f4e1b49de55b366b112c59f5463b3092/translations/absolute-shtuka/project04-ground-denominator-smith-profile.md) suggests preserving the actual factors rather than their degree sum, and the [signed Pell prefix guard](https://github.com/eliottcassidy2000/math/blob/502ecadf9898e70d49e309b0a44ec72b943f0967/research/collatz-third-square-join-marked-prefix-congruence.md) suggests joining exact high-bit receipts before testing the remaining geometry.
