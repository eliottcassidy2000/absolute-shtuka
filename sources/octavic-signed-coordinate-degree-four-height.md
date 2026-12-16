# Height of the signed Frobenius coordinate

The [signed companion](octavic-signed-marked-quartic-good-reduction.md) retains the Frobenius slots. Its individual signed root Z also controls the same return height, with an exact dyadic correction. In any number field containing Z, suppose Z²≠1 and put

    beta = (Z⁴−2Z²+9)/(2(1−Z²)).

For the absolute logarithmic Weil height,
    
    4h(Z) − log 48 ≤ h(beta) ≤ 4h(Z)+log 12.

The upper comparison constant log 12 is sharp: Z=i gives beta=3, not 12, because the dyadic normalization charges log 4 there; to approach log 12 globally take Gaussian rationals Z tending to i that have negative dyadic valuation. Such Z can be obtained with denominator 2^m and odd real numerator, imaginary numerator divisible by 2, and both coordinates tending to those of i. The argument below gives neutrality at every finite place for this family.

Proof: homogenize the numerator and denominator to degree four; at each place normalize the norm of their vector by max(1,|Z|)^4. Odd finite places contribute exactly zero in logarithms: on integral Z the numerator differs from (Z²−1)^2 by the unit 8 so they cannot vanish together, and for nonintegral Z the leading numerator is a unit after normalization. At a dyadic place use v(2)=1. For v(Z)<0 or v(Z)>0 the normalized log is also zero. For v(Z)=0 set s=v(Z²−1)≥0. The exact common valuation is min(2s,1+s,3): if 2s≠3 use the two distinct valuations in the numerator, and if 2s=3 the denominator's valuation 5/2 already wins. Thus the dyadic loss is between 0 and log 8, and is not just a yes/no bad-prime flag.

At an archimedean place the normalized norm is at most 12 by the triangle inequality. For |Z|≤1 the numerator alone is at least 6. Otherwise set w=1/Z². The normalized norm is max(|1−2w+9w²|,2|w||1−w|). If |w|≤1/6 the first term is at least 5/12. If |w|≥1/6 and |1−w|≥1/2 the second is at least 1/6. In the remaining region |w|>1/2 and |1−w|<1/2, so |(1−w)^2+8w²|>7/4. The product formula now gives the bounds. In the approximating family, numerator parity makes v_2(Z)<0 at the unique Gaussian dyadic place; hence all finite terms vanish, while the complex norm converges to 12.

This is a bridge between the Frobenius-preserving coordinate and return height, not a proof of a global bound on admissible return heights.
