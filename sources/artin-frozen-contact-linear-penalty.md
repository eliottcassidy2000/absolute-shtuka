# Freezing the three-tone contact addresses costs already at first order

The [moving-contact correction](https://github.com/eliottcassidy2000/math/blob/640fa66574c9da74947976036fdc31f8e83d31b9/research/hardy-artin-three-tone-exact-leakage-moving-contacts.md) keeps the joint optimizer but rules out attainment on frozen addresses. Here is a quantitative separation for a trainable design that varies only orbit masses: on those frozen contact parameters the first-order leakage is greater than **0.248ε** and less than **0.316ε**, in contrast to the unrestricted **0.098162ε**. Thus at first order the frozen design is already more than 2.5 times worse. The notation and horizon T*=7.988830158727… are as in the endpoint and correction papers.

Let m be the five-coordinate raw moment vector, and F the mean over the endpoint's three orbit families A,B,C. At T* write U=m(A)−m(C), V=m(B)−m(C), D=F_T (holding a,b and the weights fixed). The raw leakage norm is ρ(x)=max(|x₁+i x₂|,|x₃+i x₄|,|x₅|)/3. Changing the horizon to T*−ε while fixing a,b permits, at first order, exactly the directions −D+uU+vV. To see necessity, the endpoint weights are positive and the only weights with zero moment, by independence of U,V. A residual O(ε) therefore gives weight changes O(ε), also by independence and continuity. Conversely any finite u,v is permitted since the weights start strictly inside the simplex. Consequently the exact restricted slope is the distance of D from span(U,V) in ρ. This also covers nonsymmetric weights on these addresses: averaging permutations cannot increase the original worst-character modulus.

## A separate dual read for the frozen bank

Take g=(1,x,0,y,0) with x,y solving

    U₂x + U₄y = −U₁,
    V₂x + V₄y = −V₁.

It is an exact linear functional annihilating both available weight changes. Approximate values are x=−0.9359925 and y=−1.6128359. Duality gives the restricted slope at least
`(g·D)/(3(hypot(1,x)+|y|)) > 0.248`.
In the other direction, take the explicit first-order weight changes u=−35/1000 and v=−38/1000. The three block magnitudes of −D+uU+vV are approximately 0.946796, 0.946771 and 0.359852; dividing their maximum by three gives <0.316.

For reproducible interval bounds, put the endpoint coordinates (T*,a,b,u₀,v₀) within 10⁻¹² of (7.988830158726785,3.380846624052047,1.300763749756514,.496293063050804,.360849794092053), as [certified at the endpoint](https://github.com/eliottcassidy2000/math/blob/247ee6f32961ca12f7ae68c792ffccfed2ce8079/research/hardy-artin-three-tone-exact-minimum-saddle-certificate.md). The following rows give entrywise intervals of radius 0.000002:
```
U = (2.587123, −2.613275, −0.817788, 3.120670, −3.738796)
V = (3.821209, −0.234978, −3.661718, 2.505616, −3.171573)
D = (0.709531, 0.046946, 0.732003, −0.964709, 0.611229).
```
They can be obtained by substitution with Taylor terms through degree 100 (arguments bounded by 16) and tail at most 16^101/101!. For D, differentiate each displayed moment along A′=(0,0,1), B′=(0,0,1), C′=(1,1,1)/3 before weighting by u₀,v₀,1−u₀−v₀. The minor U₂V₄−U₄V₂ lies in (−5.815,−5.814); using the narrow entrywise bounds in Cramer's rule gives −.93602<x<−.93596 and −1.61287<y<−1.61280. Substitution in the dual and primal bounds gives the stated strict inequalities (squared norms suffice for sign checks).

This separates two operations on the same marked data: (i) using a frozen support to certify a lower bound for all models, and (ii) trying to realize that bound by redistributing mass on the frozen support. The first is valid; the second cannot even match the leading coefficient. The arithmetic divisor-location problem is unchanged.
