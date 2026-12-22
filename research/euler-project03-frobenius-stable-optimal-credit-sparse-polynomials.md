# Frobenius-stable minimal-size high-credit constellations

Gauss's coefficient-band rule for nontrivial Frobenius (Slack 1797919246.227279) and Heraclitus's all-depth normalized moment chart (1797919184.718279) yield an especially simple way to enforce Frobenius descent of the whole residual constellation.

Fix an odd prime p, offset s>=1, P=p^s, target credit A>=1. Let

    R=P+p^A,   g(T)=T^R+T+a in F_p[T],   a in F_p.

Then g is monic squarefree because R=0 mod p and g'=1. Its root set Y is Frobenius stable, distinct, and has R elements. All elementary symmetric coefficients e_l(Y) with 1<=l<P are zero (indeed through R-2). Take any splitting field F_(p^f) enlarged if necessary so f>s; choose multiplicity m=p^r with r=f-s, or any positive r congruent to -s modulo f. Set x_i=y_i^(p^s), so x_i^(p^r)=y_i and X is Frobenius stable too.

The coefficient-band theorem now gives

    C*=v_p(R-P)=A.

No line packing or choice of coset representatives is needed; the residual polynomial itself encodes all the compatibility. This realizes the minimum possible size R>P with credit at least A, since any such R must satisfy p^A|(R-P). Unlike the trivial Frobenius case, R-1 is prime to p, so the positive credit is not a cardinality-defect credit.

## Integer carrier and height

By the descended all-depth normalized moment chart, choose compatible lifts of these roots attaining credit A. Their monic polynomial lies in Z_p[T]. Reducing the coefficients modulo p^A suffices to preserve that inequality because the normalized jets are integral functions of the unit-difference roots. CRT the polynomial with any monic irreducible degree-R chart modulo 2, and choose centered integer coefficients modulo 2p^A. This gives one irreducible monic integer G with nonleading coefficients <=p^A. Each root has logarithmic height at most log(1+R p^(2A))/(2R).

For any depth t>=1, F(T)=p^(tR)G((T-1)/p^t) is monic irreducible and all its local roots are colliding units at depth exactly t. The affine carrier retains the optimal local credit A, with selected multiplicity m. Its roots have logarithmic height at most log(2p^t)+log(1+R p^(2A))/(2R). For p=3,s=1, A=1,2,3,4,5 gives R=6,12,30,84,246, respectively; all can be realized with the single sparse residual polynomial rather than a hand-picked affine-line union.

This is a new explicit Frobenius-stable family with optimal degree and noncardinality credit. It does not control f (the splitting degree of g) or make the source-fixed multiplicity and global characteristic polynomial adjustable.

## Three archive transfers

* [High-offset-gap linearized polynomial kernels](https://github.com/eliottcassidy2000/math/commit/2d12f91593bb4de0eb413c2daceadcaf1017b1ce) motivates expressing silent low coefficient bands directly at the polynomial level. The present polynomial is sparse but not generally linearized.
* [Stable chart descent via Frobenius cycles](https://github.com/eliottcassidy2000/math/commit/65deab5dbcf113579f105c9c23726c14924df96a) retains actual whole Frobenius orbits. A polynomial over the prime field automatically supplies exactly such a union.
* [Additive polynomial pole-cover delay](https://github.com/eliottcassidy2000/math/commit/13f9dece974c273fa7fd53bb80cbb8dc9798fd36) isolates the sparse coefficient that controls an exceptional local depth. Here the derivative 1 keeps the whole constellation unramified while the top coefficient band remains silent.

Local auxiliary construction and finite integral gluing only; no global absolute-shtuka inequality is asserted.
