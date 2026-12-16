# Prime-power carries cannot be rescued by extra terms in the Lean coefficient gate

Let H=2^g, M=H−1. Use the same individual algebraic-coefficient gate as in the [source crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/098eb48c96907d738a9b58412f96b7ba06370320/sources/bombieri-lang-lean-size-marked-toric-carry-gates.md): an admissible nonzero coefficient has an integer source polynomial of coefficient mass at most H. Evaluate at X=t, Y=Ct^D for positive integer C and 2≤D≤g; t is treated as an indeterminate over the coefficient field. The [two-term multiplication-table test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4ca4441499365df883c30f78dcf199cc2cbfeeae/sources/bombieri-lang-single-carry-exact-algebraic-gate.md) is exact when g<2D. The following restrictions hold **in every degree window**, with arbitrary numbers of terms in the vanished fibers:

1. **Prime powers are classified exactly:** for C=p^e there is an admitted relation iff e≤2 floor(log_p M). Extra terms do not enlarge this part of the multiplication table.
2. **Universal outer fence:** C≤M² for every integer C admitting a relation, regardless of the number of terms.
3. A stronger mixed local restriction applies to A=product of the prime-power factors p^e of C with p^e>M. If A>1, in any nonzero equal-exponent block the first coefficient α and its immediate successor β must both occur. With algebraic degrees dα,dβ, one has A≤M^(1/dα+1/dβ). In particular A>M^(3/2) forces both coefficients to be rational. This is a restriction on the first two occupied positions, not a factor test for all mixed C.

## Proof

After dropping any T-power from a source polynomial for a nonzero coefficient, both endpoints are nonzero integers of absolute value at most M. The primitive minimal polynomial divides it over the integers, and its endpoints divide those in the source. This bound does not require that taking a factor preserves total coefficient mass.

For an embedding into the algebraic closure of Q_p and the valuation normalized by v_p(p)=1, put k_p=floor(log_p M). Every admissible coefficient α satisfies
```
−k_p ≤ v_p(α) ≤ k_p.
```
Above k_p the nonzero constant of its integer source polynomial is the unique valuation minimum; below −k_p the leading term is the unique minimum. In a vanished equal-exponent block, factor out the initial power of C and write Σ_j α_j C^j=0 with α_0≠0. If e=v_p(C)>2k_p, the valuation intervals for successive j are disjoint and ordered, giving one unique minimum. This is impossible. For C=p^e with e≤2k_p split e=e₁+e₂ with e_i≤k_p; the degree-D binomial Y/p^e₁ − p^e₂ X^D is admitted. This proves the first statement.

At a complex embedding every nonzero coefficient satisfies 1/M≤|α|≤M. For a root with |α|≥1, bound the leading term by the remaining coefficient mass times |α|^(degree−1). The lower bound follows by reversing the source polynomial. If C≥M²+1, the highest occupied term at index s has magnitude at least C^s/M, but all earlier terms have total magnitude at most M(C^s−1)/(C−1), strictly smaller. This proves the outer fence.

For p^e dividing A, e>k_p. Every j≥2 term has valuation at least 2e−k_p>k_p, strictly greater than the constant term. Therefore the j=1 term must occur and v_p(α)=e+v_p(β) at every embedding. Both v_p(α)>0 and v_p(β)<0. All p-adic roots of the primitive minimal polynomial fα are positive in valuation; its leading coefficient is thus a p-unit by primitivity, and the constant's valuation is the sum of the root valuations. For fβ all root valuations are negative, its constant is a p-unit by reversing the polynomial, and the leading valuation is minus the sum of the roots' valuations. Averaging v_p(α)=e+v_p(β) over embeddings of a common field gives
```
e = ord_p(fα(0))/dα + ord_p(lc(fβ))/dβ.
```
Multiply over the primes of A and use the two endpoint bounds M. If one algebraic degree is at least two the exponent sum is at most 3/2. This proves the third statement.

For example at size four M=15. No number of fitting terms detects the integer carry 128 (p=2, e=7 exceeds 2 floor(log₂15)=6), while 64 is detected by 8×8. Neither the outer numerical interval through 225 nor the existence of room for three terms decides this. Mixed composites within the outer fence remain a separate problem.
