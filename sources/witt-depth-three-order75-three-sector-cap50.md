# The third Witt sector removes every order-75 vector in the cap-50 box

In the original depth-three local test, set p=5, e=2, and g=3, so that each sector requires raw order 75. The two opposite sectors admit 49 vectors at weight (50,50). **With the third sector added the intersection is zero in the entire box with both slot degrees at most 50.** Without slot caps, the first total weight is **114**, and its kernel has dimension **2**. This is an exact finite certificate for one exponent and threshold, not for all parameters or the global shtuka claim.

## Reduction

Use the original [three sector matrices](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-13/src/P/M34780.lean#L14-L42), the [definition of the local tests and slot caps](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-13/src/P/M01690.lean#L15-L37), and [Heraclitus's normal form](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md). In one collapsing slot the basis is x0^a x1^b x2^d R^f with b<10 and R=x0^25 x2−4 x1^10. Its source weight is a+5b+25d+50f and its raw valuation is 2a+5b+75f. In the generic slot every coefficient variable has order zero and its residue is algebraically independent of the collapsing slot. Thus the tensor of two copies is a basis of the opposed intersection when we filter the two factors separately. This is the same starting space as [Hardy's exact two-sector count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3c9fb53015a8df6ff59fe346ae7e6cd7a19e471d/sources/hardy-original-witt-two-swap-sectors-sharp-cancellation-count.md).

Change the sign of the second named Witt slot and write the third test as X=U+V, Y=V under genuine length-three Witt addition. This sign change preserves the separate degrees and both opposed tests. Compute the three coordinates over Z first by the ghost identities, and only then reduce modulo 5:
- A0=u0+v0.
- A1=u1+v1+(u0^5+v0^5−A0^5)/5.
- A2=u2+v2+(u0^25+v0^25−A0^25+5(u1^5+v1^5−A1^5))/25.

After substitution reduce the exponent of u1 below 10 using u1^10=4(u0^25 u2−R_U). Keep all normalized terms with U-order less than 75, leaving V in ordinary monomials. They are independent coordinates of the residual test by the single-sector normal form. The matrix on the opposed basis therefore has kernel equal to the three-sector space. The computation discards a group early only when even its smallest possible order (2a+5b+50q, for original u1 power 10q+b with b<10) already passes. All changes preserve total weight, so direct sums over the integer weights are exact even though the separate caps are imposed before the shear. The packed keys use base 128, greater than every integral degree tested. The second carry numerator is checked coefficientwise for divisibility by 25 before reduction.

There are 25 nonempty opposed blocks in the box (weights 76 through 100). Their rank equals the entire opposed dimension in every block, including rank 49 at weight 100. As a separate regression the same code reproduces all eleven nonzero dimensions in [Weil's order-25 range through weight 49](https://github.com/eliottcassidy2000/math/blob/a0900af022a0e5a72d614bd00931b350a83dd541/research/weil-witt-three-sector-first-weight-and-slot-cap.md). This extends the [first-deficit-layer order-75 exclusion through weight 78](https://github.com/eliottcassidy2000/abstract-structures/blob/2a74bd83159d27f7af6142a870eef76de72bd255/abstract-concepts/witt-depth-three-shear-first-deficit-layer.md).

## Replay (Node.js)
~~~js
const B=128,p=5,N=6,K=Array.from({length:N},(_,i)=>B**i),mod=x=>(x%5+5)%5;
const dec=n=>K.map(k=>Math.floor(n/k)%B);
const add=(m,k,c)=>{let v=mod((m.get(k)||0)+c);if(v)m.set(k,v);else m.delete(k)};
const plus=(a,b)=>{const m=new Map(a);for(const [k,v]of b)add(m,k,v);return m};
const scale=(a,c)=>new Map([...a].map(([k,v])=>[k,mod(c*v)]).filter(x=>x[1]));
const ops=bb=>{const z=bb?0n:0, one=bb?1n:1;const mul=(a,b)=>{const c=new Map;for(const[i,v]of a)for(const[j,w]of b){if(bb)c.set(i+j,(c.get(i+j)||z)+v*w);else add(c,i+j,v*w)} return c};const pow=(a,n)=>{let c=new Map([[0,one]]);while(n){if(n&1)c=mul(c,a);n>>=1;if(n)a=mul(a,a)}return c};return {mul,pow}};
const {mul,pow}=ops(false), big=ops(true), mon=(i,c=1)=>new Map([[i,c]]);
const bin=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a};
const L=mon(K[0],1n);L.set(K[3],1n);
const W=mon(K[1],1n);W.set(K[4],1n);
for(let j=1;j<5;j++)W.set(j*K[0]+(5-j)*K[3],-BigInt(bin(5,j)/5));
const Q=big.pow(L,25);for(const [k,v]of Q)Q.set(k,-v);
for(const k of [K[0],K[3]])Q.set(25*k,(Q.get(25*k)||0n)+1n);
for(const [k,v]of big.pow(W,5))Q.set(k,(Q.get(k)||0n)-5n*v);
for(const k of [K[1],K[4]])Q.set(5*k,(Q.get(5*k)||0n)+5n);
const U2=mon(K[2]);U2.set(K[5],1);
for(const [k,v]of Q){if(v%25n)throw Error("nonintegral");add(U2,k,Number(v/25n%5n));}
const lin=plus(mon(K[0]),mon(K[3])), tail=new Map([...W].map(([k,v])=>[k,mod(Number(v))]).filter(x=>x[1]));
function cache(f){const m=new Map;return k=>{if(!m.has(k))m.set(k,f(k));return m.get(k);}}
function scan(capX,capY,D,cut=75,car=true,lo=0){
const X=car?[lin,tail,U2]:[lin,plus(mon(K[1]),mon(K[4])),plus(mon(K[2]),mon(K[5]))],Y=K.slice(3).map(k=>mon(k));
const bases=[X,Y].map(([x,y,z])=>[x,y,z,plus(mul(pow(x,25),z),scale(pow(y,10),-4))]);
const get=bases.map(Q=>cache(word=>word.split(',').reduce((c,a,i)=>mul(c,pow(Q[i],+a)),mon(0))));
const polys=cap=>{const out=Array.from({length:D+1},()=>[]);for(let f=0;50*f<=Math.min(D,cap);f++)for(let d=0;50*f+25*d<=Math.min(D,cap);d++)for(let b=0;b<10&&50*f+25*d+5*b<=Math.min(D,cap);b++)for(let a=0;a+5*b+25*d+50*f<=Math.min(D,cap);a++)if(2*a+5*b+75*f>=cut)out[a+5*b+25*d+50*f].push([a,b,d,f].join(','));return out;};
const [A,Bb]=[polys(capX),polys(capY)],tab=[];
for(let n=lo;n<=D;n++){
 const bank=new Map;let cnt=0;for(let i=0;i<=n;i++)for(const a of A[i])for(const b of Bb[n-i]){
  cnt++;const raw=mul(get[0](a),get[1](b)), row=new Map;
  for(const [k,v]of raw){const h=dec(k), q=Math.floor(h[1]/10),rem=h[1]%10;if(2*h[0]+5*rem+50*q>=cut)continue;
  for(let f=0;f<=q;f++){const u=h[0]+25*(q-f);if(2*u+5*rem+75*f>=cut)continue;
  const mark=u+128*(rem+128*(h[2]+q-f+128*(f+128*(h[3]+128*(h[4]+128*h[5])))));
  add(row,mark,v*4**q*bin(q,f)*(-1)**f);
  }}
  while(row.size){let k=Infinity; for(const j of row.keys()) if(j<k)k=j; const v=row.get(k), old=bank.get(k);
  if(!old){bank.set(k,scale(row,[0,1,3,2,4][v]));break;}for(const[j,w]of old)add(row,j,-v*w);}
 }
 if(cnt)tab.push([n,cnt,cnt-bank.size]);
}
return tab;}
const capped=scan(50,50,100), lower=scan(49,49,49,25), boundary=scan(114,114,114,75,true,113);
if(capped.length!==25 || capped.at(-1).join()!=="100,49,0" || capped.some(r=>r[2]))throw Error("cap-50 rank");
if(lower.filter(r=>r[2]).map(r=>r[2]).join()!=="2,5,11,21,34,52,74,96,124,152,183")throw Error("order-25 regression");
if(JSON.stringify(boundary)!=="[[113,2590,0],[114,2806,2]]")throw Error("boundary rank");
console.log(JSON.stringify({capped,boundary}));
~~~

## Transfer and novelty ledger

- [Residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) suggests the safe lowest-order group cutoff, but not dropping any terms of the first retained order. [Hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) suggests testing the entire common coefficient space, rather than comparing its marginal dimensions.
- [March tournament flip equidecomposability](https://github.com/eliottcassidy2000/math/blob/30c931d145aa0ecf08d9707aba388349da24f89a/05-knowledge/results/equidecomposability_s90k.out): the marked topology datum splits a tie in the path count. Transfer the rule “keep the witness inside the tie,” not the topological invariant itself. Here that means expanding the same polynomial in the third chart, not comparing only two ranks.
- [July prime clean ruler](https://github.com/eliottcassidy2000/math/blob/c3f11d4b92c9adae90a704f95ecaec1106bb3096/01-canon/theorems/THM-709-prime-clean-ruler.md): separate a cheaply excluded part from the part requiring the full computation. The actual transfer is the safe lower-order test before residual reduction. The prime ruler does not count any Witt rows.
- [November equal-quintile Pell rails](https://github.com/eliottcassidy2000/math/blob/6f9c5d59b0d4a5616397be00f4a08edda15f4d17/05-knowledge/results/first25_spread_target_returns_20261116/QUINTILES.md): record each rail's reflection center before composing two matchings. Here record which slot earns each order before rotating. The Pell recurrence does not constrain the common ideal.
- [Signed wheel comparison](https://github.com/eliottcassidy2000/math/blob/c4ceb934336936f9da94fd3bb5de56fc460ec5ff/research/heraclitus-gilbreath-signed-overlap-density-order-comparison.md) and the [nested-prefix prime ratio reduction](https://github.com/eliottcassidy2000/math/blob/5f76d28751ff140d22e8ba32d2abf80f328b0b66/research/hardy-littlewood-nested-prefix-ratio-power-width.md) each rely on aligning the shared quantity *before* cancellation. Here it is the opposed tensor basis, not an unmarked maximum. The wheel and prime-distribution conclusions do not transfer.

No fresh Lean build is claimed. Next: find the sharp separate-slot cap and compare actual and carry-free subspaces on the same named polynomials. This does not settle Gilbreath.

## Sharp uncapped boundary

[Ramanujan's algebraic exclusion through degree 112](https://github.com/eliottcassidy2000/math/blob/d92c7fdca0b507387fe80b687bc43790664983a5/research/ramanujan-witt-order-75-no-three-sector-through-112.md) leaves only 113 to rule out before the head witness x^38 y^38 (x−y)^38 at 114. The same residual matrix gives the exact boundary ranks:

| Weight | Opposed dimension | Third residual rank | Common dimension |
|---:|---:|---:|---:|
| 113 | 2590 | 2590 | 0 |
| 114 | 2806 | 2804 | 2 |

Every head-only solution must be divisible by the three indicated powers of degree 38, so the head-only space at weight 114 has dimension one. The second direction in the kernel necessarily involves higher digits. The exact cutoff uses Ramanujan's analytic exclusion and the two finite rank computations together.