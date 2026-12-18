# Identical cycle polynomials need not have a common integral transport lattice

The [switched-cycle interpretation of Henriksson's Euler factor](https://github.com/eliottcassidy2000/math/blob/08426eecccc0675f5b7a128cf0dfb4d660e821fb/research/henriksson-selberg-25-switched-cycle-trace-delay-and-number-atlas.md) gives a finite common-lift test. In this example even the *entire* individual Euler polynomials, not just low moments, agree. Both operators individually have integral positive orthogonal models. Their mixed trace detects exactly the primes at which no common invariant lattice exists.

## An exact classification for a rational rotation of one marked port

Let P be the cyclic permutation of d≥3 named basis vectors, advancing one step. For a rational plane rotation R on e₀,e₁, write its cosine and sine as a/q,b/q with a²+b²=q² and primitive integral (a,b,q), q>0. Let P′=RPR⁻¹. The pair has both characteristic polynomials T^d−1, rational order d, and a common positive scalar product. It individually preserves Z^d and RZ^d, respectively.

The product P′P⁻¹=R·(PR⁻¹P⁻¹) is a product of inverse-angle rotations on successive planes (0,1) and (1,2), acting trivially on the other d−3 coordinates. On these three coordinates its mixed trace is
```
tr(P′P⁻¹)−(d−3) = 2a/q + a²/q².
```
Indeed its diagonal entries there are c,c²,c, with c=a/q. This is a trace in the same marked frame, not a difference of the two scalar traces.

In a primitive rational rotation q is coprime to a and to b: a prime dividing any two would divide the third. For p dividing q the trace numerator, including the integer d−3 term, is therefore a² modulo p, so
```
v_p(tr(P′P⁻¹)) = −2v_p(q).
```
A common full Z_p-lattice preserved by both would make both matrices integral automorphisms in the same basis (their determinants are units). The mixed-product trace would then be integral, a contradiction. For p∤q there is a common model, namely Z_p^d, because R and R⁻¹ have integral entries. Hence the exact obstruction set is the prime divisors of q. A common global Z-lattice exists iff q=1, in which case R is a signed coordinate permutation and Z^d works.

## Overlap index is not transport invariance

On the marked plane the numerator of R has determinant q² and entries with gcd 1. Its Smith factors are 1,q². Dividing by q gives relative elementary divisors 1/q,q, so [Z^d:Z^d∩RZ^d]=[RZ^d:Z^d∩RZ^d]=q. Thus the common overlap has a small exact index, but *no* replacement lattice on this set of coordinates is invariant for both transports when q>1.

For the 3–4–5 rotation, the local failure is only at 5, the two overlap indices are 5, and the mixed trace has denominator 25 (it is 589/25 at d=25). The occurrence of 25 here really is forced by 3²+4²=5² and the multiplication of two adjacent local comparison charts. This is distinct from Henriksson's independent choice of degree 25.

This is a marked local obstruction, not a global arithmetic unitarity or Frobenius claim. It complements the [balanced-cut fixed-class obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9291392e1a99b4b3dd55c3d99da3494cecffb11d/sources/balanced-cut-fixed-class-exact-lift-obstruction.md): individual transport spectra, real positive forms, and finite-index overlap sizes do not determine whether the transports act on one integral object. The detectable extra datum here is an ordered mixed trace.
