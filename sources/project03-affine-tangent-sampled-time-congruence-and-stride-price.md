# Sampling an affine tangent window adds one exact congruence

The [affine projective gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8730d2425be368faf35b967ac98a540f7005bddf/sources/project03-affine-tangent-marks-projective-palette.md) keeps both coordinates of a good reduced approximation P/Q. What changes if the actual time index must lie in a prescribed residue class, as happens when one polyphase branch is monitored?

Fix beta=(a alpha+b)/m with integer a,b and m>0, and restrict every accepted index to n≡u mod h. Write G=gcd(Q,h). Arbitrarily long tail runs on a chosen side exist exactly when there are reduced approximants P/Q of that side with Q|Q alpha−P|→0 satisfying

    (m u−a)P−bQ ≡ 0 mod m G.

This single test implies the unsampled gate aP+bQ≡0 mod m. On an eligible primitive ray the smallest sampled step is D=lcm(Q,h)=(h/G) Q. Along vanishing-error approximants, the sharp run-length scale on that ray is

    (sqrt(tau)+o(1)) / ((h/G) sqrt(Q|Q alpha−P|)).

Thus a clock can be admissible yet exact a stride penalty. Here h is fixed when taking the limit.

**Proof.** For a sufficiently long accepted run, apply the signed two-position determinant argument with n replaced by n−a/m. In detail, if delta=d alpha−p and epsilon_n=n alpha−beta−k_n, then (n−a/m)delta−d epsilon_n=d b/m+d k_n−(n−a/m)p lies in (1/m)Z. The midpoint and last phase bounds force the absolute value below 1/m as the length grows (the fixed displacement a/m affects only a bounded tail). Hence (n−a/m)P/Q−b/m is an integer on every index of the progression, and epsilon_n=(n−a/m)(alpha−P/Q). Equivalently

    m n P ≡ aP+bQ mod mQ.

If m divides aP+bQ this gives exactly one class n≡((aP+bQ)/m) P^(-1) mod Q. By generalized CRT its intersection with n≡u mod h is nonempty precisely when the displayed sampled congruence holds. The intersection is a single class modulo D, so all valid strides are multiples of D. On that class the strict tangent product approaches n²|alpha−P/Q|, since a/m is fixed and n h(n)→tau. The first usable n in the fixed tail is O(D) and n at the threshold is asymptotically sqrt(tau/|alpha−P/Q|), much larger than D along the selected approximants. The number of accepted sampled times on the eligible ray is therefore asymptotic to the displayed scale; below that threshold all sufficiently large sampled points are accepted, and beyond it none are. This proves both directions and the sharp factor. It does not equate accepted times arising from different rays.

**A one-digit branch test.** Take beta=1/2 and sample either the even or odd indices. The unsampled denominator test is Q even. Then P is odd and the start class is n≡Q/2 mod Q. Even sampled indices therefore require Q≡0 mod 4; odd sampled indices require Q≡2 mod 4. No new loss in step size occurs in these branches (D=Q), but the sampled starting index reads a denominator digit absent from the unsampled test. In contrast, for beta=0 and Q odd, the even or odd branch costs D=2Q, while both branches are feasible. These examples distinguish the existence test from the stride price. This is a general tangent calculation, not a claim about the specific Lean rotation or a global shtuka object.
