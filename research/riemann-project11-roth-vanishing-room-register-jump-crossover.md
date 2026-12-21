# Project 11 Roth: the vanishing-room jump crossover

Continue the [positive-room clipping law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/606608f5400ef8d3f7772fa52a84ca4dbeb898ee/research/riemann-project11-roth-near-jump-clipped-optimal-step.md) with the [exact growing-degree notation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ae8107cecd065f9585004a447ecee9303d436283/research/heraclitus-project11-roth-growing-degree-height-and-step-crossover.md). The scaled room now tends to zero. A second, exponentially narrow boundary decides whether to buy the register jump or use a very large step to avoid it.

Let K be the next integer register threshold above N, and assume 0<K−1−N=o(N/U). Let y_- be the smallest exact admissible m/T for which the least dimension stays at or below K−1. Continue the smooth parts F,S from the interval before and after K to N, indicated by superscripts −,+, and set
```
D = (F+(N)-F−(N)+S+(N)-S−(N)) / (4N Gamma(N)).
lambda_T = log₂(y_-/U)-D.
c = log₂(6 alpha ln 2) + 1/ln 2.
```
Suppose lambda_T tends to a finite lambda≠c, and the next threshold after K is separated from K by a fixed relative distance. Then:
- If lambda<c, the minimizing step stays below K and has m/(T y_-)->1.
- If lambda>c, the minimizing step crosses K and has m/(T U)->6 alpha ln 2.

At lambda=c the approximation does not decide the winner. If no integer dimension below K is reachable at all, the below-jump branch is absent. The estimates are conditional on the stated sequences, not a distribution theorem for how often these phases occur.

## Proof

Normalize the log height by subtracting the same old-register baseline and dividing by 4N Gamma(N) as in the clipping note; call the result Q. The dyadic or radius jump gives D tending to infinity and D=O(L^(3/2)), since the normalized S terms are bounded near N. In particular D=o(U). The near-balance assumption implies log₂ y_-=D+log₂ U+O(1)=O(L^(3/2)+L), which is o(N).

For y>=y_- on the below-jump branch, n lies between N and K−1. On a bounded multiplicative interval above y_-, the difference of the smooth cubic normalized terms across that entire dimension range is O(U(K−1−N)/N)=o(1). The log selector correction from its exact power 4n−2 is also o(1) there because log y_-=o(N). Thus
```
Q = log₂ y + o(1)
```
uniformly on bounded multiples of y_-. The branch optimum is attained asymptotically at its first allowed step and costs log₂ y_-+o(1). To exclude unbounded multiples, compare to the first allowed step using the lower bound from freezing the dimension at N: the log y coefficient is at least 1−O(1/N), so any competitive y must first have log y=O(log y_-+1); the power error is then o(1), and log₂(y/y_-) is bounded. The uniform formula then forces the ratio to one.

On the crossing branch, y is below y_-. The usual test y∼U automatically crosses K, because its displacement is of order N/U whereas K−N=o(N/U). Such a test stays before the following threshold. Freeze the registers at their values just after K to get a lower bound, valid even if subsequent thresholds are crossed. Subtract D from Q. The monotone cubic slope and logarithmic selector localize competitors as on a stable phase; Q−D<=log₂ U+O(1) gives U(n/N−1)=O(log U) and log y=O(log U). The post-jump coefficients differ from the pre-jump ones by o(U), with the error estimates for the scaled slope unchanged (the radius-register relative difference is O(1/sqrt L)). Consequently, for v=y/U the variable cost is
```
Q-D-log₂ U >= log₂ v + 6 alpha/v + o(1),
```
with equality in the post-K interval. The standard coercive minimum has v=6 alpha ln 2 and value c. Separating the next threshold ensures equality for the test steps, so the branch minimum is D+log₂ U+c+o(1).

The old branch costs D+log₂ U+lambda_T+o(1). Comparing the two expansions proves the strict crossover. By the exact dimension frontier, y_-∼2 alpha N/(K−1−N) (invert g at the real dimension K−1; integer rounding of m is negligible). Thus the near-balance window is exponentially smaller in D than the positive-room scale N/U. This is an unrounded source-height optimization, not an identification of an unpublished geometric shtuka object.
