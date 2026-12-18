# Rational six-node families for the quartet-height Euler law

The [quartet-height identity](./littlewood-witt-euler-quartet-height-law.md) bounds the normalized split Euler product U in terms of L=log H_4. At six nodes a unit of weighted depth of type 2|4 costs L=6 and log loss 1/5, while type 3|3 costs L=9 and log loss 3/5. The local upper endpoint for U is **globally sharp**: no uniform exponent better than H_4^(-1/30+o(1)) is possible. A second rational family realizes the faster exponent 7/165; the lower endpoint 1/15 remains open globally.

## Sharp upper endpoint: five fixed names, one moving name

Take the ordered bank (infinity,0,1,2,3,t), along positive integers t=4 mod 72. The three names infinity,0,1 fix the projective frame, so increasing t gives distinct labelled projective classes. At every prime p>3 the fixed names are pairwise distinct modulo p. The only possible nontrivial edge is the one pairing the moving name with one fixed finite name a; its length is v_p(t−a), and no two such edges occur at the same p. At p=2,3 all pair valuations are uniformly bounded on the stated progression, so all charged depths there contribute O(1). The fundamental theorem of arithmetic gives total weighted 2|4 depth
```
D_2 = log|t(t−1)(t−2)(t−3)| + O(1) = 4 log t + O(1),
D_3 = O(1).
```
It follows that L=24 log t+O(1) and log U=−(4/5)log t+O(log t/log log t). Thus log U/log H_4 tends to −1/30 over Q, not just in a fixed local model.

## A genuinely mixed global exponent

Take instead (infinity,0,1,2,t,2t), along positive integers t=3 mod 8. For every odd prime dividing t, the only nontrivial clade is {0,t,2t}, with length v_p(t). At odd primes not dividing t the three names 0,t,2t are pairwise distinct and the remaining names infinity,1,2 are also pairwise distinct. Thus there can only be disjoint 2|4 collisions; their weighted depth is the sum of valuations of t−1, t−2, 2t−1 and 2t−2. All 2-adic pair valuations are uniformly bounded on the progression. Hence
```
D_2 = 4 log t+O(1),    D_3 = log t+O(1),
L = 33 log t+O(1),    log U = −(7/5)log t+O(log t/log log t).
```
The limit ratio is −7/165. The rational realization uses the same bank at all primes; no independent choice of local collision charts is used to fabricate the exponent. In this six-node split model the global limiting supremum for the loss ratio −log U/log H_4 is therefore at least 7/165 and at most 1/15. This is neither a shtuka existence argument nor an abc-type radical bound.
