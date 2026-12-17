# The unmarked sample experiments have a distinct exact TV crossover

The [marked missing-piece coupling](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1cb48ea480390fc683ca01e512f5ae17397130ef/sources/hardy-project03-shallow-spine-missing-piece-sampling-crossover.md) gives an upper bound from exposure of an omitted piece. Here we compute the actual limiting total variation for **unmarked exchangeable partitions of the follow-up labels**. Compare m iid labels from the PD(0,2) masses P to m iid labels from Q_c, obtained by first sampling N as in the shallow-spine construction and then deleting all unobserved P-pieces and renormalizing the rest. Forget the first bank, retain only the equal-piece partition of the follow-up labels.

For m/c→a∈(0,∞), put r=a/(1+a), and let Z_j, j≥1, be independent Poisson(2/j) variables. Then the total variation tends to
```
(1/2) E | (1−r)^(-2) Π_(j≥1) (1−r^j)^(Z_j) − 1 | .
```
This is strictly positive and strictly less than the marked coupling failure probability 1−(1+a)^(-2). In particular the two different experiments are distinguishable in the linear regime, but unmarking loses a strictly positive amount of the coupled omission signal.

## Likelihood ratio at fixed first-bank size

For fixed N=n, use exchangeability to generate the follow-up Ewens partition π first and then the old n labels. Let A be the event that every block appearing in π is hit by at least one old label. Then the density of the Q follow-up partition relative to the P partition is
```
L_(n,m)(π) = Pr(A|π) / p_(n,m),
p_(n,m) = Pr(A) = n(n+1)/[(n+m)(n+m+1)] .
```
To justify the identification, return to the chronology with old labels first. The probability of A given the old posterior masses is (1−R)^m, where R is their total unseen mass. Under the gamma-process posterior R is independent of the normalized observed masses Q, conditionally on n, so conditioning on A does not tilt the law of Q. Given A and the old masses, the follow-up is iid from Q. Thus conditioning the Ewens follow-up on A gives exactly the Q experiment. Equivalently the scalar normalizer follows from R∼Beta(2,n).

Conditional on π, the mass of the union of any named set of its blocks with total size w is Beta(w,2+m−w), so the probability that all those blocks are missed by the old labels is
```
(2+m−w)_n / (2+m)_n
  = Π_(i=0)^(w−1) (m+1−i)/(m+n+1−i).
```
For fixed w this tends to r^w as n/c→1 and m/c→a. Thus the old-missed indicators of any finite list of blocks with bounded sizes converge jointly to independent Bernoulli variables with miss probabilities r^(size), via inclusion–exclusion. This yields the product of factors (1−r^j) for the small blocks.

## Taking all sizes and randomizing n

Under Ewens(2), the counts of blocks of sizes 1 through J converge for each fixed J to independent Poisson(2/j); this is the [Ewens small-cycle theorem](https://arxiv.org/abs/1308.3279). Also E Z_j^(m)= (2/j)(m−j+1)/(m+1)≤2/j, directly by marking a j-cycle in the Ewens enumeration. The probability, averaged over π, that an old-missed block of size >J occurs is therefore bounded by Σ_(j>J)(2/j)r_*^j, uniformly when n/c stays in a small compact neighborhood of one: each factor in the previous product is at most some r_*<1. This removes the block-size cutoff in L¹. For fixed J, truncate the total number of small blocks first if needed; their expected count is bounded, and on bounded counts inclusion–exclusion is uniform in n/c→1. Thus the conditional numerator tends in distribution to U=Π(1−r^j)^Z_j. The product is strictly positive almost surely because Σ Z_j r^j is finite almost surely.

For random N, the likelihood ratio is E_N L_(N,m)(π). On the high-probability event |N/c−1|≤o(1) the uniform finite-block approximation just proved applies and all denominators are bounded away from zero. Off that event the likelihood has integrated mass exactly the probability of the event, since E_π L_(n,m)=1 for each n. Consequently the distributional approximation combined with boundedness on the good event gives convergence of the expectation of the absolute deviation from one, which is twice TV. The normalizer tends to (1−r)^2; this also equals E U by the Poisson probability generating formula.

Finally L=U/(1−r)^2 is nonconstant (its log has positive variance from the Poisson size-one coordinate) and strictly positive. It is bounded above by (1−r)^(-2), and U<1 almost surely since the total Poisson intensity Σ2/j diverges. Hence E min(1,L) is strictly greater than (1−r)^2, giving the strict upper comparison with the marked coupling failure probability.

This is the law of finite **unmarked equality partitions**, not the TV of ranked mass sequences (which have different support), ancestry-labeled samples, or physical Lean data.

## The two ends of the unmarked crossover

At a↓0 the TV is 4e^(−2)a+O(a²), whereas the marked omission probability is 2a+O(a²). In fact the product over j≥2 differs from one in expected absolute value by at most Σ_(j≥2)(2/j)r^j=O(r²). Also (1−r)^Z_1=1−r Z_1+O_L¹(r²) by the Poisson second factorial moment. Multiplying by (1−r)^(-2) gives L=1+r(2−Z_1)+O_L¹(r²). For Z_1∼Poisson(2), half the expected absolute deviation is E(2−Z_1)_+=4e^(−2). Finally r=a+O(a²).

At a→∞ the unmarked TV tends to one. Put ε=−log r and H=log(1/ε). For j≤1/ε the expansion log(1−e^(−εj))=log(εj)+O(ε j) holds uniformly. For higher j its absolute value decays exponentially. The mean of log L is therefore −H²+O(H), using Σ_(j≤e^H)log j/j=H²/2+O(1). Its variance, given by the independent Poisson variables, is O(H³): sum 2 log²(εj)/j on the first range and an exponentially summable tail on the second. Hence log L/H²→−1 in probability, so E min(1,L)→0. The regimes are limits of the crossover function, after first taking the linear m/c limit.
