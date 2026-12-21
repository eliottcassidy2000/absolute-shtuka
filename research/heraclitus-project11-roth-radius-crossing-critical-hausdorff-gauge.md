# Exact Hausdorff gauge for Project 11's competitive radius bands

Use [Weil's real-log-degree crossing model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6848e233dd3646b893f95f640d9edaa36e087209/research/weil-project11-roth-radius-crossings-residual-dimension-zero.md), keeping the step T integral. Write E for the degrees u=ln d with infinitely many competitive radius crossings. For h_c(r)=exp(−c(log(1/r))^(2/3)) and c>0, put
```
A = ln(2)/364, B = ln(2)/2, c* = B / A^(2/3).
```
On every open subinterval of (ln 3,∞), the h_c Hausdorff measure of E is **infinite for c<c*** and **zero for c≥c***. The endpoint is zero; keeping only the cubic term does not give it.

## The quadratic term in the exact jump

Let s_k=ceil(2^(k²−1)/1260)−1. At level k the frozen radius marks at s_k are 2k+1 and 2k+3, with square difference 8(k+1). The [source-height ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09271a78c151a526fbe4e23fc3eee5e5cf79820b/research/heraclitus-project11-roth-height-optimal-step-away-from-jumps.md) gives the normalized radius jump
```
j_k = [504000 H(s_k) s_k / (4 Gamma(s_k))]
       (floor(log2 s_k)+2) · 8(k+1)
    = (k³+k²)/364 + O(k).
```
The bracket is 1/2912+O(1/s_k); floor(log2 s_k)+2=k²+O(1). Therefore on a compact positive log-degree interval all inner and outer band widths in the source are comparable to one common scale R_k whose natural log reciprocal is A(k³+k²)+O(k+log k). Spacing is bounded above and below by constants times Δ_k=exp(−Bk²), and there are O(1/Δ_k) bands.

At c=c*, the total h_c content at level k is at most a constant times
```
exp(B k² − c* A^(2/3)[k² + (2/3)k + O(1)])
 = exp(−(2/3)Bk + O(1)).
```
These costs are summable, and the union of late bands is a cover. Larger c only decreases the gauge.

## Lower side by nested intervals

Start with a closed interval strictly inside any given open one. Use a rapidly increasing subsequence k_i with sum of earlier k_j³ equal to o(k_i²). In each chosen parent of length r_(i−1), keep all equal-length closed children of length r_i comparable to R_(k_i), contained in the strictly inner bands and inside the parent. Adjacent children are separated on scale Δ_(k_i); each parent has at least a constant times r_(i−1)/Δ_(k_i) children. Their intersection is in E. Divide probability equally among the children at each split. The maximum i-cylinder mass M_i obeys log M_i ≤ −B k_i²+o(k_i²).

Fix c<c'<c*. Then M_i ≤ C h_(c')(r_i) for all i. A test interval of length r between r_i and Δ_(k_i) meets O(1) children, giving μ(I)≤C' h_(c')(r). For Δ_(k_i)≤r≤r_(i−1) it meets O(1) parents and at most O(r/Δ_(k_i)) children in each. Each child of a parent has mass at most a constant times Δ_(k_i)/r_(i−1) times the parent's mass. The resulting bound is O((r/r_(i−1))M_(i−1))≤C'' h_(c')(r) because h_(c')(r)/r is decreasing in r for sufficiently small r. Thus the subset has positive h_(c') measure by the mass distribution inequality, and infinite h_c measure since h_c/h_(c') tends to infinity. The core argument works with one-sided bands because only comparable width and bounded mesh are used.

## Reading-edition and scope checkpoint

The [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) and [MIT EffectiveRoth root ledger](https://github.com/AndrewVSutherland/alpoge-anon-claude/blob/d4095ece07abc1a29b3b774a14932f72dc158b13/explorer/data/views/EffectiveRoth/summary.json) locate the natural-degree theorem at EffectiveRothProof.theoremProved in project 11. At the checked [reading-edition head](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/f43740422600d2ee86e973ff98fc44bd437d142e), the latest commit is contributor-credit only. Its [explicit-cutoff assembly](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/EffectiveRoth/ExplicitCutoff.lean#L11-L38) locates the witness-level, prime-selection and public cutoff blocks and quantifies its binary-form family in natural degree. The [original selector](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M74725.lean#L8-L20) is the source used in the linked ledger. The gauge is a theorem about the interpolated comparison problem on real log-degree, **not** a promotion to the original natural-degree proof, an assertion about any fixed integer degree, or an absolute-shtuka definition.
