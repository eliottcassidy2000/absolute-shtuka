# Exact integral-index tail after a fixed Smith jet

The [residue rank law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/456a2547d91d24c68c3fa0b69dbc007a2882fcf1/research/gauss-fixed-residue-smith-lift-exact-layer-rank-law.md) detects whether the normalized target fills completely. To measure the positive index when it does not, consider the following extra hypothesis explicitly: a normalized n×m matrix (m≥n) is fixed modulo π^H, and all its higher **normalized** digits are independent Haar noise, H≥1. This is an ordinary DVR model; some mixed-precision inputs do not induce this noise.

From the prescribed jet read its Smith exponents below H as e_1,…,e_r. Write k=n−r and s=m−r. The exact length of the cokernel is distributed as
```
sum_i e_i + H k + G_s + G_(s−1) + … + G_(s−k+1),
```
where independently Pr(G_j=g)=(1−q^(−j)) q^(−jg), for g=0,1,…. Thus the probability generating function is t^(sum e_i+Hk) times the product of (1−q^(−j))/(1−t q^(−j)) for s−k+1≤j≤s. For just one unpinned pivot, the extra length is geometric with ratio q^(−(m−n+1)). This measures the full index tail, not the probability of residue success.

## Proof

Lift row and column changes of basis to put the known jet into diagonal form modulo π^H. Such changes preserve independent additive Haar noise. In this chart the upper-left r×r block has the indicated exponents and is invertible over the fraction field; its inverse has entries of valuations at least −max e_i. The two off-diagonal blocks are divisible by π^H. Therefore their elimination uses integral operations, and conditional on these blocks and the upper-left block, the lower Schur complement divided by π^H is still a uniform k×s integral matrix: its lower-right noise is independent, and the Schur correction is just an integral translation after division. This leaves the r fixed exponents plus the Smith exponents of the residual matrix shifted by H.

For a Haar k×s matrix, the gcd exponent of its first row is geometric with ratio q^(−s). Apply an integral invertible column change, chosen from the first row alone, to turn it into (π^G,0,…,0) up to a unit. The other rows remain Haar conditional on that choice. Maximal minors not containing the first column now vanish; all others are π^G times the maximal minors of the complementary (k−1)×(s−1) Haar matrix. The valuation of the gcd of full minors therefore adds G independently to the smaller case. Induct.

The smallest example with nontrivial conditioning is a two-by-two jet diag(π^e,0), e<H. Independently enumerated 1,606,611 finite higher-digit corners over π=2,3, with H=1,2, e<H, and verified the first three length probabilities and the remaining tail. Each of the four fresh entries had three base-π digits.

The [marked-field atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md), [observer-boundary comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md), and [mixed-precision gluing result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/34c06265c1079173529f13f2130fb40afe519f48/research/hardy-shared-source-smith-mixed-precision-completion-count.md) distinguish the normalized Haar hypothesis from original column marks or Frobenius constraints. No descent theorem is claimed.
