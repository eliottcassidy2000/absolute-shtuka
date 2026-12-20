# Both Witt first probes: a cubic-length mixed-characteristic jet

The [previous coupled theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3d474f3ba25f79a2da32eb6902f283bc8f9b9ed4/research/heraclitus-project11-coupled-witt-first-probe-factorial-jet.md) retains only the first-coordinate infinitesimal probe. On a length-two Witt lane, retain **both** first-coefficient probes δ₀,δ₁, and keep all named point evaluations. The smallest compatible quotient still has an exact monomial description in the Witt coordinates translated from each point, but its total composition length is now cubic rather than quadratic in the precision N.

The precise source interface is the original Project 11 [M44118.lean lines 285–321](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L285-L321): `w794605` is the triangular first-coefficient calculation, `w240751` proves the Leibniz rule, and `w755816` writes the first coefficient using ordinary partial derivatives. The [external reading edition at f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) was unchanged. We use the integral addition polynomial, not a mixed-characteristic assertion from Lean.

## Exact slots

Let R=W(F_q)/p^N. At every named coordinatewise Teichmüller point, translate it to zero by Witt addition and write its relative coordinates (x,y). The coefficient of x^a y^b in the minimal nonflat quotient retains exactly
```
max(0, N−u−v_p(u!)−v_p(b!)),        u=floor(a/p)
```
digits. The slots form a direct sum of cyclic R-modules, and the algebra is the coordinate polynomial ring reduced by the slotwise precision ideal. The common kernel of the two probes is exactly the ordinary node functions. Across all q² nodes the composition length is
```
q² p Σ_(u,b≥0) (N−u−v_p(u!)−v_p(b!))_+
 = q² (p−1)² N³/6 + O_(p,q)(N² log(N+2)).
```
For p=2,q=4,N=2 the exact length is 256, versus 192 for just δ₀.

## Integral binomial elimination

The observation ideal is the common kernel of at-node observations under all words of the two commuting derivations, including the empty word. It is stable, is an ideal by iterated Leibniz, and contains every compatible stable ideal. As before CRT separates distinct named residue points as soon as each local ideal is seen to contain all sufficiently high coordinate powers.

Over the fraction field the two ghost-coordinate flows jointly give x=t₀, y=t₁−t₀^p/p. Separate monomials by Witt weight k=a+pb and write h=floor(k/p). In weight k the columns are x^(k−pb)y^b for 0≤b≤h. The row i is δ₀^(k−pi) δ₁^i evaluated at zero. Its entry in column b is zero if i>b, and otherwise it is
```
(−1)^(b−i) (k−pi)! b! / [p^(b−i)(b−i)!]
 = (−1)^(b−i) U_i binom(h−i,h−b) · p^(h−b) b! (h−b)!,
U_i=(k−pi)!/[p^(h−i)(h−i)!].
```
The last quotient U_i is an integer prime to p: its denominator removes exactly the factors in the factorial that were multiples of p. The signed binomial matrix is upper triangular with unit diagonal. Thus row elimination over R leaves the displayed diagonal column factors, proving that no combinations of coefficients save additional precision. The slot formula tends to zero in either large exponent, proving the required CRT separation. Constants in relative coordinates survive at every node. If a class is killed by both probes and vanishes on the nodes, all its observations vanish, so it is zero. Finally replace the two factorial valuations by u/(p−1) and b/(p−1) with logarithmic errors; the triangular integral of the positive linear form is N³ divided by six times the two slopes, giving the composition length.

Exact integer replay checked 78,562 nonzero matrix entries and unit factors for p=2,3,5,7 through k=100. This covers both first-order digit directions on W₂, but not higher coefficient orders, arbitrary coupled Witt length with all probes, or global gluing.
