# Exact wild canonical dual-repair census

22 Dec 2026. Implements the [marked local dual repair theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/797710fa8616abcd12c3f3617d4da64ba808a98d/research/wild-gorenstein-socle-and-ferrers-geometry.md). Five non-Gorenstein root-digit order-16 binary packed types. This is a finite exact computation plus the previously proved general termination criterion, not a global height assertion.

## All five actual repairs

For the original named polynomial basis matrix E, solve E X=pi^C I over the field with integral outputs. The transpose X^T gives the actual conductor-scaled trace dual bank B. Find a full-coordinate unit b by solving a residue F2 linear system for the all-ones vector in the column span of B. The dual action matrix of a marked generator is the transpose of its action on A, so the quotient B/mB is computed by the same observed multiplication matrices. Extend the class of b to a basis of that quotient using selected dual columns. This provides exactly type−1 extra A-module generators after b. Divide them coordinatewise by b and adjoin them as actual integral elements. Close under multiplication and the marked semilinear shift (apply z→z^5 to coefficients and rotate the orbit coordinates back by one). All these operations preserve the original A as a named suborder.

The result:
```
template  initial delta,C,defect   first stable delta,C,defect    final delta,C  #rounds
AAAB      3584,416,512      2304,288,0      2304,288      1
AABA      3456,416,256      2944,352,256      2304,288      2
AABC      3392,384,640      1792,224,0      1792,224      1
ABAC      3264,384,384      2304,288,0      2304,288      1
ABCA      3264,384,384      2304,288,0      2304,288      1
```
AAAB, ABAC, ABCA and twice-repaired AABA have the same final Smith spectrum, with length2304 and conductor288:
```
0,16,48,64,96,112,120,136,152,168,176,192,224,240,272,288
```
AABC instead gives length1792 and conductor224:
```
0,8,24,32,64,72,88,96,128,136,152,160,192,200,216,224
```
All final orders are genuinely Gorenstein by the conductor-equality criterion. The index saving of AABC is 1600 (larger than the guaranteed defect640). AABA needs two rounds for this chosen marked generator; the other four require one. This is not a minimal-possible-round claim for all choices of b or overorder.

The closure stages of AAAB and AABC pass through negative numerical 2delta−rC, which is not a contradiction to the conductor inequality: these stages are enclosing lattices, NOT yet multiplicatively closed orders. We only evaluate the Gorenstein test after stability under both the actual generators and semilinear shift. This is an explicit operational example of why a rank or Smith observation cannot replace closure.

## Same repaired Smith spectrum does NOT identify the actual repaired lattice

For binary digit monomial weights w=(w_0,w_1,w_2,w_3), let W_t=Σ_j w_j bit_j(t) and take the explicit coordinate columns pi^W_t ζ^(g^i t), t=0,...,15 (g=5). The carry condition w_(j+1)≤2w_j makes an actual monomial order. Enumerating weights in multiples of4 yields closed digit-weight candidates (80,80,0,0) and (96,64,0,0) for the 2304 spectrum, and (96,0,0,0) for the 1792 spectrum. But direct lattice sums in the SAME marked ambient frame distinguish both:

```
template   monomial weights   both individual indices   sum-lattice index  equal?
AAAB       80,80,0,0         2304                       2112               no
AAAB       96,64,0,0         2304                       2176               no
AABC       96,0,0,0          1792                       1472               no
```
The exact extra inclusion lengths are 192,128,320 respectively. This is a particularly sharp failure of the idea that restoring trace duality and matching all Smith exponents identifies the marked integral digit object. No claim that ALL possible weight vectors have been searched, or that different repaired templates with the same Smith list are themselves equal.

## Replay and precision

The accompanying standalone programs compute the original dimension-bounded closure, use the original pivot basis, solve for the scaled inverse transpose over the same Eisenstein coordinate system, select the residue all-ones unit and minimal canonical generators, then close all marked semilinear translates. The 384 binary digits of coefficient precision (=12288 uniformizer digits) exceed the total lost precision along the two-round AABA calculation (initial and first-round pivot sums 3456+2944<6400); forward row and column elimination product steps restore each common pivot's discarded precision. Every final Smith calculation is below the remaining certified precision. The resulting rows and intermediate closure certificates are printed in JSON.

## Three archival mechanisms

