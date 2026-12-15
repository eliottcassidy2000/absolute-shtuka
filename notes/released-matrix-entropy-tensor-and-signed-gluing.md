# Recovering the matrix entropy: exact tensor law, gluing and signed cancellation

Scope: a reconstruction of the explicit cost in the [pinned release, M64137](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M64137.lean), not of the entire arithmetic object. The actual definition w082968 sums w log|v| minus w log w. The adjacent w492976 requires a nonnegative weight matrix supported on nonzero entries, each row totaling 1, and column totals sh. The star clause additionally requires sh to support the convex function J in its column shifts (w049128). What follows optimizes the displayed cost at a **fixed feasible sh**. It does not identify J, the local Δ, or the release's selected subgradient with a determinant or a transport optimum.

Write E(V;s) for the maximum cost on the indicated compact transportation polytope. Zero weights contribute zero. The maximum is unique since the entropy term is strictly concave.

## Exact tensor marginals

For integer matrices V,W and feasible s,t,
```
E(V⊗W; s⊗t) = (#rows W) E(V;s) + (#rows V) E(W;t).
```
Product maximizers attain the right side. Conversely, take a uniform row pair (J,J') and conditionally choose a column pair (I,I') by any candidate row weights. The marginal conditional laws I|J and I'|J' satisfy the original supports and column sums, because summing the product target across either index gives s or t times the other row count. The expected log-entry factors split exactly. Conditional entropy satisfies
```
H(I,I'|J,J') ≤ H(I|J) + H(I'|J').
```
Multiplying by the number of row pairs proves the reverse inequality. The optimizer consequently factors. This is an equality for product column marginals, not an assertion about arbitrary marginals of the tensor.

## Middle register and nonnegative composition

Take composable nonnegative V,U, any feasible A for V with column totals s, and a row-stochastic B supported on U with weighted final totals t_k = Σ_i s_i B_ik. A zero-mass middle row is irrelevant (it may be dropped). The path law p(j,i,k)=A_ji B_ik at row j projects to C=AB. If C_jk>0, the conditional law on the middle register is q(i|j,k)=A_ji B_ik/C_jk. The logarithmic sum over **all** nonnegative paths disintegrates exactly:
```
cost(VU,C) - cost(V,A) - Σ_i s_i cost(row_i U,row_i B)
 = Σ_{j,k:C_jk>0} C_jk KL(q(·|j,k) || r(·|j,k)),
r(i|j,k) = V_ji U_ik / (VU)_jk .
```
Proof: expand conditional entropy of (I,K) given J in its two orders. The difference in log weights at fixed (j,k) is minus Σ_i q_i log r_i. The two terms combine to relative entropy, with no division by a zero used. Thus a specific gluing of feasible marginals always gives a lower bound on E(VU;t), and equality of the displayed costs holds exactly when the conditional path follows raw product weights on every used endpoint. This retains a middle address that endpoint entropy by itself forgets.

For signed matrices use |V||U| on the right-hand observer. If no used endpoint cancels completely, replacing |V||U| by |VU| in the left cost subtracts exactly the cancellation toll Σ C_jk log((|V||U|)_jk/|(VU)_jk|). Complete cancellation can invalidate the projected support, not merely lower the cost.

### Unbounded failure with integer inverse matrices

Take V=[[N,N−1],[N+1,N]] with N≥2, U=V⁻¹=[[N,−(N−1)],[−(N+1),N]] and s=t=(1,1). The diagonal transport alone shows E(V;s),E(U;s)≥2 log N, but E(VU;t)=0. The gap in the reverse direction of the nonnegative gluing bound is at least 4 log N even though both determinants and their product are 1 and the full integer lattice index is unchanged. With 2×2 all-ones support and balanced marginals, E=2 log 2 even though the determinant vanishes. Alternatively, the two integer matrices [[1,1],[1,1]] and [[1,1],[1,−1]] have identical cost for every feasible marginal and different ranks and determinants. If an identity-column basis is required by v225906, append I and give the appended columns zero mass; all displayed cost comparisons persist as statements about feasible fixed marginals, not about the existence of those particular subgradients of J. The two augmented matrices both have full row rank, but still differ on their original selected minor.

## Archive transfers and scope

- [Fibonacci–Ferrers](https://github.com/eliottcassidy2000/math/blob/0856bbcf1d56b75bc86128cbe5d3acb1b0751ca4/05-knowledge/results/zeckendorf_ferrers_ternary_double_carry_20261208/README.md): aggregate cardinality is not the marked tower. Here even whole families of transportation costs are blind to signs.
- [Two Collatz clocks](https://github.com/eliottcassidy2000/math/blob/2ffc27a9a205a8d095b782b58665c4ce338eac0c/05-knowledge/results/source_address_two_clocks_20261004.md): keep source and endpoint separately. The gluing gap here is the relative entropy of the discarded middle addresses.
- [Ramified period connection](https://github.com/eliottcassidy2000/math/blob/1753984048929b0b72566b918f530e4229432d0d/01-canon/theorems/THM-4063-finite-graph-period-connection-and-ramification-no-go.md): a comparison on marked pieces does not algebraize itself. Here the exact tensor law alone gives no signed composition law.

This addresses the shared determinant-height discussion by isolating a separate released observer with exact tensor and provably different gluing. It does not turn a Haar benchmark into a fixed S-unit estimate. A concrete next probe is to trace which subgradients are used by the source proof of star and whether the signed cancellation toll is recorded anywhere outside w082968.
