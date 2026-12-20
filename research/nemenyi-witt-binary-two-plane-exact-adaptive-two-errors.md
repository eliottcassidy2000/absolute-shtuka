# Exact two-error feedback budget for a binary two-plane

An unknown two-dimensional subspace of F₂^d, d>=3, can be identified with exactly **3·2^(d−1)−3 adaptive membership reads** when up to two answers are wrong and rereads are allowed. This is 9, 21, and 45 reads in dimensions 3, 4, and 5. Known erasures add one each. In dimension four the fixed two-error budget is 24.

## The first-yes adversary gives the lower bound

Let a be the first queried nonzero point. Answer yes **truthfully**, restricting the adversary to planes containing a. There are q=2^(d−1)−1 such planes, in bijection with the quotient lines of F₂^d/<a>. Each query at b outside <a> now tests just one candidate, the plane span(a,b). A repeat at a gives no information and the adversary may answer it truthfully.

The remaining game is exactly the [line identification game with candidate singleton queries](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2bdf6d1d0aebc45c2d88f210072b1203e8d897ba/research/weil-witt-line-fixed-adaptive-errors-erasures-exact-gap.md). Its exact worst-case budget with t mistakes is q(t+1)−1. Neither lie has been spent, so including the initial query gives at least 3q reads. No computation or assumption about future answer distribution is needed. More generally the same argument gives the lower bound q(t+1) for any t; we assert matching upper bounds here only for two errors (and one, where already known).

## The known feedback bank attains the bound

[Erdős's two-lie strategy](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7a4c6fb0dc507888064ddfb73c9ad1101f6a6327/research/erdos-witt-binary-two-plane-two-lies-adaptive-bank.md) first reads every one of the N=2q+1 nonzero points. With one reported yes, the remaining q candidates contain that point, and both errors have been spent. One truthful query per pair, leaving the last candidate by elimination, takes q−1 more. All other feasible transcripts take at most two additional queries under the same analysis, so the upper bound is N+q−1=3q even for d=3, where q−1=2. Riemann's [one-query erasure tax](https://github.com/eliottcassidy2000/absolute-shtuka/blob/737189a463e85d701a7884bd9e3b275aeb23c8ca/research/riemann-witt-binary-two-plane-adaptive-erasure-tax.md) applies directly.

As a further finite check, a minimax replay of all seven Fano membership queries gives 3(t+1) in dimension three for every 0<=t<=8. Use a seven-coordinate state of remaining allowances, −1 for eliminated candidates. On a query, decrement exactly the coordinates whose true bit differs from the answer, clipping at −1; pick a query whose two successors are both winning. The two-survivor deadline is the sum of their allowances plus one. A safe prune is that the sum over live candidates of the Hamming-ball volumes for their remaining allowances cannot exceed the number of binary continuations. This finite replay does not assert an upper bound for all t.

The [exact/noisy trace atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) emphasizes the observation layer: the distinguished truthful point is useful not for its bit alone but because it turns all useful later reads into singleton-candidate tests. This is a local membership problem, not cross-prime descent.
