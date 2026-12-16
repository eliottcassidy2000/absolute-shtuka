# Exact arbitrary-location divisor-trace noise thresholds over Q

Let the cyclic order divide squarefree m with increasing prime divisors p₁,...,p_w. One read per divisor of m measures the trace of that power. For 1≤t≤w, the first rank admitting two rational factors at divisor-trace Hamming distance **at most 2^(w−t)** is
```
R_t = (p₁−1) p₂ ... p_t .
```
The witness has exactly that distance. Moreover, the minimum distance never takes an intermediate value: at ranks R_t ≤ R < R_(t+1) it is exactly 2^(w−t), and for R≥R_w it is one. Below R₁ there is only one factor. Thus for arbitrary e wrong reports and u marked erasures, the first ambiguity is at the first threshold with 2^(w−t)≤2e+u, taking one slot per named divisor. Compare the [permutation result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8ea6c4d7c43127ca8807b81c1d08d710ef721092/sources/ramanujan_artin_squarefree_arbitrary_trace_noise_exact.md): its jumps instead occur at p₁...p_t.

## Proof

Use a Boolean coordinate x_p=1_(p divides the read divisor). The trace of the rational cyclotomic block V_d is the multilinear polynomial ∏_(p|d)(p x_p−1). The signed difference F between factors of the same rank vanishes at the all-ones corner. The first rank admitting a given nonzero difference is half its weighted coefficient norm in the V_d basis, weights φ(d).

First, below R_t no V_d with more than t primes can occur. If t<w, the cheapest such block is V_(p₁...p_(t+1)), with dimension/R_t equal to (p_(t+1)−1)∏_(i=2)^t(1−1/p_i). Since p_i≥i+1, the product is at least 2/(t+1) and the ratio at least 2 (for t=1 the empty product is 1). If t=w, all degrees are already allowed. Thus below R_t the degree is at most t.

Choose a maximal-degree monomial on coordinates S. For each assignment outside S its coefficient is unchanged and nonzero, so each S-fibre has at least one nonzero value. Distance ≤2^(w−t) therefore forces degree exactly t and exactly one nonzero value in each S-fibre. Write C for the leading monomial coefficient on S. It is divisible by ∏_(p in S)p, because the coefficient of V_(∏S) is integral and larger degrees are absent.

Freeze the outside coordinates at one. On the resulting S-cube, the polynomial is supported at one point. It is of the form ±C times a product with a factor x_p if that point has bit 1 and (1−x_p) if it has bit 0. At least one bit is 0, since the all-ones trace is the trusted rank. Evaluating the frozen variables contracts the weighted coefficient norm: every V_d outside coordinate has value equal to its dimension there. In the remaining basis the norm of x_p is 1 and of (1−x_p) is 2(1−1/p), all ≥1. The restricted norm is therefore at least 2|C|(1−1/min S). The full rank is at least (min S−1)∏_(p in S except min S)p ≥ R_t.

For attainment take S to be the t smallest primes and set
```
F = (V₁(p₁−1)−V_(p₁)) × ∏_(i=2)^t (V₁+V_(p_i))
```
in tensor coordinates. The two signed parts have rank R_t. It has exactly one nonzero value per S-fibre, and their rank read agrees. The distance criterion follows by taking up to u differing reads as erasures and splitting the remaining differences among the two error balls.

## No intermediate distances: one singleton fibre suffices

Fix a rank R<R_j, j≥1. As above the polynomial degree is at most j. If degree at most j−1, its support is at least 2^(w−j+1) by the parallel-fibre argument. If its degree is j and the support is smaller than 2^(w−j+1), *some* fibre over a largest monomial on S has exactly one nonzero vertex. Freeze the outside coordinates to that assignment, not necessarily all ones. Freezing still contracts the weighted coefficient norm: the trace of any frozen cyclotomic factor has absolute value at most its dimension.

If the singleton S-vertex has a zero bit, exactly the earlier product-norm argument yields rank ≥ R_j. Otherwise the singleton is at all ones on S, so on the combined full read the difference of the two traces is ±C. Every normalized rational cyclotomic trace at a divisor lies in the interval [−1/(p₁−1),1]: it is a product of terms 1 and −1/(p−1). Both rank-R factors have trace in that same scaled interval, so their difference has magnitude at most R p₁/(p₁−1). Hence
```
R ≥ |C|(p₁−1)/p₁ ≥ (∏_(p in S)p)(p₁−1)/p₁ ≥ R_j.
```
The last inequality follows because the product of any j prime divisors is at least the product of the j smallest. Thus below R_j no trace difference has fewer than 2^(w−j+1) nonzero values. Apply this with j=t+1 to get the full staircase, and use the original product witness at each jump. The new argument uses a trace bound on the **actual** singleton fibre; it need not be the fibre containing the known rank read.

## Examples and scope

- m=30: distances at most 4, 2 and 1 first occur at ranks 1, 3 and 15 over Q, versus ranks 2, 6 and 30 for permutations.
- m=6 and distance 2: the pair is V₁+V₃ versus V₂+V₆, also the rational coatom threshold. Over Q the printed divisors are the whole rational trace menu. This result does not apply to individual complex conjugates, or to prescribed exact order of both factors without a padding argument.
- The equality proof identifies a single live vertex on each parallel fibre. It does not require such vertices to lie in a fixed coordinate slice; freezing the other prime axes avoids needing that classification.
