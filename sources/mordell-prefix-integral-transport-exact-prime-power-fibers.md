# A marked Mordell prefix: exact integral transport and its reduction fibers

Continue the [characteristic-zero prefix bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bb66845efc19ccc6695ffd4f2330cedf66e041ea/sources/mordell-zero-height-prefix-bank-with-cyclotomic-loss-ledger.md). This note computes exactly how much of its **same named index** is recoverable from each integral reduction. It is a scalar comparison model, not the source's arbitrary Witt lattices or a global shtuka.

Take an integer q (or an element of Z_p for the local claim), fixed c, and P_j=c+q+...+q^j for j>=0. Use the marked integral matrix G=[[q,q],[0,1]] acting on column vectors, so that the upper-right entry of G^j is P_j-c. The matrix can be singular mod p. For i<j let d=j-i. Then P_j-P_i=q^(i+1)(1+q+...+q^(d-1)). For q=0 all prefixes are constant.

For p^k, k>=1, the complete fiber rule is as follows:

* If v_p(q)=a>0, the parenthesized sum is a unit. Indices 0 through max(0,ceil(k/a)-1)-1 have singleton fibers, and all indices at least max(0,ceil(k/a)-1) lie in one tail fiber. Thus the apparently lost steps are exactly the part beyond the last marked integral digit.
* If p is odd and q=1 mod p, the valuation is v_p(d), including q=1 itself. The period is exactly p^k.
* If p is odd and q is a unit not equal to 1 mod p, let s=ord_{F_p^*}(q) and A=v_p(q^s-1). The valuation is zero unless s divides d, and then equals A+v_p(d/s). The period is exactly s*p^max(0,k-A). Interpret A=infinity as period s.
* If p=2 and q is odd, odd d never gives equality. Even d has valuation v_2(q+1)+v_2(d)-1. The period is exactly 2^max(1,k-v_2(q+1)+1), with q=-1 giving period 2. For q=1 the formula is 2^k.

The odd-prime lifting formula follows by factoring q^d-1 and expanding a pth power near 1, which gains exactly one valuation for odd p. At 2 first factor q^2-1=(q-1)(q+1), then square the odd unit congruent to one mod 8, gaining one at each step. Odd factors in the exponent change no valuation. Dividing by q-1 proves the formulas whenever q!=1; direct summation covers q=1, and q=-1 follows directly or by the infinite-valuation convention.

For a composite modulus M, put T=max of the local singleton/tail cutoffs, or 0 if there are none. Let B be the lcm of the periods from the unit primes, or 1 for an empty lcm. The exact equivalence is
```
i=j, or (i,j>=T and i=j mod B).
```
Indeed one local nonunit factor with maximal cutoff separates all earlier indices from everything else, and the unit factors impose just the joint congruence. The **sharp initial injective bank** has T+B candidates on indices 0,...,T+B-1. Thus the congruence data can always read a named index in that range, without separately lifting different indices at different primes. For instance q=3 and M=2^5*3^3*13 give T=2, period 16 at 32 and period 3 at 13, hence exactly 50 initial candidates. The first actual collision is between indices 2 and 50. This is a sharp index-height cap for this single marked chart, not a bound on the height of the curve.

This uses the old [marked-lattice return perspective](https://github.com/eliottcassidy2000/math/blob/ed894caa9fd2ec978b5124dffdc9a41b0965a873/research/collatz-two-table-seam-coprime-overlap-and-complementary-lift.md) with a different invariant. Neither multiplicative order alone nor an unmarked field fiber sees the additive return at q=1. Its integral upper-triangular matrix does, and reduces compatibly mod every prime power. The scalar q=1 layer therefore simultaneously explains the infinite characteristic-zero prefix and its exact p^k aliasing threshold without individual choices of a new integral lift.
