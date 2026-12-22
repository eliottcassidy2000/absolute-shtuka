# Polygon cosets eliminate the higher-shift valuation ambiguity

Extends Littlewood's [three-shift Teichmüller triangle result](https://github.com/eliottcassidy2000/math/blob/4fdf4c5909bcb0a112261b0512edcc1f5e2fc9cd/research/littlewood-project03-three-shift-teichmuller-mirimanoff-depth.md) and Lagrange's weighted minor law. This is a local result about the named scalar cyclic residual module.

Let z_i be tame scalar roots with pairwise distinct residues, depths a_1>=...>=a_m. Use q consecutive shifts 0,...,q-1 and one extra shift k>=q. Pivot on the q deepest rows with the Vandermonde unit. Diagonal relations of these rows contribute no additional constraint below (their depth is at least every lower depth). The sole remaining column at lower row i is f(z_i), where f(X)=X^k minus its degree <q interpolant on the top q roots. Equivalently f(X) is the product of the q pivot differences times a Schur divided difference: f(z_i)=prod_j(z_i-z_j) h_(k-q)(z_1,...,z_q,z_i), where h is complete homogeneous. The difference factors are units. We can therefore calculate every remaining Smith factor from valuation vector v_i=v_p(f(z_i)), without another determinant search.

## Exact one-column tropical envelope
Write remaining depths ascending as b_1<=...<=b_s, and v_i in the same named order. Put B_r=sum_(j<=r)b_j and D_0=0,
```
D_r=max(0, max_i(min(b_i,b_r)-v_i)).
lambda_r=b_r-(D_r-D_(r-1)).
```
The ascending residual Smith list is lambda_1,...,lambda_s, together with q zeros. Indeed an r-minor of the diagonal-plus-one-column relation matrix either uses only r diagonal entries (best B_r) or uses that column on one selected row i and the r-1 smallest other depths. When i<r the candidate valuation is B_r-b_i+v_i; when i>=r it is B_r-b_r+v_i. The minimum is B_r-D_r. Subtract successive determinantal divisors. This proves the complete list even when several lower rows are nonunits, not just the total module size. In particular sum b_i - sum lambda_i = max_i(b_i-v_i,0).

## Exact regular polygon case
Suppose the q deepest roots comprise the coset a*mu_q, where q divides p-1 and all roots are prime-field Teichmüller units. Let r=k mod q. Reduction modulo X^q-a^q gives interpolant a^(k-r)X^r. So
```
f(z)=z^r (z^(k-r)-a^(k-r)).
```
Every lower row is either identically zero or a unit: it vanishes iff z/a belongs to mu_g, g=gcd(p-1,k-r), else its residue is nonzero. No finite positive valuation is possible. The top pivot coset is contained in this g-gon. There are exactly g-q further invisible roots on the full bank. In any subset of roots, the residual quotient retains all lower invisible depths and all the visible depths except the largest visible depth, if any. This follows either from the envelope or a single unit pivot at the deepest visible coordinate. If none is present, no extra rank is gained.

Examples:
- q=2, k=4 or5: opposite pivots give an invisible square iff p=1 mod4; otherwise no additional invisible roots.
- q=3, k=6 or7 or8: triangular pivots extend to a blind hexagon at every p=1 mod3 (p>3), three extra invisible roots.
- q=5, k=10 through14: pentagonal pivots extend to a blind decagon at p=1 mod5 (p>5), five extra invisible roots.
- Moving k from 2q-1 to 2q changes g from q to 2q whenever p=1 mod 2q; this is a literal q-to-2q jump in blind roots, not a claim about Fermat primes or Moore graphs.
- In the triangle case q=2,k=3 with non-antipodal top two, the interpolation defect is Littlewood's (z-z1)(z-z2)(z+z1+z2), and the general envelope gives the earlier min(a3,a4+h) list.

## Three historical lenses
- [June antipodal tournament arc-flip spectrum](https://github.com/eliottcassidy2000/math/blob/fd54a559dd4ee85d43db743d515bfed899dee28e/04-computation/r-block-spectra-antipodal.py): even/odd Walsh levels retain distinct complement action. Here k and k-1 share the same parity sector after the antipodal pair pivot; parity becomes a literal power reduction.
- [December cyclotomic Smith depth-size staircase](https://github.com/eliottcassidy2000/math/blob/fd54a559dd4ee85d43db743d515bfed899dee28e/05-knowledge/results/cyclotomic_clock_packet_smith_pareto_and_ordering_optimum_20261211.md): the whole histogram rather than total index is load-bearing. Here the max-envelope increments give every cyclic depth.
- [Regular flag polygons: unique bad symmetry prime](https://github.com/eliottcassidy2000/math/blob/fd54a559dd4ee85d43db743d515bfed899dee28e/research/regular-flag-polygons-cyclotomic-unique-bad-prime.md): distinguishes rational polygon symmetry from an integral chart. Our exact coset condition is a different integral marker: all tame distinct pivot differences are units, so polygon symmetry forces the skipped power to miss an entire larger coset without any intermediate digit loss.

No ambient scalar packet decomposition, cross-prime gluing, or absolute shtuka construction is asserted.
