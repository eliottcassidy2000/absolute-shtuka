# True precision towers: an effective height trichotomy for a fixed reserve

Continue the [fixed-target Gaussian example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e6f1c589ac8b84677a5f1e3567479e5bf3b8cd2/sources/two-anchor-fixed-algebraic-mark-gaussian-height-vs-single-reserve.md) and distinguish [the genuine principal-precision tower](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b573e162cab8c800f79e8533d8e2fea55259794a/sources/two-anchor-genuine-principal-precision-single-jump.md) from the staged summaries of tame data. In the fixed two-anchor sector take anchors 0 and p^s (p odd), a fixed nonempty reserve Q away from p, and a fixed algebraic p-adic target u in 1+p^s Z_p. A height-H primitive rational frame is equivalent to a multiplier ± product(q^e_q) with numerator and denominator bounded by H.

Let Γ be the group of all these signed reserve products, and put Γ₁=Γ∩(1+p Z_p). Let b be the minimum of v_p(g−1) for nonidentity g in Γ₁. It is finite since q^(p−1)≠1 for any reserve prime. A generator g at minimum b has order p^(m−b) at precision p^m when m>b, by lifting the exponent; consequently the closure of Γ₁ is exactly 1+p^b Z_p. This gives three distinct regimes:

1. **Actual lift.** If u∈Γ, one exact rational frame works at all depths and the minimum heights eventually stabilize to its height. Only finitely many shorter rational frames exist, so each shorter competitor has a finite last precision.
2. **No arbitrarily deep lift.** If u is not in 1+p^b Z_p, there is no lift beyond precision m=v_p(u−1). All lower precisions are realized by the identity.
3. **Arbitrarily deep without an actual lift.** If u is in 1+p^b Z_p but not Γ, every finite level lifts and the cost diverges effectively. There are constants c,C,δ>0 depending on the fixed inputs such that the minimal height H_m, for all sufficiently large m, satisfies
\[
 \exp(c\,p^{\delta m})\ \le\ H_m\ \le\ \exp(C\, p^m).
\]
In particular it eventually exceeds every polynomial in the modulus p^m. The same superpolynomial lower conclusion holds for the least determinant since |ad|≥max(|a|,d).

For the upper bound in case 3, use one fixed g realizing the minimum b and choose a centered exponent of size at most p^(m−b)/2 to match u mod p^m. This may be a product of several reserve primes, but its own exponents are fixed before precision grows. For the lower bound use [Yu's p-adic logarithmic-form bound for valuations of multiplicative forms](https://doi.org/10.1515/FORUM.2007.009), with the algebraic numbers -1, u, and the finitely many reserves fixed, and exponent -1 on u. The multiplicative form is nonzero because γ≠u for all γ in Γ. In a fixed completion containing u, it gives
\[
 v_p(\gamma/u-1)\le K\log(2+\max_q|e_q|).
\]
Thus a witness at precision p^m must have max |e_q|≥exp(m/K)−2. In a reduced signed reserve fraction, each q occurs in only one of numerator and denominator, so H grows at least exponentially in that exponent. This is where the common global reserve, rather than locally variable numerator/denominator support, becomes a strong arithmetic restriction.

**Rational example.** Keep anchors 0,5 and the constant target u=6. Reserve {2} gives b=1, via −4, but cannot give the exact multiplier 6. Thus it reaches every finite precision at an effectively superpolynomial height in the modulus. Add reserve prime 3 and the single frame (a,c,d)=(6,1,1) works at all precisions and is eventually optimal. In the algebraic Gaussian example u²=−4 even unrestricted rational support does not give an actual lift; here one extra prime does. This is a fixed-anchor height statement, not a logarithmic-form bound for all shtuka morphisms.
