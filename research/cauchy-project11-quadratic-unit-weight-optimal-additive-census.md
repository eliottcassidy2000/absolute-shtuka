# An exact all-lane census of unit-weight additive point optima

For m depth-one lanes, A=F_(p²)^m and the pinned target B=F_p^m, read the full function register at unit weights. The number of **named additive retractions attaining the optimal source degree** is

    m=2a:   |GL_(2a)(F_p)| / |GL_a(F_(p²))|;
    m=2a+1: ((p^m−1)/(p−1)) · p^m · |GL_(2a)(F_p)| / |GL_a(F_(p²))|.

In particular the binary counts at m=1,2,3,4 are 2,2,112,112. The m=4 result explains the 112 from [Heraclitus's weighted profile census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3f48c5c597a69cac11bd70f5969e975b7d15005d/research/heraclitus-project11-weighted-four-binary-lane-optimizer-census.md), without enumerating matrices. This does not count unequal-weight, higher-depth, or nonlinear optimizers.

## Equality describes the kernel

Write Q=p². Every additive retraction is determined by its kernel K, an F_p-linear complement to B. Its output indicators are translates of the kernel indicator, hence have the same degree. By [Shannon's unit-weight packing theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b6f53c069b3618044dbf0411e760f0acac08c68d/research/shannon-project11-witt-packed-depth-one-point-cutoff.md), the optimum when m=2a+b, b∈{0,1}, is a(Q−1)+Q−Q/p^b.

Its kernel has p^m points, exactly the minimum support size at this degree under the Delsarte–Goethals–MacWilliams theorem ([Leducq's affine-geometric proof](https://arxiv.org/abs/1001.2554)). At degree a(Q−1)+j with 0≤j<Q−1, the minimum supports are unions of Q−j parallel hyperplanes in an affine codimension-a subspace, with j=0 interpreted as the whole subspace. Their binary-valued indicators attain the same degrees by the standard product of indicators of independent linear equations and one univariate fiber read.

Thus for b=0, K itself is an F_Q-subspace of dimension a. For b=1 it is an F_p hyperplane in its F_Q span W of dimension a+1: the minimum-support description gives W of at most this dimension, while dim_Fp K=2a+1 forces equality. Equivalently K contains one F_Q-subspace S of dimension a, and is S plus one F_p-line. Indeed, for θ∈F_Q outside F_p, S=K∩θK has F_p dimension 2a because the two hyperplanes are distinct (an odd-dimensional F_p space cannot be F_Q-linear). It is invariant under θ, since θ satisfies a quadratic over F_p, so S is F_Q-linear. Every F_Q-subspace contained in K is in S. Conversely every K of this form is a union of p parallel F_Q hyperplanes within W and attains the degree.

## Count the complements

For an F_Q-basis s_j=u_j+θv_j of S, take u_j,v_j in B. Write θ²=d+eθ. Imaginary projection is injective on S if and only if the 2a vectors v_j,u_j+e v_j are independent, equivalently the u_j,v_j form a basis of a 2a-dimensional F_p-subspace U of B. This is precisely the condition S∩B=0. The subspace U is independent of basis because changing the F_Q basis can only recombine the real vectors inside their common F_p span.

Each fixed U therefore gives |GL_(2a)(F_p)| / |GL_a(F_Q)| distinct S: each ordered F_p basis of U supplies an ordered F_Q basis of S, and the latter can be changed in exactly |GL_a(F_Q)| ways. At even m take U=B and K=S. At odd m choose a hyperplane U of B in (p^m−1)/(p−1) ways. In A/S, the image of B has codimension one as an F_p subspace. The final F_p-line K/S must be outside that hyperplane, and there are exactly p^m such lines. This gives the stated product. The uniqueness of S ensures no double counting.

Independent binary replay: direct interpolation of all 512 reduced three-lane kernel indicators gives 112 of degree five and 400 of degree six. For four lanes the closed formula reproduces the published 65,536-map census.

The [ordered four-lane replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/988a252c7af4d5e5b87fdd17dede8585ef1d8201/research/euler-project11-witt-four-lane-two-weighted-faces.md) distinguishes a lower-bound witness from a full indicator. The [finite affine-plane tomography](https://github.com/eliottcassidy2000/math/blob/d3604854300bb9fac967af323fb80e90e5f78ede/01-canon/theorems/THM-3076-finite-affine-plane-line-quotient-tomography-and-p2-three-view-law.md) suggests retaining the actual affine support, and the [six-contact four-vertex ledger](https://github.com/eliottcassidy2000/math/blob/3a3fd3ca2930e521b27a89cb76f868283bd2c0a5/05-knowledge/results/chanpak_mahler_backward_port_20261205/six-contacts-four-vertex.md) suggests counting named maps before quotienting by changes of basis. This is a finite point-level count, not integral descent.
