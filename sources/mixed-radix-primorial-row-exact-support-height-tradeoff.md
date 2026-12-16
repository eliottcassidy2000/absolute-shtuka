# Exact cost of keeping or discarding the canonical monomial in a prime carry row

Use the actual one-reverse-carry divisor row from the [sharp-quarter coefficient study](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2be7cc9dadab58ac171bc7a7d8dc36b58dd3541b/sources/mixed-radix-mark-sharp-quarter-coefficient-height.md). For distinct primes p_i, it has normalized coefficients M and M/p_i with M=∏p_i. Every primitive integral lift needs all k noncanonical terms, by reducing modulo each p_i. We can price **exactly** the choice of adding the canonical term as a (k+1)st term.

For each i take b_i to be a least-absolute representative of the inverse of M/p_i modulo p_i. If a prime 2 is present, choose its tied sign to minimize |t| below. Put
```
B = Σ |b_i|,
Σ b_i M/p_i = 1+tM.
```
The exact minimum coefficient ℓ¹ norm with the full row available is **B+|t|**. With the canonical term forbidden (the sparsest possible support k), start at B and add the |t| smallest marginal costs in this list:
- one cost p_i−2 max(0, sign(t) b_i) for each i;
- arbitrarily many costs p_i for each i (subsequent moves in that coordinate).

An empty list of moves has cost zero. These formulas are for one marked row and do not identify a general size filter in Lean.

## Proof of the two prices

In any lift, reduction modulo p_i gives x_i=b_i+p_i n_i. If z is the coefficient on the canonical monomial, the entire equation is z+Σn_i=−t. Each function |b_i+p_i n| is minimized at n=0, with nondecreasing integer slopes on either side. A first unit move in the direction −sign(t) costs p_i−2 max(0,sign(t)b_i); subsequent ones each cost p_i. Odd primes have first cost at least one. The only possible zero-cost move is the tie at 2. The chosen sign of b_2 ensures that flipping to the other least representative cannot shorten the residual |t|. Any subsequent unit move costs at least one.

With z free, putting z=−t attains B+|t|. For the lower bound a zero-cost flip at 2 can be treated as resetting the base vector (it cannot improve |t|); all other moves and |z| together cost at least the absolute residual by the triangle inequality. With z forbidden, an optimum need not use any moves opposite to −sign(t). Any pair of opposite moves in different coordinates can be deleted without increasing the norm, and their sum is unchanged. Minimizing then picks the |t| least marginal costs. First costs never exceed the corresponding tail costs, so the greedy list is realizable in the required order. Ties can be resolved by taking the first cost of a coordinate before its tail.

## Sharp height rate at fixed forced support

Fix p_1,…,p_(k−1) with product Q>2 and let the last prime P grow. All p_i below are distinct. The largest achievable asymptotic ℓ¹ coefficient cost divided by P, **in either support model**, is
```
1/2 − 1/(2Q)  when Q is odd;
1/2 − 2/Q     when Q is even.
```
Along a fixed residue class of P modulo Q, put s=Σ_(i<k)b_i/p_i. Then
`b_P/P = t−s+1/(QP)`,
so |b_P|/P tends to the distance from s to the nearest integer. The other b_i and |t| are bounded in terms of Q, and in the sparse model one may pay at most p_1|t| extra by using only the first small-prime coordinate for the correction. Thus both rates agree.

As P varies over the reduced residue classes modulo Q, the fractional part of s ranges over **all reduced fractions j/Q**. Indeed the inverses defining the fixed b_i can be prescribed arbitrarily and independently as nonzero residues modulo p_i by CRT, and the numerator of s induces a nonzero value on each prime component of Q. Dirichlet gives infinitely many last primes in any chosen class, so the extremal distances are attained as limits. For odd Q the closest reduced numerators to Q/2 are (Q±1)/2. For even squarefree Q>2, Q/2 is odd but not coprime to Q, its neighbors are even, and Q/2±2 are units. This prices height against a preset forced support; it does not give a global arithmetic descent theorem.
