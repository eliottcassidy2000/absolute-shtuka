# Eight marked moments reduce the order from quadratic to linear

The [single rational frame](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6dd5a55f23d3927e629ab2242e7d703ea99d790b/notes/one-marked-elliptic-moment-recovers-common-jet.md) recovers a CRT jet mod J with one moment of order O(J²). A fixed bank of eight rational shears reduces the required order to O(J), with a factor-two separation in at least one measured coefficient for each pair of jets. For the same anisotropic penalty this linear order is optimal up to constants for constant-factor separation, even if arbitrarily many shears are available.

Keep the one-line Haar interpretation: the normalized coefficients are the sums over primitive lines W_b satisfying x+by≡0 mod J, with y a unit at the marked primes. For h in {0,J/8,…,7J/8}, set
\[
Z_b(h,n)=\sum_{w\in W_b}\big((x+hy)^2+J^2y^2\big)^{-n/2}.
\]
The corresponding multiplier moment is order n−1. All frames have the same determinant, and a known overall normalization leaves the ratios unchanged. This uses limiting coefficients, not raw sample averages.

## Eight marks suffice

Write λ_b(h) for the shortest eligible length. Its line has |y|=1, and λ_b(h)^2=J²+d(h,b)^2, with d circular distance on the real circle of length J. Indeed all |y|≥2 cost at least 2J, and a centered representative at y=1 costs at most √(5/4)J. For each fixed y, allowable integer x lie in one progression of step J. Therefore the number of lines of length at most R is O((1+R/J)^2), uniformly in h and b. Dyadic annuli show λ_b^(-n)≤Z_b(h,n)≤C λ_b^(-n) for n≥3. Moreover if d(h,b)≤7J/16, the shortest line is unique and the next length is at least J√(1+(9/16)^2), while λ_b≤J√(1+(7/16)^2). In this case the same annular count improves the multiplicative overhead to 1+O(exp(−c n)) with absolute c>0.

For any distinct integer residues a,b, let δ be their circular distance and orient them so b=a+δ on the short arc. If δ≤J/4, choose h such that a−h lies clockwise between J/16 and 3J/16, using the eight equally spaced marks. Then both distances lie in [J/16,7J/16], and
\[
d(h,b)^2-d(h,a)^2\ge J\delta/8\ge J/8.
\]
It follows that log(λ_b/λ_a)≫1/J uniformly, and the unique-shortest overhead is exponentially small. If δ>J/4, choose the mark h nearest a. Then d(h,a)≤J/16 while d(h,b)≥3J/16, giving λ_b²−λ_a²≥J²/32. The coarse constant overhead already suffices in this case. Thus for n≥C₀J an absolute C₀ gives Z_a(h,n)≥2Z_b(h,n) in one of the eight frames (possibly after swapping a,b). Relative errors of 20% in each limiting coefficient cannot make the signatures overlap.

## Linear lower bound in the same frame family

The unimodular translation (x,y)↦(x−y,y) maps W_b bijectively to W_(b+1), preserving primitivity and all y-unit marks. In *every* frame above, even with arbitrary real h, changing x by −y modifies vector length by at most |y|, and both lengths are ≥J|y|. In both directions the length ratio is at most 1+1/J. Term-by-term comparison therefore gives
\[
 (1+1/J)^{-n}\le Z_{b+1}(h,n)/Z_b(h,n)\le (1+1/J)^n .
\]
The adjacent pair cannot be separated by a factor two with any such h unless n≥log(2)/log(1+1/J). The same bound holds for nonnegative sums of these normalized coefficients with the same order and vertical penalty. It does not rule out a decoder using signed cancellation with greater numerical precision, other metrics, or a different oracle.

The geometry test for the two cases was checked on every residue pair for integer 2≤J≤100 (166,650 pairs), using the exact circular distances scaled by 8. The [May cut archive](https://github.com/eliottcassidy2000/math/blob/face24169b09d0a3606e0c0da5ba2fcff4b9d32e/07-reflections/good-cut-interval-gas.md) keeps the physical cut coordinates while summarizing configurations by intervals. Here the observation similarly retains eight marked cuts instead of relying on a single reflection-blind radial statistic. The existing [fourth-moment whole-bank sweep](https://github.com/eliottcassidy2000/absolute-shtuka/blob/358cd931e88ef8ff30a8fb3bb7d9b67432090863/research/sheared-fourth-moment-recovers-common-jet.md) gives another point on the read-count/order tradeoff. Nothing here estimates the sampling cost, proves a statement for the fixed S-unit slopes, or asserts that the released comparison supplies these frames.

## Two quadrature frames suffice, and one cannot attain linear order

Use just h=0 and h=J/4. If the circular separation δ of a,b is at most J/8, take the midpoint u on their shorter arc. In at least one frame, u has distance ≥J/8 from both the center and antipode of that frame, because the two corresponding pairs of critical points alternate at spacing J/4. Both endpoints then lie at distance ≥J/16 from these critical points, in one interval of linearity of d(h,·). Thus both radii are at most 7J/16, their difference in absolute value is exactly δ, and the above exponential-tail comparison applies with the same Jδ/8 squared gap.

If δ≥J/8, write θ=2πa/J and θ'=2πb/J. Their circle points differ in Euclidean distance 2 sin(πδ/J), bounded below by an absolute constant. At least one of their cosine or sine readings differs by an absolute constant. These are precisely the cosines of 2πd(h,·)/J in the two frames. Since cosine is 1-Lipschitz, the corresponding distances differ by ≫J, and hence the shortest squared lengths differ by ≫J². The coarse annular bound then suffices. **Two rational frames at a quarter-cycle separation therefore give the factor-two margin at linear order.**

One such frame, even if h depends on J, cannot give this margin for all residues at order o(J²). Take two neighboring integer residues nearest its center so that both distances are ≤3/2. Their squared lengths differ by O(1), hence their log length ratio is O(J^(-2)). The remaining spectrum for each is exponentially smaller at growing order. If the order stays bounded, use the adjacent-shear Lipschitz comparison above instead. This proves that two is the minimum frame count at linear order within this family, and complements the [explicit one-frame offset optimization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d3228f7d4d7a0c3d7c982f6a1288515db48a9c1d/notes/sharp-moment-order-and-offset-for-rational-jet-frame.md).

More generally two frames separated by fixed positive fractions of J from both coincidence and an antipodal pair have the same linear-order conclusion: the union of critical points gives a positive midpoint margin for one frame, and the two cosines are an invertible linear transform of the sine and cosine coordinates. Thus the three frames 0,J/6,J/3 tolerate any one flagged missing frame at the same asymptotic order. This counts a lost frame, not an arbitrarily falsified estimate.

### One falsified frame

Four frames 0,J/8,J/4,3J/8 correct one arbitrarily falsified coefficient, with 20% relative uncertainty in each other coefficient. Every pair of frames is a suitable two-frame bank, so for any two jets at most one frame has overlapping 20%-uncertainty intervals. Thus at least three frames separate them, while two competing candidates could blame at most two faulty frames in total. Four is necessary at linear order in this family with fixed positive relative uncertainty: in any requested frame choose the adjacent residue pair near its center just used in the one-frame lower bound. Their intervals overlap in that frame. With three or fewer frames, each of the two other coordinates can be attributed as the fault by one of the candidate explanations, making a common transcript. This remains a statement about coefficient-level observations; an error in a shared raw sample need not produce just one bad read.
