# A triple inside a quartet: sharp nested Witt concentration

In the [isolated-cluster analysis](https://github.com/eliottcassidy2000/math/blob/aba32cfa61af9fd69cc9a75b9f1f99980fc294f5/research/frobenius-witt-large-single-cluster-sharp-polynomial-factor.md), all separations within the cluster have one depth. The following nested case separates the exponential cost of the parent from the extra polynomial factor of its child.

Take d>=4 coefficients and four integral nodes, with three mutual distances of valuation c+b in a named triple, and all three distances to the fourth node of valuation c, where c>=1, b>=0. For a Haar-uniform three-coordinate polynomial F of degree below d, integrate only the four nodal weights q^(2v(F(lambda_i))). This cluster marginal is comparable, with constants depending only on q, to
```
(b+1) q^(7c+3b).
```
In particular an arbitrarily long outer cluster gives no factor c+1. The inner triple alone supplies the free depth.

## Exact probability for named thresholds

For any t_i>=0 the probability that v(F(lambda_i))>=t_i for all names is q^(-3I(t)), where
```
I(t)=max_(S subset of the names) [sum_(i in S) t_i − sum_(i<j in S) v(lambda_i−lambda_j)].
```
For one scalar coordinate, append to the four-row evaluation matrix the four columns pi^t_i e_i. The index of this sum lattice in O^4 is the valuation of the gcd of its maximal minors. Expanding along the diagonal columns leaves evaluation minors on subsets S. Each such minor is divisible by the Vandermonde on S: each alternating monomial determinant factors by all pair differences over the integer polynomial ring. The first |S| monomial columns attain that exact valuation. Subtract the sum of all t_i from the index valuation to get minus I(t). Independence over three coordinates cubes the probability. This formula applies unchanged to any number of names when at least that many coefficient slots are available.

The moment is comparable to the sum of q^E(t) over all t, with E(t)=2Σt_i−3I(t). This follows by expanding each q^(2v) as 1+(1−q^(-2))Σ_(1<=t<=v) q^(2t), then comparing the four coefficients with fixed positive constants.

## The optimal face and its stable width

Write x_1,x_2,x_3 for the triple thresholds, x for their mean, and y for the fourth. Let M be the largest two-threshold sum inside the triple, so M>=2x. The two choices of that pair and that pair plus the fourth give
```
I >= M−c−b + max(0,y−2c).
```
Thus E<=7c+3b; the loss L=7c+3b−E controls |y−2c| and M−2x with constants independent of c,b. The latter controls every |x_i−x| since M−2x=x−min x_i and the deviations sum to zero.

On the symmetric line x_i=x, y=2c, the defining inequalities show equality exactly for 2c+b<=x<=2c+2b. To check this directly, the only competing subsets are a members of the triple together with j copies of the outside node, a=0,1,2,3 and j=0,1. Their expressions are a x+j y−binom(a,2)(c+b)−a j c. The pair expression 2x−c−b dominates on the stated interval, and the singleton-plus-outside and triple expressions enforce its two endpoints. In particular all b+1 integral diagonal points there attain E=7c+3b.

For arbitrary thresholds with loss at most L, the singleton-plus-outside and triple inequalities give respectively x>=2c+b−O(L) and x<=2c+2b+O(L), using the already controlled deviations and fourth threshold. Thus the number of integer quadruples of loss at most L is O((b+L+1)(L+1)^3), uniformly in c,b. Their terms sum to at most a constant times (b+1)q^(7c+3b), by the geometric factor q^(-L). The b+1 exact maximizers give the lower bound.

The linear-program face makes the parent's and child's costs distinguishable: the exponent is 7c+3b, and the only free interval has length b. This is a local cluster marginal, not a full joint upper bound with additional nodal factors or an absolute-shtuka height estimate.
