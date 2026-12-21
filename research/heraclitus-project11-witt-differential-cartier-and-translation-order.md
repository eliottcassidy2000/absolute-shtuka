# Project 11: the Witt differential ladder and a group-law obstruction at precision two

The [original M14500](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M14500.lean#L16-L41) gives the universal Witt coordinates (w181528/w995281), identifies w073250 on generators with addition (w252844) and checks equality of truncations by the lower digits (w763967). The [original Q.M31110 carry proof](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/Q/M31110.lean#L230-L278) exposes the lower-digit correction. The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/f43740422600d2ee86e973ff98fc44bd437d142e) remains at the previous pin. This note checks what the archived addition/truncation preserve in the standard finite Witt model. It is not a Lean build or a reconstruction of global shtuka descent.

## Coordinate-free digit recovery from forms

In p-typical length d over Z_p define the integral one-forms
```
g_j = sum_(i=0)^j p^i x_i^(p^(j-i)),
ω_j = p^(-j) d g_j = sum_(i=0)^j x_i^(p^(j-i)-1) dx_i,   0 ≤ j < d.
```
The ghost polynomials g_j are additive. Dividing their differentiated identity over the torsion-free universal polynomial ring shows that each ω_j is primitive for group addition, so it is invariant under every translation. These forms are closed and give the full invariant basis: their values at the identity are dx_j and invariance determines a form from its value at the identity. Restriction along truncation pulls the first j forms back unchanged, exactly as in the original lower-coordinate equality.

Over F_p the Cartier operator on closed forms has C(ω_0)=0 and C(ω_j)=ω_(j−1) for j>0. Indeed C(x_i^(p^a−1)dx_i)=x_i^(p^(a−1)−1)dx_i if a≥1, while C(dx_i)=0. Thus each Witt lane contributes one nilpotent block of its precise length. For a product of lanes, the increment of dim ker C^h counts lanes of length at least h. The product group law therefore remembers the multiset of digit depths even though its underlying affine space, dimension and tangent space remember only their sum. This is a local, independent comparison with the [finite Jordan-return valuation-tree theme](https://github.com/eliottcassidy2000/math/commit/5b707bd09b674e7f4c50e12dd837e5ebc9b53ed3), not the same operator.

At precision p^k, the coefficients c_j of an exact invariant form sum c_j ω_j must be divisible by p^min(j,k). The distinct monomial x_0^(p^j−1)dx_0 can arise under differentiation only from x_0^(p^j), with multiplier p^j. Conversely a coefficient divisible by p^j integrates using g_j; if j≥k the coefficient is zero. Thus ω_j has exact additive order p^min(j,k) modulo exact polynomial forms. Over Z_p its order is exactly p^j. These are polynomial differential statements, not a claim of torsion in the ordinary rational de Rham cohomology of affine space.

## The formal finite-order lift cannot be a Witt translation, already mod p²

[The previous pass](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3270ff6e98aa745d8b1d3c42b623c789a3ce246f/research/heraclitus-project11-witt-translation-formal-lift-degree-obstruction.md) constructs a compatible order-p^d lift as scheme automorphisms. But a translation by any t in W_d(Z/p²) reducing to the marked generator 1 has exact order p^(d+1), not p^d.

The kernel of reduction is killed by p: its coordinates are in the square-zero ideal pZ/p², and the addition polynomials there reduce to linear coordinate addition (all nonlinear cross terms vanish). Thus p^d t is independent of t; compute it using the canonical Witt unit. Write a_i for the Witt coordinates over Z of p^d times that unit. All its ghosts are p^d. Induction in the ghost formula gives v_p(a_i)=d−i for i<d: at step i, each earlier term has valuation l+(d−l)p^(i−l)>d, so a_i ≡ p^(d−i) mod p^(d−i+1). Modulo p² exactly the last coordinate is nonzero, equal to p. One more multiplication by p kills it. This separates preserving the finite action from preserving the addition-based meaning of a translation. No global Frobenius transport follows.

## Replay of 60 exact integer coordinates
```js
let checked=0;
for(const p of [2n,3n,5n,7n,11n,13n])for(let d=1;d<=4;d++){
 const a=[];
 for(let i=0;i<d;i++){
  const t=p**BigInt(d)-a.reduce((s,u,l)=>s+(p**BigInt(l))*(u**(p**BigInt(i-l))),0n);
  const den=p**BigInt(i);
  if(t%den)throw Error("nonintegral");
  const x=t/den, m=p**BigInt(d-i+1);
  if((x%m+m)%m!==p**BigInt(d-i))throw Error("wrong coordinate");
  a.push(x);checked++;
 }
}
if(checked!==60)throw Error(checked);
```
