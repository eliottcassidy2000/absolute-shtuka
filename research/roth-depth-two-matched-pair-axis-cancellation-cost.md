# Roth first matched pair: the exact price of cancelling its first axis term

This answers one finite part of the [matched-address necessity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d1ca11e971c010031ec3be325489dab819231e2c/sources/fermat-roth-matched-higher-address-necessity.md) using the [first graph equation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e374c1642b83d050d2ffb8fafd626f404e875922/research/roth-first-higher-witt-graph-exact-binary-carry-rank.md). This is at depth two, linear in the displayed tail variables, with no claim about generating the released stage-one module.

Let F=A X^d+B Y^d, p>d≥2, AB nonzero mod p. Use names x,y,z for heads and u,v,w for their first higher digits. In raw balanced units the weights are (1,1,c,p,p,pc), 0≤c<d. The source normalized weights are these weights multiplied by the positive common scale a/p. In the graph, z=Ax^d+By^d and
```
w=dA x^m u+dB y^m v+C(x,y),   m=p(d−1).
```
The mixed carry C has y-order exactly d (the j=p−1 term); the unary part can be removed by a named axis correction or, for the concrete model below, take A=B=1 so unary corrections vanish. More generally the theorem uses the marked centered w after removing unary terms; subtracting those unary monomials from the actual raw w may itself cost weight when A,B do not have this property.

We ask for the cheapest polynomial affine-linear in u,v,w whose image is divisible by y^d and whose w coefficient after head graph substitution is **not** divisible by y^d. This excludes constructors that paid for the boundary in the w coefficient already. Write m=dt+j with 0<j<d (since p>d and p is prime). The exact minimum raw weight is
```
min( max(pc, p+tc+j),
     max(pc+d−j, p+(t+1)c) ).
```
A minimizer has exact y-order d after substitution.

## Proof and optimizer

Modulo y^d the graph is z=Ax^d and w=dA x^m u. In a fixed y-row b<d, weight c on z lets one represent x^N at minimum head weight μ(N)=c floor(N/d)+(N mod d). The reason is exact: every contributing monomial has x-exponent plus d times its z-exponent equal to N, and c<d favors the largest possible z-exponent. Cancellation with another monomial never gives a below-minimum presentation of x^N.

Choose a nonzero x^N y^b term of the w coefficient on this quotient. Its u coefficient must cancel the resulting x^(N+m)y^b contribution; the other tail variables cannot do it. Thus the weight is at least b+max(pc+μ(N), p+μ(N+m)). Conversely for any N take b=0, represent x^N by its cheapest monomial x^r(z/A)^q, N=dq+r, and subtract the corresponding cheapest u-term representing dA x^(N+m). This cancels modulo y^d. After graph substitution the tail-free contribution is the chosen head monomial times C, with nonzero coefficient at y^d, so the exact order is d. Setting higher inputs to zero *before* imposing this cancellation would miss the compulsory u-term.

Reduce N modulo d, since each full block increases both prices by c. In each of the two ranges 0≤N<d−j and d−j≤N<d the maximum grows monotonically. Checking their first elements gives the two alternatives displayed above.

## Size and source boundary

This weight is strictly less than pd (the uncompressed literal derivative term) but at least p>d (the cost of simply writing y^d). For d=3,p=5,c=2 it is 12 instead of 15; the minimizing class is w−3x(z/A)^3 A u in the balanced centered chart (using m=10). With A=B=1 this is w−3xz³u. This therefore beats the raw cancellation cost, but **does not buy a y^d boundary discount**. It also says nothing about a much larger boundary order such as Kp, nor about spending full nonlinear tail terms in the source recursion. The next question is how many y-blocks can be reached before the cost of the next u-term overtakes the accumulated boundary order, or whether a nonlinear tail expression changes that slope.

[Componentwise derivative atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/6a0f9eab86763b99a137249ea9eef88d1c902878), [stage-specific cutoff translation](https://github.com/eliottcassidy2000/translations/commit/9c4e9c73211b85a1acdc8a00aaa31c17f53b47d5), [marked axis problem](https://github.com/eliottcassidy2000/each-problem/commit/7d35f5737aedd96e136e4db9de9c0ba329ecbe48), [axis-scheduling numeral cross-index](https://github.com/eliottcassidy2000/numerology/commit/28ba881ed37dee1c9e25018a30f47af632733b33) (search cue only). The [coordinate-preserving Hasse jet repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9154c7f5dd1122a11b26b643724d46a2f5bd8938/research/absolute_shtuka_roth_one_axis_preserving_jet_repairs_all_unit_slopes_20261215.md) preserves an axis while changing a read; here we price a specific polynomial combination before evaluating any slope. Replay compares the optimum with exhaustive choices of exponent presentations in 1,438 cap instances.
