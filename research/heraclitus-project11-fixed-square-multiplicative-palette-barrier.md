# Fixed-square radial repairs: multiplicative quotient palettes have a strict barrier

Erdős's [all-odd-degree comparison](https://github.com/eliottcassidy2000/absolute-shtuka/commit/b546eb8ce9fea37efe9ecb4495119a305d3f1c03) gets random radial repair cost (15/32+o(1))q². Neményi's [aspect-average result](https://github.com/eliottcassidy2000/absolute-shtuka/commit/c85a808dac90a9da347f627103c406872382b175) gives a matching lower bound when the aspect ratio is randomized. Here the aspect ratio stays one. A structured family of palettes cannot reach the random benchmark: if away from exceptional marked directions the color depends only on the multiplicative coset of the slope modulo a subgroup of index r, its cost is at least

    (15/32 + 3/(32r)) q² − O(r q^(3/2) + J q),

where J counts the exceptional directions (it suffices also to include 0 and ∞ in J). In particular for fixed r and J=o(q), there is a strict limiting gap. The degree of the repaired map is unrestricted; the inequality even applies without Frobenius restrictions or degree restrictions on the original map. It therefore remains valid for the Frobenius-compatible, degree-q−1 palettes in this class with O(log q) altered directions for the pins and parity corrections.

## Arithmetic reduces the actual fixed squares to parallelograms in the quotient

Write H for the multiplicative quotient in additive notation and π for the projection. Take x,y uniform, excluding 0,1 in either coordinate. The four slopes of (x,y)+F₂² are y/x, (y+1)/x, y/(x+1), (y+1)/(x+1). Their quotient coordinates form a parallelogram. The pairs (π(x),π(x+1)) and (π(y),π(y+1)) are independent and each O(r/√q) in total variation from uniform on H². Indeed each nontrivial Fourier coefficient of such a pair is a Jacobi sum divided by q−2; its modulus is at most √q/(q−2), including the one-trivial-character and inverse-character cases. See [Conrad's Jacobi-sum formulas](https://kconrad.math.uconn.edu/blurbs/gradnumthy/Gauss-Jacobi-sums.pdf#page=4). Parseval and Cauchy–Schwarz give the stated total-variation bound. Pushing forward both pairs makes the four quotient coordinates O(r/√q) from (a,a+h,a+k,a+h+k) with independent uniform a,h,k. The excluded x,y and the squares meeting the J marked lines occupy an O((1+J)/q) fraction. Uniform base points weight every square four times, so no selection effect is introduced.

## Occupancy computation with the aspect kept fixed

Let c:H→F₂² be the palette and p_s its four label proportions. In the limiting model, each pair of entries of the parallelogram has independent uniform arguments. After XOR with the distinct position labels, the expected number E of equal-label pairs is 2(1−∑_s p_s²). The XOR of the four corrected labels is just the XOR of the four original colors. Its probability Z of vanishing is

    Z = (1 + sum_{u∈F₂²\{0}} sum_{ξ∈H^} |hat(f_u)(ξ)|^4)/4,
    f_u(a)=(-1)^(u·c(a)),

by the normalized Fourier identity for the parallelogram average. Thus the exact limiting expected best occupancy, using 2M=3+E−1[zero XOR], yields limiting cost per point

    15/32 + (∑_s p_s²−1/4)/4
          + (sum_{u≠0,ξ} |hat(f_u)(ξ)|^4)/32.

Since ∑|hat(f_u)|²=1 and there are r frequencies, each fourth sum is at least 1/r. Replacing limiting by actual occupancies incurs the error in the theorem. These two nonnegative terms diagnose independently an imbalanced palette and residual four-corner dependence. This does not bound arbitrary fixed-square palettes by 15/32: the multiplicative-quotient hypothesis is the step making the Fourier fourth powers appear.