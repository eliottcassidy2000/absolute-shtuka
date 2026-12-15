# The first carry at a named integer point is a conormal read

[Lagrange's first-stage example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/23736199b16d89807f538761b0ef74b3bcf82aa4/notes/project11-first-stage-frobenius-residue-blocks-and-carry-obstruction.md) proves that the symbolic addition carry can have separation rank p−1. For the named integer-point evaluation there is a different, much smaller read. This note isolates it before higher Witt digits or bounded membership are imposed.

Let a be an integer point, let ρ₁,…,ρ_s be integer polynomial relations with ρ_j(a)=0, and let p be prime. On the rational length-two Witt chart, the pure head lift of a_i in W₂(F_p)≅Z/p² is T_i=a_i^p mod p², whereas the source uses the complete integer lift a_i. Put
```
d_i(a) = (a_i-a_i^p)/p mod p,
J_ji = ∂ρ_j/∂X_i (a) mod p.
```
The vector of first omitted relation digits is exactly
```
(ρ_j(T)/p)_j = −J d(a) mod p.
```
In particular the first head-only evaluations agree with the prescribed zero evaluations **if and only if d(a) lies in the common tangent kernel**. A loss of every symbolic mixed block can be invisible to this specific read, or visible already in one conormal direction.

## Exact identity and mark dimensions

The class a_i^p only depends on a_i mod p; it reduces to a_i mod p and its p-th power equals itself mod p². Hensel uniqueness for x^p−x (derivative −1 mod p) gives the Teichmüller lift. Constants of ρ remain the original integer constants, not separately head-truncated. Since a=T+p d modulo p², the Taylor formula for integer polynomials gives ρ(a)=ρ(T)+p Jd mod p². On a relation both terms on the right are divisible by p, so division computes the digit. Equivalently for arbitrary corrections a+p v, the full vector of first digits changes by Jv. The terminology of a p-derivation agrees with [Buium’s arithmetic derivative](https://math.unm.edu/~buium/statupdated.pdf#page=4); the statement here is for this particular head lift and observation chart.

Thus a fixed linear observation bank on an *unknown* correction vector v suffices for these relation digits iff its row span contains the row span of J. The minimum number of arbitrary linear observations is rank J; a single fixed combination of the relations needs one check or none according to its conormal row. This is a read-compression statement, not a claim that the actual integer vector d(a) is unknown or arbitrary. Multiplying the named relations by integer polynomials multiplies their rows by the values of those polynomials at a, since the original relations vanish there. The conormal read therefore survives such permitted multiplier relations on this chart. It does not depend on a presentation of the symbolic carry as separated monomials.

## A genuine first-digit error and a genuine blind spot

Take ρ=x+y−z, a=(1,1,2). The omitted digit is (2−2^p)/p mod p: at p=5 this is 4, even though the full integer lift evaluates ρ to zero. For a unit z the analogous missing correction is given by a Fermat quotient. No assertion that a fixed triple produces nonzero digits at all primes is needed. For contrast, at the same a the relation ρ² has zero first omitted digit at every prime because its gradient is zero there. This does not allow dropping higher digits: at p=5, the nonzero residue of ρ(T)/p guarantees ρ(T)² is nonzero modulo p³.

A named scalar test only fixes this conormal restriction. It does not identify the whole first fresh submodule. In [the Project 11 reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Integration/Vanishing.lean), the integer Witt point and the substitution of the relations are both in the definition of the selected-prime test. This computation concerns the initial length-two `head lift versus integer lift` at that point, not a proof that the lowered chart or all primed inputs share one integral presentation.

## Depth three adds a second marked term, not another copy of the first

For the Teichmüller lift modulo p³ choose T_i=a_i^(p²) mod p³: successive raises to the p-th power stabilize one extra digit, since congruence mod p^j implies congruence of p-th powers mod p^(j+1). Put d̃=(a−T)/p modulo p² and write Q_ρ(a;v) for the coefficient of t² in ρ(a+t v) (the integral second Hasse derivative in that direction). Then
```
ρ(T)/p ≡ −J_ρ(a)d̃ + p Q_ρ(a;d̃)   (mod p²).
```
Here J is evaluated integrally, and the final quadratic term depends only on d̃ mod p. This is Taylor expansion with T=a−p d̃, so no division by 2 or odd-prime restriction is needed. If the first conormal read is zero, the next observable is the reduction of −Jd̃/p+Q_ρ(a;d̃), not just a scaled copy of J modulo p. For ρ=(x+y−z)² at (1,1,2), the integral linear term vanishes and the quadratic term is the square of the first carry of x+y−z. At p=5 the head inputs modulo 125 are (1,1,57); the squared relation reads 25 mod 125, although the complete integer point gives zero and the entire length-two evaluation is zero. This is a length-three *point read*, not the complete symbolic carry interaction in the lowered source chart.

## Replay

```js
const pow=(x,k)=>BigInt(x)**BigInt(k), mod=(x,p)=>(x%p+p)%p;
for(const p of [2n,3n,5n,7n,11n,17n,31n,97n])for(let x=-9;x<=9;x++)for(let y=-9;y<=9;y++){
 const z=x+y,d=t=>mod((BigInt(t)-pow(t,p))/p,p);
 const omitted=mod((pow(x,p)+pow(y,p)-pow(z,p))/p,p);
 if(omitted!==mod(-d(x)-d(y)+d(z),p))throw Error("carry sign");
 if(omitted!==0n && mod((pow(x,p)+pow(y,p)-pow(z,p))**2n,p**3n)===0n)
   throw Error("higher-digit witness");
}
```
