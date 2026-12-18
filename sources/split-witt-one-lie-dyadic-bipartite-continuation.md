# A one-lie continuation for dyadic bipartite pair residuals

The [noiseless bipartite continuation](https://github.com/eliottcassidy2000/math/blob/6c2890c9307a176ac0ecaf82a85c79e8d087198d/research/split-witt-two-lie-noiseless-pair-residual-continuation.md) has a noisy counterpart in a specific residual model. Let the candidate graph be a disjoint union of named complete bipartite blocks with shore sizes powers of two. All candidates permit up to one future wrong answer. The allowed probes are vertex parities: the output is the XOR of the two endpoints' probe bits.

If there are exactly 2^k candidate edges, the optimum length, even against adaptive queries, is k+r with r the least integer satisfying
```
k+r+1 <= 2^r.
```
When E is not a power of two the same construction uses k=ceil(log₂ E), and is optimal whenever the sphere count E(1+q)<=2^q first holds at q=k+r. The result does not cover branches mixing singleton and pair candidates with different remaining lie budgets.

## Pack the named rectangles before encoding

A block with shores of size 2^a and 2^b has 2^(a+b) edges. Give it a binary prefix of length k−a−b. These prefixes can be made prefix-free because their Kraft sum is E/2^k<=1. For a direct construction, place the dyadic intervals of length 2^(a+b) consecutively in the list of 2^k words, largest intervals first. Each start is divisible by its interval length, so every interval is a subcube with prescribed initial bits.

Index the first and second shores by a and b bits respectively. To the first shore assign a k-bit label consisting of the block prefix, its a-bit index, and b zeros. To the second assign a zero prefix, a zeros, and its b-bit index. The edge's XOR code concatenates the prefix and two indices. Different named edges get different codewords, filling the entire k-cube when E=2^k. Because the bipartite blocks are vertex-disjoint, the labelling has no compatibility constraints between shores of different blocks. Every linear parity of the edge message is a legal vertex probe: apply that same linear functional to each vertex label.

## Encode once, rather than rechecking components separately

Use a systematic binary single-error-correcting [k+r,k] code. Construct it directly: use the r unit parity-check columns for check coordinates and any k distinct nonzero non-unit r-bit columns for message coordinates, available by the displayed inequality. The q encoded bits are all legal parity queries on the candidate edge. They distinguish the edges and correct one error. Conversely, for every candidate in a depth-q adaptive binary tree, padding to length q gives exactly q+1 distinct report words with zero or one lie. Successful recovery makes these sets disjoint, hence E(q+1)<=2^q. For E=2^k this lower bound is equivalent to the displayed condition and proves optimality.

For example two disjoint 8-by-4 blocks give 64 named pairs. Six clean message bits plus four systematic parity checks suffice and are necessary for one lie. There is no need first to identify a block with its own separate error budget. This is a noisy pair-identification subproblem; in the two-lie determinant game a branch with unspent lies can contain other candidate types, which require additional handling.
