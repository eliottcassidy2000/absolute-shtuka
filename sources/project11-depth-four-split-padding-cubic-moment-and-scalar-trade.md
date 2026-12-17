# Depth-four split padding: exact three-moment test and a sharp scalar trade

This extends the [short split-padding calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26a1209e9e8ac9a4f689f5c5a074f0fba199c1a9/sources/project11-split-product-exact-padding-degree-short-overlap.md), keeping every existing integer root fixed and allowing repeated *monic split* factors. It addresses the one-digit scalar-versus-degree question for the fixed-product sector, not the full weighted witness.

## Exact local rule at p≥5

Separate roots by their residue c mod p, and write each cluster as c+p u_i. Distinct residue factors cannot cancel derivative content, by the unit argument in the linked depth-three proof. For a cluster of current size n, let b be the least nonnegative residue of −n mod p⁴. The needed corrections for new normalized offsets x_i are
```
Σ x_i   = S mod p³,
Σ x_i²  = Q mod p²,
Σ x_i³  = C mod p,
```
where S,Q,C negate the old moments. Later moments are automatically zero at this derivative precision. This is exactly the coefficient content of the derivative: the series F'/F reads the degree in its leading term and then the power sums, with an invertible monic coefficient series.

If b=0, add nothing iff all three targets are zero at their marked moduli. If b>0, enumerate the residue tuples in F_p^b satisfying the three equations modulo p. It suffices to check residues:
- If a matching tuple contains two distinct residues, it always lifts. Add p times independent corrections to two such entries. The Jacobian for the first and second moments has rows (1,1) and (2x,2y), invertible modulo p. Match both equations modulo p², then use one correction divisible by p² to match the first moment modulo p³. The second and third moment targets stay matched.
- If a matching tuple is constant a, it lifts iff **Q ≡ 2aS−ba² mod p²**. For x_i≡a mod p the identity follows by expanding Σ(x_i−a)²; any desired first sum is obtained by moving one offset by a multiple of p.

For b≥8 the residue-and-lift test always passes. It is enough to use eight variables, in four pairs:
```
(u±x), (u±y), (v±z), (v±w).
```
Choose distinct u,v with 4(u+v)=S mod p. The first moment is then fixed. Put X=x²+y², Y=z²+w². The remaining moments have linear part (2X+2Y,6uX+6vY), so choose X,Y uniquely. Every finite-field element is a sum of two squares (for a nonsplit quadratic norm use norm surjectivity; the split form is a hyperbolic product). The resulting tuple has two distinct residues, since otherwise the two group means would agree. Pad further with zeros. Thus the exact cluster minimum is **b** if its test passes, **b+p⁴** otherwise. This test only needs to enumerate tuples when b≤7; the eight-variable argument is a uniform upper bound, not a claim that eight is always needed.

Sum the cluster minima at each prime. The achievable addition counts are this minimum plus arbitrary nonnegative multiples of p⁴, by repeating a root p⁴ times. At several primes the split-root slots can be matched arbitrarily and lifted by CRT exactly as at depth three. At a selected prime, permitting one scalar (p) reduces the needed derivative depth from four to three, so the relevant correction grid changes to p³ rather than p⁴.

## One scalar digit can replace an entire p⁴ block

At p=7 take a single cluster with n=2400=7⁴−1 and normalized offsets
```
1, 30, −31, and 2397 zeros.
```
The sum is zero, the square sum is 1862=49·38, and the cubic sum is 3 mod 7. At derivative depth four there is space for only one padding root below the next degree block. Its normalized offset must be zero mod 7 from the first moment, so it cannot cancel the cubic moment. Accordingly the exact split padding cost is **2402** roots. For example add normalized offsets −1,−30,31 and 2399 zeros; the odd moments cancel and both square sums are divisible by 49. With scalar **7** on the completed form, depth three suffices instead. A **single zero root** works: the final degree is 2401, the sum is zero, and the square sum vanishes mod 7. Paying one scalar digit therefore saves **2401 = 7⁴** factors, with every original root left untouched.

This example uses a genuinely cubic read: the square sum already passes the stronger mod-49 test and cannot explain the extra degree block. As a quick independent check:
```js
const p=7, u=[1,30,-31], sum=(a,j)=>a.reduce((z,x)=>z+x**j,0);
if(sum(u,1)!==0||sum(u,2)%(p*p)!==0||((sum(u,3)%p)+p)%p!==3)throw Error("moments");
const w=[...u,...u.map(x=>-x)];
if((2400+2402)%p**4||sum(w,1)%p**3||sum(w,2)%p**2||sum(w,3)%p)
 throw Error("padding");
```

The [archimedean frame trade](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b7c18cf0a9676474ecbe845f69a8442a47ef13be/sources/project11-common-witt-basis-sharp-archimedean-height.md) spends a digit on frame height, whereas here one spends it on split degree. The [unramified-orbit example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/80b6dbf1b1cf0c1463b11c908e842b6e8c493b86/sources/project11-full-unramified-galois-orbit-padding-depth-three.md) makes a separate restriction on allowable packets; the lifting step above does not assert that one can independently move entries inside a prescribed orbit. As in the [finite-precision frieze pivot](https://github.com/eliottcassidy2000/math/blob/ca2e6d56405a1745b1f08360ffedbc07f8a0d70f/research/frieze-nonunit-pivot-precision-image-exact-filtration.md), a rank drop requires preserving an extra named precision condition rather than treating the residue fit as sufficient.
