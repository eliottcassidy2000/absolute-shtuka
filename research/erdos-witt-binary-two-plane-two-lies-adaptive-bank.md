# Feedback saves reads for binary two-plane recovery with two wrong answers

Let P be an unknown two-dimensional subspace of F₂^d, d≥4. A physical query asks whether one named nonzero vector belongs to P, with rereads allowed. Set N=2^d−1. With up to two adversarial wrong answers, there is a deterministic adaptive bank of size
```
N + (N−3)/2 = 3·2^(d−1)−3.
```
Thus in dimension four, at most **21 adaptive reads** suffice versus the exact **24 fixed reads** in [the repeated fixed-bank theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7b98f6b1f42f69b131ea27c14ad929e7a10f6348/research/nemenyi-witt-two-plane-fixed-many-error-sidon-budget.md). The fixed/adaptive equality found for one wrong answer does not persist to two. I do not claim that 21 is optimal adaptively.

## The bank

Ask each of the N nonzero vectors once and let Y be the set that reported yes. The true nonzero support is the triple {a,b,a+b}. Since there are at most two wrong reports, |Y| lies in {1,2,3,4,5}.

* **One yes, Y={a}.** Every consistent plane contains a, and its other two points each reported no. Those two wrong answers exhaust the error budget. Outside {0,a} the points partition into (N−1)/2 pairs {b,b+a}, each giving one possible plane. Query one point from all but one pair in turn, stopping on yes and choosing the last untested pair if all answer no. All these queries are truthful and add at most (N−3)/2.
* **Two yeses.** The two must both lie in the plane, so their sum determines it.
* **Three yeses.** A candidate shares at least two. If Y is a plane triple then it is the only consistent plane, since distinct planes intersect at at most one nonzero point. Otherwise each of its three pairs gives one candidate, with precisely two earlier errors. Two truthful point queries distinguish any three remaining planes: choose a point on which the first two differ, and after the answer at most two remain.
* **Four yeses.** The plane triple must lie inside Y. The union of two distinct triples has at least five points, so there is only one.
* **Five yeses.** Each candidate triple is contained in Y and has used both errors. If there are two distinct triples, their union is Y and their span is a three-dimensional space. In that 7-point space each of the two missing points rules out three triples, with one counted twice. Consequently exactly two triples are contained in Y, and a single truthful query distinguishes them.

The one-yes case dominates the extra budget for d≥4. The count uses the two answers that have already been spent, not any distribution or independence assumption about the noisy reader.

## Comparison and a lower bound

In general the fixed two-error result is 2N−S, where S is the maximum size of a set of nonzero vectors with all unordered pair sums distinct. Necessarily S(S−1)/2≤N. Since N≥15, S<(N+3)/2, so the new adaptive upper bound is strictly smaller than the fixed optimum in every d≥4. In particular the ratio of the fixed optimum to this adaptive upper bound tends to 4/3 as d grows.

A simple lower bound on the adaptive optimum is N for d≥4. On the all-no branch, each query at a nonzero point charges one disagreement to every supporting triple, and each point is in M=(N−1)/2 triples. There are P=NM/3 triples. If at most one triple remains possible, at least P−1 triples must receive at least three charges, requiring qM≥3(P−1)=NM−3. As M>3, that forces q≥N (and if none remains, the branch has still taken at least N). Thus for d=4 the bracket is 15–21, below the fixed value 24 at its upper end.

This is a finite local height-kernel read model, not a statement about a marked complement, global reconstruction, or cross-prime lifts.
