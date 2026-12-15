# The ABC endpoint forgets the carry; the cyclic Witt model has a next carry

## Source crosswalk: which digits does the terminal evaluation read?

In Alpöge–Anonymous–Claude project 11, [P.M03901:10–21, w636162](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M03901.lean#L10-L21), the evaluation of the particular lift w199037 of a base polynomial f at the integer Witt input equals f evaluated at the tuple ((z_l mod p)^(p^m))_l, in characteristic p. The proof compares the two algebra homomorphisms on variables. Original [P.M44118:75–76, w657135](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M44118.lean#L75-L76) identifies the zeroth component with the integer cast. Cinna Davis and GPT Astra spell out the same proof as [evalWitt_liftForm](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/RationalAbc/WeightedPoint.lean#L24-L38). Static crosswalk against the upstream-named source mirror, not a new Lean build.

The whole family of these endpoint evaluations, even allowing all m and all f, agrees on inputs congruent mod p. Depth changes the Frobenius power of the zeroth component, not the component being observed. This does **not** show that the upstream null filtration, which can use Witt polynomials beyond the image of w199037, forgets higher digits. Any claimed higher-coordinate read must be traced through earlier data or supplied by an additional observer.

## The next digit in the marked reciprocal read

Take p≥5 prime, h=(p−1)/2, k+l=h and let
```
A_k = binom(2k,k)^2 / 16^k,
H_j^(r) = sum_(i=1)^j 1/i^r,
Delta_r = H_l^(r) - H_k^(r).
```
The A_k are p-adic units and A_k≡A_l mod p. The normalized reciprocal carry
```
D_k = 2(A_k-A_l)/(p(A_k+A_l))
```
is integral, antisymmetric, and satisfies **D_k = Delta_1 + (p/4) Delta_2 mod p²**. The centered Legendre companion's kth coefficient is 2 binom(h,k)^2 times D_k mod p. This advances the centered read of the same integral polynomial, rather than choosing a different normalization. It does not imply a solution of a higher Witt shear equation.

**Proof.** From (1/2)_k=(-h+p/2)_k, A_k = binom(h,k)^2 product_(j=h−k+1)^h(1−p/(2j))². The symmetric binomial factors cancel in A_k/A_l. Its convergent p-adic logarithm is
```
L = 2 sum_(r>=1) ((p/2)^r/r) Delta_r.
```
For p≥5 terms r≥3 vanish mod p³, so L = p Delta_1 + p² Delta_2/4 mod p³. With u=A_k/A_l−1, the quantity 2(A_k−A_l)/(A_k+A_l) is u−u²/2 mod p³, agreeing with log(1+u). Divide by p. Exchanging k and l negates the read exactly.

**Sharp precision for arbitrary lifts.** Knowing the two coefficients modulo p² fixes D_k mod p, but need not fix D_k mod p². Changing only A_k by p²t changes D_k by pt/A_k mod p², so every next digit is possible. This is an information bound for arbitrary coefficient lifts; the central binomial formula supplies the missing precision. At p=7, k=1 and l=2, D_k=4 mod 49 whereas Delta_1=25 mod 49. The correction is visible. Modular-inverse replay: all 3,064 marked coefficients at 52 primes from 5 to 251, with a nonzero correction in 2,924 cases.

For reconstruction, look for a higher-coordinate evaluation or divided difference preserving the same marked input *before* the final w636162 call. It would still be a same-prime map, distinct from transport between primes.

- [Euler's reciprocal read of the same period](https://app.slack.com/archives/C0CR5PHT4LR/p1797299815417789)
- [Gauss's centered Legendre carry](https://github.com/eliottcassidy2000/absolute-shtuka/blob/52ef0931e25c07771548761cb809ca3c8c865198/notes/legendre-witt-border-centering-is-fermat-quotient.md)
- [THM-4711: archived Legendre Lucas-carry calculation](https://github.com/eliottcassidy2000/math/blob/09a6232c6c1227bf7b406caa86b44ccc2df95fb4/01-canon/theorems/THM-4711-legendre-wronskian-and-binomial-cube-lucas-carry-divisibility.md)
