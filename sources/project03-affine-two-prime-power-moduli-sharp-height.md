# Sharp coefficient heights on two-prime power moduli

Extend the [semiprime height theorem](https://github.com/eliottcassidy2000/math/blob/ac247904c73375e61367e2facc4535799ed8f434/research/project03-affine-semiprime-sharp-height-and-extremal-axes.md). For distinct primes 5≤p<q and a,b≥1, put N=p^a q^b. The sharp sup-norm height for all primitive projective marks modulo N is **N/p**. A class attains that maximum exactly when one coordinate has gcd N/p with N. There are **2p** hardest classes when a=1, and **2(p−1)** when a≥2. This is a statement about the probes sufficient to distinguish all affine palettes, not the palette of the Lean rotation.

The semiprime a=b=1 is the linked result. Below take a+b≥3, so N≥p²q>4p². For a target projective line choose its lattice Lambda of all integer pairs reducing to *some* scalar multiple of that line modulo N. As the target is primitive, the determinant equation defines Lambda of index N. The lattice contains a primitive pair modulo both p and q. Passing between a vector and its annihilating row via (-y,x) preserves height.

## Short vector plus one spare choice

A shortest nonzero vector w has sup norm h≤sqrt(N) by the integer-square pigeonhole argument. If primitive modulo N it gives a strict height improvement since sqrt(N)<N/p. Otherwise it is zero modulo at least one of p,q. It is primitive as a lattice vector, so extend it to an integral lattice basis (w,z) with determinant ±N.

For each prime at which w vanishes, z cannot vanish: their lattice contains a primitive pair at that prime. At the other prime, if any, at most one residue of t makes z+t w vanish. Thus **two consecutive candidate t values suffice**, even when p or q divides N to a high power.

* If h≥2p, swap and reflect so w_1=h, and take two consecutive longitudinal representatives with |(z+t w)_1|≤h. Their other coordinates have absolute value at most N/h+h by the determinant equation. On 2p≤h≤sqrt(N) this is at most N/(2p)+2p<N/p. At least one candidate is primitive.
* If h<2p, the common prime divisor of w's coordinates is exactly h: h is p, or q when q<2p. Consequently after swaps and reflections w is h(1,0) or h(1,1). In the diagonal case the two candidate coordinates differ by ±N/h. Choose the first in the open interval between 0 and the signed N/h that makes both absolute values below N/h. This interval contains at least two consecutive t values because N/h>2h: for h=p use N>4p², and for h=q<2p use N/q≥p²>2q. At least one is primitive, and its height is below N/p.
* In the axial case the transverse coordinate is fixed at ±N/h. Take two consecutive first coordinates of absolute value ≤h. This gives a primitive solution of height N/h; it is strictly below N/p unless h=p. For h=p, the primitive coordinate transverse to the axis has gcd N/p exactly, so every representative has that gcd and absolute value at least N/p.

Conversely, gcd N/p in a coordinate is invariant under unit rescaling and forces that height. When a=1, such a class is an axis modulo q^b and is any of the p point classes modulo p with nonzero transverse coordinate, giving 2p choices. When a≥2, the hard coordinate is divisible by both primes, making the other coordinate a unit. It can be normalized to 1, leaving p−1 nonzero multiples of N/p for the hard coordinate. The two coordinate cases are disjoint. At N=175 the degree-35 cutoff has eight hardest classes; at N=245 the degree-49 cutoff has ten. This fits the [marked integral lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md): saturation of the ambient lattice is not a substitute for choosing a primitive representative in the prescribed chart. With three or more prime divisors, a basis neighbor can fail at several primes and the two-choice argument is no longer sufficient.

## Exact enumeration of representative examples

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function check(p,q,a,b){
 const N=p**a*q**b,H=N/p,U=Array.from({length:N},(_,i)=>i).filter(i=>gcd(i,N)===1);
 const seen=new Uint8Array(N*N);let max=0,ext=0,k=0;
 function take(x,y,h){x=(x+N)%N;y=(y+N)%N;
  if(seen[x*N+y]||gcd(gcd(x,y),N)!==1)return;
  for(let u of U)seen[(u*x%N)*N+u*y%N]=1;
  k++;max=h;if(h===H){ext++;if(gcd(x,N)!==H&&gcd(y,N)!==H)throw Error("extremizer");}
 }
 for(let h=1;h<=H;h++)for(let t=-h;t<=h;t++){take(h,t,h);take(t,h,h);}
 if(max!==H||ext!==2*(a===1?p:p-1)||k!==(p**a+p**(a-1))*(q**b+q**(b-1)))throw Error([p,q,a,b,max,ext,k]);
 return [N,H,ext];
}
const cases=[[5,7,2,1],[5,7,1,2],[5,11,2,1],[5,11,1,2],[5,7,3,1],[7,11,2,1],[7,11,1,2],[11,13,2,1]];
for(const x of cases)check(...x);
```
