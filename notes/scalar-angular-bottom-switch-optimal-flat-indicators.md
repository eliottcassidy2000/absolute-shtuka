# Projective flats optimally cancel multiple bottom-layer switch digits

This is a two-sided scalar result. Start with the [leading cancellation test](https://github.com/eliottcassidy2000/math/blob/06849724958ee2fa4f953adbde33080e6f91f9ef/research/scalar-angular-diagonal-bank-leading-denominator-code.md), not the one-sided row or transpose erasure models. Let B=(Z/p^b)^r, p odd, r≥2, and take angular weights η=ω^j and η⁻¹ with 1≤j≤p−2. Use a row-weighted forward matrix X. Let w be an indicator bank on the order-p marks, zero on all other marks. The raw denominator limit is (r−1)b. For 1≤t≤r−1, the smallest nonempty indicator bank that removes at least t denominator digits has exactly
```
1+p+⋯+p^t
```
marks. The minimizers are exactly the projective t-flats, and every such flat removes exactly t digits. Arbitrary integral amplitudes, higher conductor banks and projective Lean transfer are not covered by the multidigit claim.

To see the normalized entries, both reads must have full depth b to couple to an order-p port. The reciprocal formula X⁻¹=p^(1−rb)Y supplies a factor p^(1−rb) and the row weights in X and Y supply p^(b−1) altogether. After clearing the raw denominator, read pairs are indexed by any two nonzero linear forms A,B over F_p and give exactly
```
K_w(A,B)=Σ_[x] w_[x] η(Ax) η⁻¹(Bx).
```
Assign both angular functions value zero at zero. Rescaling each port does not change the product. The A=B tests force the number of selected points outside every hyperplane to be divisible by p^t. Let the support span vector dimension m, and restrict to forms on that span. For every nonzero form there the outside count is positive and at most p^(m−1) (the outside size in the entire projective space of the span). Thus m≥t+1. Average the lower bound p^t over all nonzero forms modulo scalars. Every selected point is outside exactly p^(m−1) hyperplanes, so
```
|supp w| ≥ p^t (p^m−1)/((p−1)p^(m−1)) ≥ (p^(t+1)−1)/(p−1).
```
The first expression is strictly increasing in m. Equality at the final threshold forces m=t+1 and the entire flat. This lower bound uses only same-side read pairs.

Conversely for an entire projective flat P(U) of dimension t, sum over the nonzero vectors of U and divide by p−1. If the two restrictions are independent, the sum factors over both independent field values and vanishes, since η is nontrivial. If either restriction vanishes, the sum is zero. If they are proportional and nonzero, the value is a unit times p^t exactly. Thus cross-reads impose no extra cost for the optimizer, and the gain cannot exceed t. For instance at p=3, two digits require exactly the 13 points of a projective plane, gains that are realized even when b is large. The result does not classify larger indicator supports; hyperplane divisibility is only a necessary condition for them.
