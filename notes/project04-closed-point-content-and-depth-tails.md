# Closed-point depths: one shared content digit stack, then independent tails

The [exact joint floor law](https://github.com/eliottcassidy2000/math/blob/4b3e4f13f07b022ada2ce50a4ce5ae5b64bca88e/research/project04-closed-point-depth-joint-enumerator.md) has a direct random-variable decomposition. It also identifies the tail of the total norm valuation, which can be much heavier than an independent-factor model. This is the probabilistic version of keeping [the common register before a scalar Frobenius comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/ramified-frobenius/README.md).

Let R be a complete DVR with finite residue field F_q. Choose the r coefficients of P(T), deg P<r, independently with uniform Haar law on R. Evaluate at named unramified points with distinct residue irreducibles of degrees d_i. Write V_i for their valuations and D(U)=sum_(i in U) d_i. All conclusions can instead be read modulo pi^N by clipping the depths at N.

## Shared content and independent marked tails

Let J be the minimum of the coefficient valuations, and P_*=pi^(-J)P. Then P(J>=j)=q^(-rj), and J is independent of the primitive polynomial P_*. Its nonzero reduction is uniform among the q^r-1 nonzero coefficient vectors. Let U be the set of residue factors on which that reduction is zero. For each set A,
```
P(U contains A) = (q^max(0,r-D(A))-1)/(q^r-1).
```
Möbius inversion gives the law of U. In particular D(U) is always less than r, because a nonzero polynomial of degree <r cannot vanish on factors of larger total degree.

Conditional on the primitive residue polynomial, all higher coefficient digits remain uniform. For the factors in U, evaluation from polynomials of degree <r onto the direct product of their unramified rings is surjective, by monic division and coprimality. After dividing the values on U by pi, a fixed initial lift only translates the uniform joint distribution. Consequently, given U the depths have the representation
```
V_i = J + 1_(i in U)(1+W_i),
P(W_i>=w)=q^(-d_i w),
```
where all W_i can be sampled independently of each other, of U, and of J. This recovers the floor law without declaring the original factors independent. The full named-depth multivariate PGF is
```
(1-q^(-r)) / (1-q^(-r) product_i z_i)
  times E_U product_(i in U) [ z_i(1-q^(-d_i))/(1-q^(-d_i) z_i) ].
```

For a concrete checkpoint, take r=2 and the three linear points over F_3. Each pair of complete valuation variables is independent, by linear interpolation. Yet all three are positive with probability 1/9 rather than 1/27. The common content has geometric tail 9^-j. The primitive residual norm depth is zero with probability 1/4; otherwise it is 1 plus a geometric depth with tail 3^-j, because a nonconstant primitive residue polynomial has exactly one root.

## Total norm tail in the overcomplete case

Let D=sum_i d_i, S=sum_i d_i V_i and H=sum_(i in U) d_i(1+W_i), so S=D J+H. Under base change this is the additive norm valuation with the degrees of the named comparison factors, irrespective of how they are grouped into original closed points. If D>r, the nontrivial tail comes from the shared content. For each c=0,...,D-1,
```
P(S>=Dk+c) ~ q^(-rk) E[q^(-r ceil((c-H)/D))].
```
Indeed, conditional on H the probability is q^(-r max(0,k+ceil((c-H)/D))). Multiply by q^(rk) and apply dominated convergence: the limiting multiplier is bounded by a fixed constant times (q^(r/D))^H, and H has finite generating function at every positive argument less than q. This gives positive finite constants for every residue class, and an exponential scale q^(-r/D) per unit norm depth, not q^-1. The periodic constants retain the integer phase of S; no continuum tail is needed. At D<=r the simultaneous evaluation map is surjective on all factors, and the original V_i are independent, so there is no such slowdown.

An optional exact test of pairwise dependence follows by summing the two-score floor probabilities. Put a=q^(-min(r,d_i)), b=q^(-min(r,d_j)), and c=q^(-min(r,d_i+d_j)). Then
```
Cov(V_i,V_j) = (c-ab)/[(1-c)(1-a)(1-b)].
```
In particular every pair with d_i+d_j<=r is independent, but that condition for all pairs does not imply joint independence, as the three-point checkpoint shows.

The statement concerns uniform local coefficients and comparison valuations, not a global height estimate, the distribution of actual prime gaps, or a Lean rebuild.
