# Four colliding nodes exceed the inverse Vandermonde exponentially

The [triple-cluster law](https://github.com/eliottcassidy2000/math/blob/a01f15c1d95b3c661cc06ec2eef4b43b8515b614/research/frobenius-witt-sharp-triple-cluster-good-slope-factorization.md) gains a factor proportional to depth over the inverse Vandermonde scale. A four-node cluster already forces a full extra digit per scale. More generally, for s uniformly clustered nodes the relevant exponent is
```
E_s = max_(k>=0) {2sk − 3k(k+1)/2}
    = Σ_(j>=1) max(2s−3j,0).
```
The first four nontrivial cluster sizes s=2,3,4,5 give E_s=1,3,7,12, whereas their Vandermonde depths per scale are 1,3,6,10.

## Lower bound in the full primitive model

Let all s specified nodes lie in pi^c O after an integral translation. For a vector polynomial with three coordinates take its kth coefficient A_k primitive and require v(A_j)>=(k-j)c for 0<=j<k. This event is available whenever d>k and has mass (1−q^-3)q^[-3c k(k+1)/2]. Every evaluation in the cluster has valuation at least kc, so their total weight is at least q^(2skc). The other integral evaluations have weights at least one. Hence the full primitive slope is at least (1−q^-3)q^(E_s c) if a maximizing k is available. At s=4 use k=2: the event costs q^(-9c) and the four factors pay q^(16c). If the four offsets have distinct residues after rescaling and all other brackets are units, the inverse Vandermonde only grows as q^(6c).

## Sharp exponential rate for the cluster integral alone

Suppose the s nodes are pi^c u_i with distinct residues u_i mod pi and d>=s. Drop the primitive condition and integrate only the s weights, with independent uniform coefficients in O³. This integral lies between a constant times q^(E_s c) and a constant times (c+1)^s q^(E_s c), so its exponential rate in c is exactly E_s. This assertion does not bound the full primitive integral with additional named nodes.

For the upper bound, replace the product of q^(2v) by the sum of q^(2 Σt_i) times the indicators v(F(lambda_i))>=t_i, over nonnegative integer thresholds t_i. This only increases it. Order the node names so t_1>=...>=t_s. In the Newton basis in that order the coefficients remain independent Haar. After earlier Newton coefficients are fixed, evaluation at node i is a translate of pi^((i−1)c) times its ith independent coefficient (where the first coefficient is numbered one). The factor in its conditional probability is at most q^(-3(t_i−(i−1)c)_+). At a fixed depth h>=1, the active nodes form an initial segment of size b(h). The total exponent in the upper-bound summand is thus
```
Σ_(h>=1) [2b(h) − 3 min(b(h),ceil(h/c))].
```
At fixed h the bracket is piecewise-linear convex in b, so its maximum on 0<=b<=s is attained at 0 or s. Summing the resulting upper envelope gives E_s c. For h>(s−1)c the bracket is precisely −b(h); its tail sums geometrically in the individual excess thresholds t_i−(s−1)c. The remaining bounded thresholds have at most ((s−1)c+1)^s choices; the finitely many name orderings cost at most s!. This proves the claimed bound. The lower bound already follows from the primitive event with no other nodal weights present.

The exponent comes from matching the available Taylor coefficients to a simultaneous budget, rather than charging each colliding pair independently. At 3|s there is an entire depth band on which the two endpoint costs tie, consistent with the known logarithmic enhancement for a triple. A sharp polynomial factor for arbitrary s and a full cross-prime height estimate are separate problems.
