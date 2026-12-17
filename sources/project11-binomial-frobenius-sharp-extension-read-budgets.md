# Sharp extension-degree read budgets for binomial Frobenius profiles

Fix p and a wing degree t prime to p. The [first-extension theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e5fb55af36f2ac08919f859589e233e202ac9b8/sources/project11-binomial-frobenius-first-extension-sufficient.md) identifies the entire cycle structure of x↦px+b mod t from the shortest cycle length L. Here the observer does not receive L. It chooses extension degrees d and receives a root count (with the known central contribution removed). We price both the number of allowed reads and the largest extension degree. This is a binomial model, not the terminal Witt witness.

## What a query returns

If there is a fixed point of the d-th iterate, its fixed set is an affine coset of the kernel of multiplication by p^d−1 on Z/t. Thus the response is 0 unless L divides d, and otherwise exactly gcd(t,p^d−1). The equivalence follows from the first-extension theorem: all lengths are multiples of L and a cycle of length L occurs. Exact counts therefore give no more information about b than the divisibility bit.

For each prime q|gcd(t,p−1), list the q-exponents of attainable L in ascending order e_(q,0) < … < e_(q,r_q), with e_(q,0)=0 and r_q=v_q(gcd(t,p−1)). The attainable L are the full Cartesian product of these chains, by CRT on b. For odd q and for q=2 with p≡1 mod4, the nonzero exponents are v_q(t)−r_q+1,…,v_q(t). For p≡3 mod4 and q=2, the single nonzero exponent is max(1,v₂(t)−v₂(p+1)+1). Let M denote the largest attainable L.

## Exact fixed read budget, including faults

For e arbitrary wrong reports and f known erasures, the minimum number of fixed reads is
`
(2e+f+1) Σ_(q|gcd(t,p−1)) r_q .
`
Indeed, for each coordinate q, run through its adjacent pairs with all the other coordinates held at maximum. A query that separates such a pair must meet every other maximum, and its q-valuation must be within the one interval separating the pair. The sets of eligible queries for all these selected edges are disjoint: a query not reaching maximum in coordinate q cannot serve any other axis, and a threshold cuts at most one edge in its own chain. The distance between each adjacent pair must be at least 2e+f+1, even if the reports are full counts.

For attainment, for each q and each nonmaximal exponent E in its chain ask at d=(M/q^v_q(M))q^E. This tests just the corresponding threshold. Two distinct vectors differ on at least one threshold; duplicate each threshold 2e+f+1 times for the stated distance. If a physical degree may only be read once, multiply each duplicate degree by a different power of a spare prime outside t. This preserves its divisibility answer even though its predictable positive count might change: first normalize it to yes/no. The repeated-degree and distinct-degree designs have the same read count but not the same largest degree.

Independently, in the zero-fault case the smallest attainable largest degree, even for an adaptive observer, is
`
max_q (M / q^(e_(q,r_q)−e_(q,r_q−1))).
`
To distinguish the largest profile from its immediate predecessor on the q-axis the observer must eventually issue a separating query on their shared transcript. That query is at least the displayed term. The fixed threshold bank attains the maximum of these necessary bounds. In the trivial one-profile case no queries are needed.

## A 27-state adaptive gap

Take t=900 and p=1801 (trial division through 41 suffices). The attainable shortest lengths have all triples of exponents 0,1,2 at 2,3,5. A fixed optimal bank is {225,450,100,300,36,180}; the largest degree 450 is sharp, and one arbitrary wrong report raises the fixed budget to 18.

Feedback still needs six noiseless queries, although ceil(log₂27)=5. A query cuts out an anchored box in the 3×3×3 product. To leave at most sixteen cases on either branch of a proposed five-query tree, its first box must have between eleven and sixteen cases. The only possible size is twelve, of shape (2,2,3) up to coordinate order. In the fifteen-state complement a second query must split 7/8. Its intersection has size c(ab−min(a,2)min(b,2)), with a,b,c∈{0,1,2,3}. The expression in parentheses takes only 0,1,2,5, so neither 7 nor 8 occurs. Six queries are sufficient by the fixed bank. This is a constraint from the permissible query geometry, not an entropy bound.

## Three archive connections

- [Pascal collar fresh-read budgets](https://github.com/eliottcassidy2000/math/blob/0ef1d64389d8e140bdbb210f69c6622bb6a3571e/research/gilbreath-two-hot-sites-fresh-pascal-collar-query-budgets.md): an arbitrary linear read can realize larger-distance codes. Extension reads cannot mix the critical adjacent separations; the linear fault multiplier is forced.
- [Aliquot pairwise joins do not glue](https://github.com/eliottcassidy2000/math/blob/0ef1d64389d8e140bdbb210f69c6622bb6a3571e/research/aliquot-prime-core-pairwise-joins-do-not-glue.md): the target mark must survive independently good divisibility tests. In our model all coordinates really are on one common positive extension degree, which is why a single axis boundary forces a global degree.
- [Prime-run CRT guard cutoff](https://github.com/eliottcassidy2000/math/blob/152db7ad5505fb6cc57b895b40e6520c0db740be/research/gilbreath-stride-eight-sharp-largest-crt-guard-prime.md): counting queries and minimizing their largest arithmetic label are distinct objectives. The binomial model gives exact optima for both.

Scope: this does not recover labeled roots, transfer to arbitrary non-binomial Frobenius, or construct the terminal auxiliary witness.
