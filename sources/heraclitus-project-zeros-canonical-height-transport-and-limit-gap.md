# One canonical transport pays the full fixed-scheme defect sum

This follows the [ordinary entropy transport crosswalk](https://github.com/eliottcassidy2000/math/blob/d12730d2c9f627beb9ff2ddfd82c7762fa4da9c2/research/absolute-shtuka-source-height-transport-determinant-entropy.md) through the actual finite-prime quantifiers. This is a paper-level consequence of the source **given** its height axiom, not a proof of that axiom or a construction of the underlying arithmetic object.

## Declaration ledger

- [Original project-zeros M64137, 138–150 and 173–181](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M64137.lean#L138-L181): w492976 is the supported row-stochastic transport with prescribed column sums. w082968 is the linear log-entry contribution plus row entropy. w049128 requires all shift-vector inequalities at the fixed scheme. w988133.le makes each local defect nonnegative. The star field allows an existential witness for each finite prime set and positive error, not a new board per prime.
- [Original M60324, 13–57](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M60324.lean#L13-L57): the supported weights lie in the compact unit cube, the objective is continuous, and w233922 passes a *feasible witness* and its bound to a pointwise functional limit. It does not assert convergence of selected optimizers.
- The [renamed compactness proof, exists_transport_of_tendsto](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f20031208292fad021f0f4433de15fa0b350dc5a/Edition/P/Auxiliary/T/TransportEntropyCompactnessPart2.lean#L39-L65) is the same interface. The [renamed scheme predicate HasDefectEntropyBound](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f20031208292fad021f0f4433de15fa0b350dc5a/Edition/P/Auxiliary/S/SchemeUltralimitsAndPrimeAxioms.lean#L105-L108) displays the finite prime set explicitly. Reading edition main compared identical to f2003120 on this pass.

## Exact fixed-scheme reformulation and stability

Freeze the standard scheme and its integer matrix v, shift β₀, and functional J. In the unit cube let T be the row-stochastic transports on the fixed support for which **their own column sums** satisfy all the source subgradient inequalities. T is closed and convex: the column-sum map is linear and the inequalities are closed affine half-spaces, even if J was not assumed convex for this reformulation. The empty prime set and any positive ε give a member of T under star.

On this nonempty compact set H(w)=w082968(v,w) is continuous and strictly concave (each nontrivial entry has the strictly concave −x log x term), so take its unique maximizer w*. For any finite prime set P, star bounds its defect sum by H(w*)+ε for every ε>0. Let ε go to zero, and then take the supremum of these finite sums. Nonnegativity from w988133.le identifies the supremum with the full prime series, which is therefore finite and at most H(w*). Conversely this one exact all-prime witness implies every finite approximate star inequality. Empty feasible sets are explicitly excluded; no conclusion comes from entropy alone.

There is quantitative stability on this same fixed T:
```
H(w*)−H(w) ≥ Σ_rows KL(w_row || w*_row)
           ≥ (1/2) Σ_rows ||w_row−w*_row||₁².
```
To see the support issue, an entry usable by some feasible w cannot be zero at w*: moving a little toward w would gain a positive −t log t term there versus O(t) changes at the positive entries. Thus w* is positive on all usable entries. The entropy difference is the sum of the displayed row KL divergences **minus** the first derivative at w* in direction w−w*. That derivative is nonpositive by optimality on the convex set. Pinsker gives the second inequality. In particular this gives one well-defined canonical choice for the transport comparison, not a canonical random lattice layer and not the same as assuming a primewise family of layers has a common lift.

## A precise nontransfer at the ultralimit

Even uniform convergence of the shift functional does **not** give convergence of those canonical optimizers. On the fixed one-row board (1,1), write
```
J_i(β₁,β₂)=β₂+max(0,β₁−β₂−1/i),   β₀=(0,0).
J'(β₁,β₂)=max(β₁,β₂).
```
The functions differ uniformly by at most 1/i, and d_i=e_i=0 satisfies all the hypotheses of w233922. At β₀ each J_i is affine locally with unique gradient (0,1), hence its only feasible transport and optimizer is (0,1). The limiting feasible set allows every (t,1−t), and the unique entropy optimizer is (1/2,1/2), with value log 2. The old transports converge to an allowed witness of value zero, exactly as the source lemma promises. Promoting that lemma to optimizer continuity would require an additional recovery condition for feasible limiting column masses, not just convergence of J or continuity of the objective.
