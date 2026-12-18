# Adelic correction law for a moving rational mark

The [integer moving-mark distribution](https://github.com/eliottcassidy2000/math/blob/a5e25202afc0eba3fe193bde574772a81d2b5f5b/research/frobenius-witt-moving-point-adelic-correction-distribution.md) extends to an actual rational height box. The local variable is uniform on the primitive projective line, not Haar on one affine coordinate. In particular the collision probability at a good prime is (g−1)/(p+1).

Fix g−1 distinct rational anchors with primitive pairs (a_i,b_i). Let (a,b) range uniformly over |a|<=H, 1<=b<=H, gcd(a,b)=1, excluding anchors. Put B(a,b)=prod_i |a b_i−b a_i| and W(a,b)=B(a,b)^δ U(a:b), where δ is the single-pair charge and U is the split residual product. Then W converges in distribution to the product of independent local W_p, and every fixed real moment converges to the corresponding product of local moments. Here the p-local random variable is a Haar pair conditioned to be primitive in Z_p², considered up to multiplication by a unit.

At a good prime let M=g−1. The weight is one off the M distinguished residue points. On one of their branches at exact positive depth c the [single-pair formula](https://github.com/eliottcassidy2000/math/blob/9e123e705a03aadeff5b9c7c351bf21ec5681bb2/research/frobenius-witt-moving-point-sharp-adelic-ray.md) is A_p+B_p p^(-c), with the same coefficients at each branch. The exact probability of depth c at any anchor is (1−1/p) p^(-(c−1))/(p+1): projective reduction is uniform on p+1 points, and subsequent digits within a branch are uniform. The mean local multiplier is therefore
```
1 + M/(p+1) (A_p−1 + B_p/(p+1)).
```
The uniform 1+O_g(1/p) correction on colliding branches makes all real moment products converge absolutely. At the finitely many bad primes the fixed-anchor tree and single freely deep pair bound W_p above and away from zero; away from the anchors themselves the threshold formula makes it locally constant.

## The two-dimensional divisor tail

Finite-prime convergence follows by Möbius inversion of the condition gcd(a,b)=1: on any fixed finite bank the limit is uniform over locally primitive residue pairs. One can truncate the Möbius sum since pairs with a common divisor >K have relative count O(1/K)+o(1), using the box count for pairs divisible by each divisor, treating a=0 separately.

For the growing-prime tail, expand the error for a fixed real power into squarefree D dividing B(a,b), with a prime factor above the truncation. Each term is bounded by C^omega(D)/D. Use only good primes. For an upper bound drop global coprimality in counting each D after assigning to each prime a named collision branch. There are at most M^omega(D) assignments. Split D=D_0 D_1 according to whether the required anchor is infinity mod p. For p dividing D_0, the condition is b=0 mod p. For the other primes it is a specified linear congruence a=r b mod p. Consequently each assignment has at most
```
(H/D_0+1)(2H/D_1+1) = O(H²/D+H+1)
```
pairs in the entire box. This bound permits the infinity branch to vary with p. The rational sampling set has order H² points. Also each nonzero bracket is O(H), so D<=O(H^M). The expected absolute tail is bounded by a constant times the convergent sum of K^omega(D)/D² over D with a prime above the cutoff, plus O(H^-1) times the sum of K^omega(D)/D up to O(H^M). The latter is O(H^-1(1+log H)^r) for any integer r>=K, by comparison on squarefree numbers with the ordered r-divisor function. It tends to zero. This proves moment convergence without treating the moving prime divisors as independent.

For weak convergence apply the same first-order tail estimate to log W, or bound it directly by the expected sum of O(1/p) over colliding primes. The limit random product converges almost surely to a positive value by the summable expected absolute log. The projective reduction law appears because the moving point ranges through rational frames of bounded height, rather than sampling a fixed affine lattice.

This concerns a single moving mark in the split model. It is not a claim about several independent moving points, an abc bound, or an absolute shtuka.
