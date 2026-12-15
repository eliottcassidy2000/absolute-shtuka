# Total carry debt of one section across all marked Witt strides

**Finite same-prime result.** Start from the [unit/double incompatibility](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3c1c523b29273b7ebb38d8dbdf9bb4f97553a5fc/notes/marked-witt-unit-return-two-stride-incompatibility.md). On Z/pQ→Z/Q with Q=p^n, demand one section s and use the fixed lift +k of each stride 1≤k<Q. Set g_k(x)=(s(x+k)−s(x)−k)/Q in F_p and B_k=|supp g_k|. This is about the named additive comparisons, not the probability of a carry under independent random addition.

## Global optimum and its equality cases

For x≠y use k=y−x in {1,…,Q−1}. The paired reports satisfy
```
g_k(x)+g_(Q−k)(y)=−1.
```
Thus D=∑_k B_k is at least binom(Q,2). The excess E counts **exactly** the unordered pairs whose *two* directed reports both break. The standard section has one unit defect and B_k=k, hence attains the bound. The same lower bound pair by pair applies with any symmetric nonnegative stride weights w_k=w_(Q−k); with every weight positive the equality cases are unchanged.

For odd p, the unweighted minimizers are exactly the sections with one unit defect, apart from the harmless choice of initial upper digit. Write H_j=(s(j)−s(0)−j)/Q in F_p for 0≤j<Q. For i<j the forward report is H_j−H_i, so equality forces H_j−H_i∈{0,−1} for every i<j. From H_0=0, the label is 0 until at most one drop to −1, after which it cannot return to 0 since +1 is neither 0 nor −1. The final cyclic unit step accounts for the drop when H is constant. Conversely any one-drop section attains every pairwise bound. At p=2, every section is optimal since the two paired defects sum to 1 in F_2.

## Optimizing one shortcut can cost quadratically across all returns

When k is a unit, require B_k=1. After translating the base address and subtracting a constant from the section, its values in stride order are s(kj mod Q)=kj mod pQ for 0≤j<Q: there is only one broken step, and we start just after it. For an ordered stride-index separation δ∈{1,…,Q−1}, exactly Q−δ starts do not wrap in stride-index order. The reported defect is floor(kδ/Q) there, and floor(kδ/Q)−k at the other δ starts. Therefore every section with B_k=1 has the same total:
```
D_k = ∑_(δ=1)^(Q−1) [(Q−δ)·1{floor(kδ/Q)≠0 mod p}
                      + δ·1{floor(kδ/Q)≠k mod p}].
```
For odd p and k=2, the floor is 0 for the first (Q−1)/2 values and 1 for the rest. Thus the price of optimizing the double return is exactly (Q²−1)/8 **additional** breaks across all marked comparisons, beyond binom(Q,2). Separate optimal tests for a shortcut and for finer returns cannot be added as if their section were shared.

## Archive and proof boundary

The original [Witt translation composition P.M44118](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M44118.lean#L253-L258) works on the same carrier. This model asks whether a section used to compare two depths still carries the complementary return. It does not identify an actual map between arithmetic primes.

The [Sierpiński staircase norm trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/484217e34b23e25a3a24b841a64e1022e8cd6c29/sources/project11-weighted-filtration-sierpinski-staircase-and-degrees.md) separates a sharp one-coordinate degree certificate from the later norm bound. Analogously the sharp one-stride certificate B_k=1 is not a statement about simultaneous carry cost, but here complementary read pairs price the global cost exactly. The [relative-order cover problem](https://github.com/eliottcassidy2000/each-problem/blob/main/sierpinski-78557/relative-order-cover-packing.md) asks a distinct question about covering an exponent line with several registered periods. A specific next test is to give its favored strides nonuniform weights and look for a genuinely joint certificate when complementary closures are missing.