* [Ramified lattice hull and exact different](https://github.com/eliottcassidy2000/math/blob/aa8c73c81a2c2a62f75f61ad567f572864b9a0cd/research/heraclitus-ramified-lattice-hull-different-and-smith-list.md): there is a real distinction between invariant orbit hull and descended hull; we retain the actual semilinear orbit closure and price its overorder index rather than replacing it by a split eigenbasis.
* [Moore-57 edge-rooted transversal lattice](https://github.com/eliottcassidy2000/math/blob/aa8c73c81a2c2a62f75f61ad567f572864b9a0cd/research/weil-moore-57-edge-grid-exact-smith-and-transversal-lattice.md): exact integral images and overlap quotients are the correct comparison rather than rational eigenspaces. Here the sum-lattice index measures the formerly hidden relative position even after the repaired Smith lists match.
* [Weighted nonagon critical group at 3](https://github.com/eliottcassidy2000/math/blob/aa8c73c81a2c2a62f75f61ad567f572864b9a0cd/research/weighted-nonagon-critical-group-at-three.md): rational Fourier rank is not a valid integral splitting. Here an actual weighted digit monomial order with identical list can still have strictly different marked lattice, directly quantified.

No global absolute-shtuka existence or uniform Archimedean cost follows from these local repairs.

## Exact standalone replay: five first repairs
```js
function wildClosure(T,dirs,bits=64){
const r=2**T, D=2*r, M=1n<<BigInt(bits), mask=M-1n;
const Z=()=>Array(D).fill(0n), one=Z();one[0]=1n;
let bin=Array(D+1).fill(0n);bin[0]=1n;for(let j=1;j<=D;j++)for(let k=j;k>=1;k--)bin[k]+=bin[k-1];bin[0]+=1n;
const add=(a,b)=>a.map((x,i)=>(x+b[i])&mask), sub=(a,b)=>a.map((x,i)=>(x-b[i])&mask), scale=(a,b)=>a.map(x=>x*b&mask);
function mul(a,b){let t=Array(2*D-1).fill(0n);for(let i=0;i<D;i++)if(a[i])for(let j=0;j<D;j++)if(b[j])t[i+j]+=a[i]*b[j];for(let k=2*D-2;k>=D;k--){let q=t[k]&mask;if(q)for(let j=0;j<D;j++)t[k-D+j]-=q*bin[j]}return t.slice(0,D).map(x=>x&mask)}
function pow(a,n){let b=one;while(n){if(n%2)b=mul(b,a);a=mul(a,a);n=Math.floor(n/2)}return b}
const z=Z();z[0]=z[1]=1n;
function vp(x){if(!x)return Infinity;let n=0;while(!(x&1n)){x>>=1n;n++}return n}
function v(a){let t=Infinity;for(let i=0;i<D;i++)if(a[i])t=Math.min(t,D*vp(a[i])+i);return t}
function divpi(a,n){for(let q=0;q<n;q++){if(a[0]&1n)throw Error("not divisible");let c=a[0]>>1n;a=Array.from({length:D},(_,i)=>((a[i+1]||0n)-c*bin[i+1])&mask)}return a}
let g=1, rows=[];for(let i=0;i<r;i++){let us=dirs.map((_,j)=>pow(z, g*2**(T-j-1)%(2*D)));rows.push(Array.from({length:dirs[0].length},(_,l)=>us.reduce((s,u,j)=>add(s,scale(u,BigInt(dirs[j][l]*2**j))),Z())));g=g*5%(2*D)}

function reduce(bank){
 let cols=bank.map(c=>c.slice()), ids=bank.map((_,i)=>i),exps=[],chosen=[];
 for(let i=0;i<Math.min(r,cols.length);i++){let mn=Infinity,rr=-1,cc=-1;for(let j=i;j<cols.length;j++)for(let k=i;k<r;k++){let d=v(cols[j][k]);if(d<mn){mn=d;rr=k;cc=j}}if(mn===Infinity)break;exps.push(mn);[ids[i],ids[cc]]=[ids[cc],ids[i]];chosen.push(ids[i]);[cols[i],cols[cc]]=[cols[cc],cols[i]];for(let j=i;j<cols.length;j++)[cols[j][i],cols[j][rr]]=[cols[j][rr],cols[j][i]];let u=divpi(cols[i][i],mn);
 for(let j=i+1;j<cols.length;j++){let q=divpi(cols[j][i],mn);for(let k=i+1;k<r;k++)cols[j][k]=sub(mul(u,cols[j][k]),mul(q,cols[i][k]));cols[j][i]=Z()}}
 return {exps,bank:chosen.map(i=>bank[i])};
}


function finish(B,exps,history){
 function inv(a){if(!(a[0]&1n))throw Error("not unit");let b=Z();b[0]=1n;for(let i=1;i<D;i++){let z=0n;for(let j=1;j<=i;j++)z^=(a[j]&1n)*b[i-j];b[i]=z}
 let two=scale(one,2n);for(let h=1;h<bits;h*=2)b=mul(b,sub(two,mul(a,b)));return b;}
 function solve(B,targets){
 let A=Array.from({length:r},(_,i)=>[...B.map(c=>c[i].slice()),...targets.map(c=>c[i].slice())]),piv=[];
 for(let i=0;i<r;i++){
 let k=i;for(let j=i+1;j<r;j++)if(v(A[j][i])<v(A[k][i]))k=j;
 [A[i],A[k]]=[A[k],A[i]];let d=v(A[i][i]);piv.push(d);if(!Number.isFinite(d))throw Error("pivot");
 for(let j=i;j<r;j++)for(let l=i;l<A[j].length;l++)if(v(A[j][l])<d)throw Error("precision floor");
 let u=divpi(A[i][i],d);
 for(let j=i+1;j<r;j++){let q=divpi(A[j][i],d);for(let l=i+1;l<A[j].length;l++)A[j][l]=sub(mul(u,A[j][l]),mul(q,A[i][l]));A[j][i]=Z()}
 }
 let inverses=A.map((row,i)=>inv(divpi(row[i],piv[i]))),sols=[];
 for(let j=r;j<A[0].length;j++){
 let out=[];for(let i=r-1;i>=0;i--){let z=A[i][j];for(let k=i+1;k<r;k++)z=sub(z,mul(A[i][k],out[k]));out[i]=mul(inverses[i],divpi(z,piv[i]));}
 sols.push(out);}
 return sols;
 }
 const pi=Z();pi[1]=1n;let c=exps.at(-1),P=pow(pi,c),delta=exps.reduce((s,x)=>s+x,0),def=2*delta-r*c;
 const targets=[];for(let l=0;l<dirs[0].length;l++)for(let j=0;j<r;j++)targets.push(B[j].map((x,i)=>mul(x,rows[i][l])));
 for(let i=0;i<r;i++)targets.push(Array.from({length:r},(_,k)=>k===i?P:Z()));
 let S=solve(B,targets), dual=Array.from({length:r},(_,j)=>Array.from({length:r},(_,i)=>S[dirs[0].length*r+i][j]));
 let bitsOf=vec=>vec.reduce((s,x,i)=>s|(Number(x[0]&1n)<<i),0);
 // Solve residue B vector = all ones, tracking dual coefficients.
 let piv=new Int32Array(r),track=new Int32Array(r);
 function insert(x,t){for(let i=r-1;i>=0;i--)if((x>>>i)&1){if(piv[i]){x^=piv[i];t^=track[i]}else{piv[i]=x;track[i]=t;return true}}return false}
 for(let j=0;j<r;j++)insert(bitsOf(dual[j]),1<<j);
 let x=(1<<r)-1,choice=0;for(let i=r-1;i>=0;i--)if((x>>>i)&1){if(!piv[i])throw Error("fixed ones");x^=piv[i];choice^=track[i]}if(x)throw Error("ones");
 let b=Array.from({length:r},(_,i)=>dual.reduce((s,v,j)=>((choice>>>j)&1)?add(s,v[i]):s,Z()));
 if(b.some(a=>!(a[0]&1n)))throw Error("unit lift");
 let bi=b.map(inv),M=dual.map(v=>v.map((z,i)=>mul(z,bi[i])));
 // Compute mB using transpose multiplication matrices, select minimal additional canonical module generators.
 piv.fill(0);track.fill(0);
 for(let l=0;l<dirs[0].length;l++){let mu=Number(rows[0][l][0]&1n);
 for(let i=0;i<r;i++){let row=0;for(let j=0;j<r;j++)row|=(Number(S[l*r+j][i][0]&1n)^ +(i===j&&mu))<<j;insert(row,0);}}
 if(!insert(choice,0))throw Error("b not minimal");
 let chosen=[];for(let j=0;j<r;j++)if(insert(1<<j,0))chosen.push(j);
 let gens=Array.from({length:dirs[0].length},(_,l)=>rows.map(row=>row[l])).concat(chosen.map(j=>M[j]));
 let gp=sub(pow(z,5),one),powers=[one];for(let j=1;j<D;j++)powers.push(mul(powers[j-1],gp));
 function act(a){let u=Z();for(let j=0;j<D;j++)if(a[j])u=add(u,scale(powers[j],a[j]));return u}
 const tau=col=>Array.from({length:r},(_,i)=>act(col[(i+r-1)%r]));
 let bank=B, old=exps,steps=[];
 for(let iter=0;iter<r+10;iter++){
 let cand=bank.concat(bank.map(tau),...gens.map(g=>bank.map(col=>col.map((x,i)=>mul(x,g[i])))));
 let res=reduce(cand);if(res.exps.length!==r)throw Error("rank");let C=res.exps.at(-1),de=res.exps.reduce((s,x)=>s+x,0);steps.push({C,delta:de,def:2*de-r*C});
 if(res.exps.join()===old.join())break;
 old=res.exps;bank=res.bank;
 }
 return {initial:{C:c,delta,def},chosen,steps,final:steps.at(-1),oldExps:exps,newExps:old};
}
let bank=[Array(r).fill(one)], old=[],history=[];
for(let iter=0;iter<2*r+10;iter++){let B=bank.concat(...Array.from({length:dirs[0].length},(_,l)=>bank.map(col=>col.map((x,i)=>mul(x,rows[i][l])))));let res=reduce(B);history.push(res.exps);if(res.exps.length===r&&old.join()===res.exps.join())return finish(res.bank,res.exps,history);bank=res.bank;old=res.exps}
throw Error("no stable full rank")}
const D={A:[1,0],B:[0,1],C:[1,1]};for(let w of ["AAAB","AABA","AABC","ABAC","ABCA"]){let z=wildClosure(4,[...w].map(x=>D[x]),384);console.log(JSON.stringify({w,...z}));}
```
## Exact second repair of AABA
```js
function wildClosure(T,dirs,bits=64){
const r=2**T, D=2*r, M=1n<<BigInt(bits), mask=M-1n;
const Z=()=>Array(D).fill(0n), one=Z();one[0]=1n;
let bin=Array(D+1).fill(0n);bin[0]=1n;for(let j=1;j<=D;j++)for(let k=j;k>=1;k--)bin[k]+=bin[k-1];bin[0]+=1n;
const add=(a,b)=>a.map((x,i)=>(x+b[i])&mask), sub=(a,b)=>a.map((x,i)=>(x-b[i])&mask), scale=(a,b)=>a.map(x=>x*b&mask);
function mul(a,b){let t=Array(2*D-1).fill(0n);for(let i=0;i<D;i++)if(a[i])for(let j=0;j<D;j++)if(b[j])t[i+j]+=a[i]*b[j];for(let k=2*D-2;k>=D;k--){let q=t[k]&mask;if(q)for(let j=0;j<D;j++)t[k-D+j]-=q*bin[j]}return t.slice(0,D).map(x=>x&mask)}
function pow(a,n){let b=one;while(n){if(n%2)b=mul(b,a);a=mul(a,a);n=Math.floor(n/2)}return b}
const z=Z();z[0]=z[1]=1n;
function vp(x){if(!x)return Infinity;let n=0;while(!(x&1n)){x>>=1n;n++}return n}
function v(a){let t=Infinity;for(let i=0;i<D;i++)if(a[i])t=Math.min(t,D*vp(a[i])+i);return t}
function divpi(a,n){for(let q=0;q<n;q++){if(a[0]&1n)throw Error("not divisible");let c=a[0]>>1n;a=Array.from({length:D},(_,i)=>((a[i+1]||0n)-c*bin[i+1])&mask)}return a}
let g=1, rows=[];for(let i=0;i<r;i++){let us=dirs.map((_,j)=>pow(z, g*2**(T-j-1)%(2*D)));rows.push(Array.from({length:dirs[0].length},(_,l)=>us.reduce((s,u,j)=>add(s,scale(u,BigInt(dirs[j][l]*2**j))),Z())));g=g*5%(2*D)}

function reduce(bank){
 let cols=bank.map(c=>c.slice()), ids=bank.map((_,i)=>i),exps=[],chosen=[];
 for(let i=0;i<Math.min(r,cols.length);i++){let mn=Infinity,rr=-1,cc=-1;for(let j=i;j<cols.length;j++)for(let k=i;k<r;k++){let d=v(cols[j][k]);if(d<mn){mn=d;rr=k;cc=j}}if(mn===Infinity)break;exps.push(mn);[ids[i],ids[cc]]=[ids[cc],ids[i]];chosen.push(ids[i]);[cols[i],cols[cc]]=[cols[cc],cols[i]];for(let j=i;j<cols.length;j++)[cols[j][i],cols[j][rr]]=[cols[j][rr],cols[j][i]];let u=divpi(cols[i][i],mn);
 for(let j=i+1;j<cols.length;j++){let q=divpi(cols[j][i],mn);for(let k=i+1;k<r;k++)cols[j][k]=sub(mul(u,cols[j][k]),mul(q,cols[i][k]));cols[j][i]=Z()}}
 return {exps,bank:chosen.map(i=>bank[i])};
}


function finish(B,exps,history){
 function inv(a){if(!(a[0]&1n))throw Error("not unit");let b=Z();b[0]=1n;for(let i=1;i<D;i++){let z=0n;for(let j=1;j<=i;j++)z^=(a[j]&1n)*b[i-j];b[i]=z}
 let two=scale(one,2n);for(let h=1;h<bits;h*=2)b=mul(b,sub(two,mul(a,b)));return b;}
 function solve(B,targets){
 let A=Array.from({length:r},(_,i)=>[...B.map(c=>c[i].slice()),...targets.map(c=>c[i].slice())]),piv=[];
 for(let i=0;i<r;i++){
 let k=i;for(let j=i+1;j<r;j++)if(v(A[j][i])<v(A[k][i]))k=j;
 [A[i],A[k]]=[A[k],A[i]];let d=v(A[i][i]);piv.push(d);if(!Number.isFinite(d))throw Error("pivot");
 for(let j=i;j<r;j++)for(let l=i;l<A[j].length;l++)if(v(A[j][l])<d)throw Error("precision floor");
 let u=divpi(A[i][i],d);
 for(let j=i+1;j<r;j++){let q=divpi(A[j][i],d);for(let l=i+1;l<A[j].length;l++)A[j][l]=sub(mul(u,A[j][l]),mul(q,A[i][l]));A[j][i]=Z()}
 }
 let inverses=A.map((row,i)=>inv(divpi(row[i],piv[i]))),sols=[];
 for(let j=r;j<A[0].length;j++){
 let out=[];for(let i=r-1;i>=0;i--){let z=A[i][j];for(let k=i+1;k<r;k++)z=sub(z,mul(A[i][k],out[k]));out[i]=mul(inverses[i],divpi(z,piv[i]));}
 sols.push(out);}
 return sols;
 }
 const pi=Z();pi[1]=1n;let c=exps.at(-1),P=pow(pi,c),delta=exps.reduce((s,x)=>s+x,0),def=2*delta-r*c;
 const targets=[];for(let l=0;l<dirs[0].length;l++)for(let j=0;j<r;j++)targets.push(B[j].map((x,i)=>mul(x,rows[i][l])));
 for(let i=0;i<r;i++)targets.push(Array.from({length:r},(_,k)=>k===i?P:Z()));
 let S=solve(B,targets), dual=Array.from({length:r},(_,j)=>Array.from({length:r},(_,i)=>S[dirs[0].length*r+i][j]));
 let bitsOf=vec=>vec.reduce((s,x,i)=>s|(Number(x[0]&1n)<<i),0);
 // Solve residue B vector = all ones, tracking dual coefficients.
 let piv=new Int32Array(r),track=new Int32Array(r);
 function insert(x,t){for(let i=r-1;i>=0;i--)if((x>>>i)&1){if(piv[i]){x^=piv[i];t^=track[i]}else{piv[i]=x;track[i]=t;return true}}return false}
 for(let j=0;j<r;j++)insert(bitsOf(dual[j]),1<<j);
 let x=(1<<r)-1,choice=0;for(let i=r-1;i>=0;i--)if((x>>>i)&1){if(!piv[i])throw Error("fixed ones");x^=piv[i];choice^=track[i]}if(x)throw Error("ones");
 let b=Array.from({length:r},(_,i)=>dual.reduce((s,v,j)=>((choice>>>j)&1)?add(s,v[i]):s,Z()));
 if(b.some(a=>!(a[0]&1n)))throw Error("unit lift");
 let bi=b.map(inv),M=dual.map(v=>v.map((z,i)=>mul(z,bi[i])));
 // Compute mB using transpose multiplication matrices, select minimal additional canonical module generators.
 piv.fill(0);track.fill(0);
 for(let l=0;l<dirs[0].length;l++){let mu=Number(rows[0][l][0]&1n);
 for(let i=0;i<r;i++){let row=0;for(let j=0;j<r;j++)row|=(Number(S[l*r+j][i][0]&1n)^ +(i===j&&mu))<<j;insert(row,0);}}
 if(!insert(choice,0))throw Error("b not minimal");
 let chosen=[];for(let j=0;j<r;j++)if(insert(1<<j,0))chosen.push(j);
 let gens=Array.from({length:dirs[0].length},(_,l)=>rows.map(row=>row[l])).concat(chosen.map(j=>M[j]));
 let gp=sub(pow(z,5),one),powers=[one];for(let j=1;j<D;j++)powers.push(mul(powers[j-1],gp));
 function act(a){let u=Z();for(let j=0;j<D;j++)if(a[j])u=add(u,scale(powers[j],a[j]));return u}
 const tau=col=>Array.from({length:r},(_,i)=>act(col[(i+r-1)%r]));
 let bank=B, old=exps,steps=[];
 for(let iter=0;iter<r+10;iter++){
 let cand=bank.concat(bank.map(tau),...gens.map(g=>bank.map(col=>col.map((x,i)=>mul(x,g[i])))));
 let res=reduce(cand);if(res.exps.length!==r)throw Error("rank");let C=res.exps.at(-1),de=res.exps.reduce((s,x)=>s+x,0);steps.push({C,delta:de,def:2*de-r*C});
 if(res.exps.join()===old.join())break;
 old=res.exps;bank=res.bank;
 }

 let rounds=[{chosen:chosen.length,steps,exps:old}];
 for(let round=0;round<4 && rounds.at(-1).steps.at(-1).def>0;round++){
  let C=old.at(-1),del=old.reduce((s,x)=>s+x,0),P=pow(pi,C);
  let S=solve(bank,Array.from({length:r},(_,i)=>Array.from({length:r},(_,k)=>k===i?P:Z())));
  let dual=Array.from({length:r},(_,j)=>Array.from({length:r},(_,i)=>S[i][j]));
  piv.fill(0);track.fill(0);for(let j=0;j<r;j++)insert(bitsOf(dual[j]),1<<j);
  let x=(1<<r)-1,choice=0;for(let i=r-1;i>=0;i--)if((x>>>i)&1){if(!piv[i])throw Error("ones later");x^=piv[i];choice^=track[i]}
  let b=Array.from({length:r},(_,i)=>dual.reduce((s,v,j)=>((choice>>>j)&1)?add(s,v[i]):s,Z()));
  let bi=b.map(inv),M=dual.map(v=>v.map((z,i)=>mul(z,bi[i]))),goal=r*C-del;
  let module=bank, cur=del,selected=[],idxs=[];
  while(cur>goal){let best=null;for(let j=0;j<r;j++)if(!idxs.includes(j)){
   let z=M[j],res=reduce(module.concat(bank.map(col=>col.map((x,i)=>mul(x,z[i]))))),d=res.exps.reduce((s,x)=>s+x,0);
   if(d<cur&&(!best||d<best.d))best={d,res,j};}
   if(!best)throw Error("no repair generator");idxs.push(best.j);selected.push(M[best.j]);module=best.res.bank;cur=best.d;
  }
  if(cur!==goal)throw Error("module goal");gens.push(...selected);
  let steps=[];
  for(let iter=0;iter<r+10;iter++){let cand=bank.concat(bank.map(tau),...gens.map(g=>bank.map(col=>col.map((x,i)=>mul(x,g[i])))));
   let res=reduce(cand),C=res.exps.at(-1),de=res.exps.reduce((s,x)=>s+x,0);steps.push({C,delta:de,def:2*de-r*C});
   if(res.exps.join()===old.join())break;old=res.exps;bank=res.bank;}
  rounds.push({chosen:selected.length,steps,exps:old});
 }
 return {initial:{C:c,delta,def},rounds};

}
let bank=[Array(r).fill(one)], old=[],history=[];
for(let iter=0;iter<2*r+10;iter++){let B=bank.concat(...Array.from({length:dirs[0].length},(_,l)=>bank.map(col=>col.map((x,i)=>mul(x,rows[i][l])))));let res=reduce(B);history.push(res.exps);if(res.exps.length===r&&old.join()===res.exps.join())return finish(res.bank,res.exps,history);bank=res.bank;old=res.exps}
throw Error("no stable full rank")}
const D={A:[1,0],B:[0,1],C:[1,1]};for(let w of ["AABA"]){let z=wildClosure(4,[...w].map(x=>D[x]),384);console.log(JSON.stringify({w,...z}));}
```
## Exact marked monomial comparison
```js
function wildClosure(T,dirs,bits=64){
const r=2**T, D=2*r, M=1n<<BigInt(bits), mask=M-1n;
const Z=()=>Array(D).fill(0n), one=Z();one[0]=1n;
let bin=Array(D+1).fill(0n);bin[0]=1n;for(let j=1;j<=D;j++)for(let k=j;k>=1;k--)bin[k]+=bin[k-1];bin[0]+=1n;
const add=(a,b)=>a.map((x,i)=>(x+b[i])&mask), sub=(a,b)=>a.map((x,i)=>(x-b[i])&mask), scale=(a,b)=>a.map(x=>x*b&mask);
function mul(a,b){let t=Array(2*D-1).fill(0n);for(let i=0;i<D;i++)if(a[i])for(let j=0;j<D;j++)if(b[j])t[i+j]+=a[i]*b[j];for(let k=2*D-2;k>=D;k--){let q=t[k]&mask;if(q)for(let j=0;j<D;j++)t[k-D+j]-=q*bin[j]}return t.slice(0,D).map(x=>x&mask)}
function pow(a,n){let b=one;while(n){if(n%2)b=mul(b,a);a=mul(a,a);n=Math.floor(n/2)}return b}
const z=Z();z[0]=z[1]=1n;
function vp(x){if(!x)return Infinity;let n=0;while(!(x&1n)){x>>=1n;n++}return n}
function v(a){let t=Infinity;for(let i=0;i<D;i++)if(a[i])t=Math.min(t,D*vp(a[i])+i);return t}
function divpi(a,n){for(let q=0;q<n;q++){if(a[0]&1n)throw Error("not divisible");let c=a[0]>>1n;a=Array.from({length:D},(_,i)=>((a[i+1]||0n)-c*bin[i+1])&mask)}return a}
let g=1, rows=[];for(let i=0;i<r;i++){let us=dirs.map((_,j)=>pow(z, g*2**(T-j-1)%(2*D)));rows.push(Array.from({length:dirs[0].length},(_,l)=>us.reduce((s,u,j)=>add(s,scale(u,BigInt(dirs[j][l]*2**j))),Z())));g=g*5%(2*D)}

function reduce(bank){
 let cols=bank.map(c=>c.slice()), ids=bank.map((_,i)=>i),exps=[],chosen=[];
 for(let i=0;i<Math.min(r,cols.length);i++){let mn=Infinity,rr=-1,cc=-1;for(let j=i;j<cols.length;j++)for(let k=i;k<r;k++){let d=v(cols[j][k]);if(d<mn){mn=d;rr=k;cc=j}}if(mn===Infinity)break;exps.push(mn);[ids[i],ids[cc]]=[ids[cc],ids[i]];chosen.push(ids[i]);[cols[i],cols[cc]]=[cols[cc],cols[i]];for(let j=i;j<cols.length;j++)[cols[j][i],cols[j][rr]]=[cols[j][rr],cols[j][i]];let u=divpi(cols[i][i],mn);
 for(let j=i+1;j<cols.length;j++){let q=divpi(cols[j][i],mn);for(let k=i+1;k<r;k++)cols[j][k]=sub(mul(u,cols[j][k]),mul(q,cols[i][k]));cols[j][i]=Z()}}
 return {exps,bank:chosen.map(i=>bank[i])};
}


function finish(B,exps,history){
 function inv(a){if(!(a[0]&1n))throw Error("not unit");let b=Z();b[0]=1n;for(let i=1;i<D;i++){let z=0n;for(let j=1;j<=i;j++)z^=(a[j]&1n)*b[i-j];b[i]=z}
 let two=scale(one,2n);for(let h=1;h<bits;h*=2)b=mul(b,sub(two,mul(a,b)));return b;}
 function solve(B,targets){
 let A=Array.from({length:r},(_,i)=>[...B.map(c=>c[i].slice()),...targets.map(c=>c[i].slice())]),piv=[];
 for(let i=0;i<r;i++){
 let k=i;for(let j=i+1;j<r;j++)if(v(A[j][i])<v(A[k][i]))k=j;
 [A[i],A[k]]=[A[k],A[i]];let d=v(A[i][i]);piv.push(d);if(!Number.isFinite(d))throw Error("pivot");
 for(let j=i;j<r;j++)for(let l=i;l<A[j].length;l++)if(v(A[j][l])<d)throw Error("precision floor");
 let u=divpi(A[i][i],d);
 for(let j=i+1;j<r;j++){let q=divpi(A[j][i],d);for(let l=i+1;l<A[j].length;l++)A[j][l]=sub(mul(u,A[j][l]),mul(q,A[i][l]));A[j][i]=Z()}
 }
 let inverses=A.map((row,i)=>inv(divpi(row[i],piv[i]))),sols=[];
 for(let j=r;j<A[0].length;j++){
 let out=[];for(let i=r-1;i>=0;i--){let z=A[i][j];for(let k=i+1;k<r;k++)z=sub(z,mul(A[i][k],out[k]));out[i]=mul(inverses[i],divpi(z,piv[i]));}
 sols.push(out);}
 return sols;
 }
 const pi=Z();pi[1]=1n;let c=exps.at(-1),P=pow(pi,c),delta=exps.reduce((s,x)=>s+x,0),def=2*delta-r*c;
 const targets=[];for(let l=0;l<dirs[0].length;l++)for(let j=0;j<r;j++)targets.push(B[j].map((x,i)=>mul(x,rows[i][l])));
 for(let i=0;i<r;i++)targets.push(Array.from({length:r},(_,k)=>k===i?P:Z()));
 let S=solve(B,targets), dual=Array.from({length:r},(_,j)=>Array.from({length:r},(_,i)=>S[dirs[0].length*r+i][j]));
 let bitsOf=vec=>vec.reduce((s,x,i)=>s|(Number(x[0]&1n)<<i),0);
 // Solve residue B vector = all ones, tracking dual coefficients.
 let piv=new Int32Array(r),track=new Int32Array(r);
 function insert(x,t){for(let i=r-1;i>=0;i--)if((x>>>i)&1){if(piv[i]){x^=piv[i];t^=track[i]}else{piv[i]=x;track[i]=t;return true}}return false}
 for(let j=0;j<r;j++)insert(bitsOf(dual[j]),1<<j);
 let x=(1<<r)-1,choice=0;for(let i=r-1;i>=0;i--)if((x>>>i)&1){if(!piv[i])throw Error("fixed ones");x^=piv[i];choice^=track[i]}if(x)throw Error("ones");
 let b=Array.from({length:r},(_,i)=>dual.reduce((s,v,j)=>((choice>>>j)&1)?add(s,v[i]):s,Z()));
 if(b.some(a=>!(a[0]&1n)))throw Error("unit lift");
 let bi=b.map(inv),M=dual.map(v=>v.map((z,i)=>mul(z,bi[i])));
 // Compute mB using transpose multiplication matrices, select minimal additional canonical module generators.
 piv.fill(0);track.fill(0);
 for(let l=0;l<dirs[0].length;l++){let mu=Number(rows[0][l][0]&1n);
 for(let i=0;i<r;i++){let row=0;for(let j=0;j<r;j++)row|=(Number(S[l*r+j][i][0]&1n)^ +(i===j&&mu))<<j;insert(row,0);}}
 if(!insert(choice,0))throw Error("b not minimal");
 let chosen=[];for(let j=0;j<r;j++)if(insert(1<<j,0))chosen.push(j);
 let gens=Array.from({length:dirs[0].length},(_,l)=>rows.map(row=>row[l])).concat(chosen.map(j=>M[j]));
 let gp=sub(pow(z,5),one),powers=[one];for(let j=1;j<D;j++)powers.push(mul(powers[j-1],gp));
 function act(a){let u=Z();for(let j=0;j<D;j++)if(a[j])u=add(u,scale(powers[j],a[j]));return u}
 const tau=col=>Array.from({length:r},(_,i)=>act(col[(i+r-1)%r]));
 let bank=B, old=exps,steps=[];
 for(let iter=0;iter<r+10;iter++){
 let cand=bank.concat(bank.map(tau),...gens.map(g=>bank.map(col=>col.map((x,i)=>mul(x,g[i])))));
 let res=reduce(cand);if(res.exps.length!==r)throw Error("rank");let C=res.exps.at(-1),de=res.exps.reduce((s,x)=>s+x,0);steps.push({C,delta:de,def:2*de-r*C});
 if(res.exps.join()===old.join())break;
 old=res.exps;bank=res.bank;
 }

 let cand=old.at(-1)===288?[[80,80,0,0],[96,64,0,0]]:old.at(-1)===224?[[96,0,0,0]]:[],checks=[];
 for(let w of cand){
  let Gs=[];for(let i=0,g=1;i<r;i++,g=g*5%(2*D))Gs.push(g);
  let mon=Array.from({length:r},(_,t)=>{let d=w.reduce((s,x,j)=>s+((t>>j)&1)*x,0),P=pow(pi,d);return Gs.map(g=>mul(P,pow(z,(g*t)%(2*D))))});
  let m=reduce(mon).exps,join=reduce(bank.concat(mon)).exps;
  checks.push({w,sameSpectrum:m.join()===old.join(),joinIndex:join.reduce((s,x)=>s+x,0),sameLattice:join.join()===old.join()&&m.join()===old.join()});
 }
 return {initial:{C:c,delta,def},chosen,steps,final:steps.at(-1),oldExps:exps,newExps:old,checks};

}
let bank=[Array(r).fill(one)], old=[],history=[];
for(let iter=0;iter<2*r+10;iter++){let B=bank.concat(...Array.from({length:dirs[0].length},(_,l)=>bank.map(col=>col.map((x,i)=>mul(x,rows[i][l])))));let res=reduce(B);history.push(res.exps);if(res.exps.length===r&&old.join()===res.exps.join())return finish(res.bank,res.exps,history);bank=res.bank;old=res.exps}
throw Error("no stable full rank")}
const D={A:[1,0],B:[0,1],C:[1,1]};for(let w of ["AAAB","AABC"]){let z=wildClosure(4,[...w].map(x=>D[x]),384);console.log(JSON.stringify({w,...z}));}
```
