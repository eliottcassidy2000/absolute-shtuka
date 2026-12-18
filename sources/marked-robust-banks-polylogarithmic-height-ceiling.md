# Polylogarithmic height overhead for simultaneous marked minors

Let 1≤k<m≤n be fixed. A k-by-n integer bank is good if every retained m-subset of columns generates Z^k. Suppose the parameters are feasible over every finite prime field. Given a chart modulo M which is good at every prime dividing M, there is one good integral lift in that same chart of height
```
O_{k,m,n}( M (log M/log log M)^(1/(m-k)) ).
```
Use M≥3 here with harmless changes at small M. All choices refer to the same named columns. This extends the [two-coordinate repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f7e2568a596e8fde9a60ca651893af1f1f84dc2/sources/marked-primitive-pair-uniform-upper-height.md) to simultaneous minors. It improves the [resultant-pencil height](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2de2b05fd9c883c424f2e4394e867413a0cccdb2/sources/robust-integral-lattice-banks-effective-local-global-resultant-pencil.md), not its separate finite local criterion.

## Pre-sieve and count each retained bank

Choose a sufficiently large fixed P0 depending on k,m,n. Impose good local charts at primes p≤P0 not dividing M, by CRT, so the new step B is at most a fixed constant times M. Take least nonnegative representatives A0 and let each entry of A=A0+BU range independently over U∈{1,…,R}. Primes dividing B never veto. Entries are O(BR). Fix an m-subset J.

For p≤R not dividing B, the probability of any prescribed residue assignment on J is at most (2/p)^(km). Under the uniform distribution mod p, rank failure has probability at most 2p^(−(m−k+1)): union-bound over the (p^k−1)/(p−1) hyperplanes, each capturing all m columns with probability p^(−m). Consequently the total small-prime failure probability over all J is O_{k,m,n}(Σ_(p>P0) p^(−(m−k+1))). Choose P0 so this is below 1/4.

## Large-prime lemma, with the pivot retained

For any k-by-m such interval bank and primes p>R not dividing B, the chance that there is a rank failure is
```
O_{k,m}(1/R + log(2BR)/(R^(m−k) log R)).
```
Prove this by induction on k. A prime with rank at most k−2 also causes failure in the top k−1 rows; this has a stronger power of R by induction and the case is empty at k=1.

Otherwise the rank at the failing prime is exactly k−1. Some subset I of k−1 named columns is independent there; take a union bound over the finitely many I. For each I, choose one fixed column j outside it and expose I∪{j}. Its integer determinant D is zero with probability at most k/R, since the determinant is a nonzero total-degree-k polynomial in the independent affine offsets. If D is nonzero, |D|≤k!(B(R+1))^k and it has O_k(log(2BR)/log R) distinct prime divisors above R. Only these primes can be the witness. At each listed prime where I is independent, the remaining m−k columns must all lie in the hyperplane spanned by I. The equation of this hyperplane determines one entry of each of those columns modulo p after the other entries are fixed. Since B is invertible modulo p and R<p, each column succeeds with probability at most 1/R, independently. This gives the large-prime bound, including k=1 with the empty pivot and hyperplane {0}.

Take R=ceil(C(log M/log log M)^(1/(m−k))) for sufficiently large fixed C. After union over all J, the large-prime failure probability is less than 1/4 for sufficiently large M. This proves existence; an exhaustive finite search verifies predicted lifts by gcds of maximal minors. Small M can be absorbed by the finite gluing theorem.

## Scope

The [dyadic lower construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/821ca953c034dee8a0b6bd3c0024d87444476d4f/sources/marked-dyadic-lifts-unavoidable-height-overhead.md) gives a lower exponent 1/m on the log ratio along a sequence. The upper exponent is 1/(m−k); these are not asserted sharp. The key comparison data here is the named pivot: a determinant identifies a finite menu of potential bad primes, and each unused column then supplies a separate rank condition. A bare determinant or scalar lcm doesn't retain that information. This controls the height of arbitrary robust marked banks, not the height or functoriality of source-defined arithmetic sections.
