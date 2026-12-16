# A two-prime reserve can make the two-anchor frontier linear in precision modulus

The unrestricted [unit-mark frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6807baa2c2de7983dca4ec2b1ab0569d63fabf78/sources/two-anchor-arbitrary-mark-partial-precision-pareto.md) has only O(log N) points when D=N is a power of an odd prime. A reserve of just **two primes** can instead produce Θ(N²) frontier points in that same sector. The two reserve primes will depend on N, but for each instance the entire frontier uses the same fixed pair. This specializes the [finite-reserve algorithm](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0e0069797a7f5729536390ed1bdf9c8b2006e92b/sources/two-anchor-fixed-reserve-residue-path-frontier.md) to a family with an exact closed form.

## An inverse-generator construction

Put D=N=3^k, M=DN=3^(2k), and L=3^(2k−1), the order of 2 modulo M up to sign. Indeed v₃(4^j−1)=1+v₃(j), and 2 has order 2L before quotienting by ±1. Set
```
t = 3^(k−1)(3^k−1)/2.
```
This satisfies 0<t<L/2. The sign of 2^t that makes it 1 modulo 3 in fact makes it 1 modulo D and not modulo 3D, since v₃(2^(2t)−1)=k. Use that signed class as the multiplier τ modulo M. Thus τ=1+Dκ with κ a unit modulo N, the same hypothesis as in the logarithmic unrestricted theorem.

Choose reserve primes q<r with q≡2 and r≡2^(-1) mod M, close enough in logarithm that q^(floor(t/2)+1)>r^floor(t/2). The [prime number theorem in arithmetic progressions](https://math.mit.edu/classes/18.785/2021fa/LectureNotes18.pdf#page=7) supplies q in (Y,3Y/2) and r in (3Y/2,2Y) for each sufficiently large Y at the fixed modulus M. Taking Y>2^floor(t/2) ensures the desired inequality. The anchors and marked modulus are unaffected by these choices.

By the primitive [reserve-exponent description](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85dcdd5878734433c314d49f401aeee5ff5e470c/sources/two-anchor-integral-gluing-allowed-bad-primes.md), signed exponents (e,f) must satisfy e−f≡t mod L. If they have the same sign, height equals determinant and is at least q^t, since |e|+|f|≥t; this is dominated or tied by (q^t,q^t). If they have opposite signs, their magnitudes sum to at least t, because the minimum possible sum is t on one quadrant and L−t on the other. Reduce those magnitudes componentwise to any pair adding to t, and take the feasible orientation q in the numerator and r in the denominator. Both costs weakly decrease. Therefore every frontier point is among
```
e=i, f=−(t−i),  i=0,…,t:
H_i=max(q^i,r^(t−i)),    Δ_i=q^i r^(t−i).
```
The determinants strictly decrease in i. If t=2s, height is minimized at i=s: H_s=r^s and H_(s+1)=q^(s+1)>r^s. If t=2s+1, height is minimized at i=s+1: H_(s+1)=q^(s+1)<r^(s+1)=H_s. In either case height strictly increases thereafter, and each earlier point is dominated by the minimum-height point. The exact frontier is therefore i=ceil(t/2),…,t, of size **floor(t/2)+1**. Since t=N(N−1)/6, this is Θ(N²). This is a statement about output size, not just the number of potential search states.

## Literal example

Take D=N=9, M=81, t=12, τ=46 mod 81, q=569, r=1013. Both primes can be verified by trial division through 31, q≡2, r≡41, and q^7>r^6. The seven frontier exponents are exactly (i,i−12) for i=6,…,12. A direct scan of the primitive exponent box (absolute exponents less than 27) agrees. No extra reserve prime is allowed in the claim.

This does not contradict the small-determinant [capped continued-fraction list](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d176adc80ffd9b33e0515d577ba58da63408aef/sources/two-anchor-reserve-capped-continued-fractions.md): the huge frontiers here are well above that cap. Nor does it concern general shtuka gluing.
