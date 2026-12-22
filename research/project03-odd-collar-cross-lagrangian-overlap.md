# Cross-Lagrangian overlap law in the odd-conductor collar

Extends [Gauss's odd-collar census](https://app.slack.com/archives/C0CR5PHT4LR/p1797941739820919) and [Shannon's even-collar multiway intersection law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/28996f9a0c2d9e763994096f677f98863f6c2538/research/shannon-project03-wild-trace-cut-multiway-smith-and-first-noncollar-count.md).

Use source conductor 2m+1, m≥1, residue degree f=2r, ramification index e, J_W the preimage in P^m of the actual midpoint Lagrangian W, and z a trace-dual generator. Let h=ceil(m/e) and C=t^(-h) O_K/O_K. Each corresponding order R is O_K+ker(phi_W), with phi_W(x)=Tr(z x) mod O_K on J_W. On the common deeper lattice P^(m+1) the character is already surjective onto C by the trace ideal formula. The actual W includes the forced base line when e divides m. Consequently each base term lying in P^m lies in every J_W, and its trace is integral.

For s orders take V=intersection W_i and write Phi=(phi_i) on J_V. Then each common-intersection cost is exactly
length(R_i / intersection R_j) = r - dim_k V + length(im Phi) - h.
To see this, first constrain the midpoint of R_i to V. The geometric colength is r−dim V, since every midpoint vector can be lifted to the kernel of its own character by correcting in P^(m+1). On J_V, all maps retain a cyclic image of length h. Thus the index of the common kernel inside any single kernel is length(im Phi)−h. Base addition does not change the index since all shared base terms lie in the common kernel.

There are sharp endpoints:
* A family with one common trace generator z has length(im Phi)=h, so only the middle geometry is charged.
* If the leading trace coefficients of the generators are k-linearly independent, length(im Phi)=s h. Indeed restrict to P^b with b=2m-e(h−1)≥m+1 and reduce the characters modulo tC. On P^b/P^(b+1) the resulting maps are nonzero scalar-identical multiples (via multiplication in the residue field) of the respective leading trace forms: multiply by t^(h−1) to return to the universal trace jump at layer -d−1. Independence makes the map onto (C/tC)^s surjective. Nakayama gives im Phi=C^s. For a pair this holds whenever the two projective trace coefficients are distinct. Their projective classes are intrinsic because changing a trace generator multiplies by an R-unit, whose residue lies in k* for m≥1.

## Exact two-level fixture

Take e≥3, f=2, m=1. Then h=1 and there is no leading trace jump. For every projective coefficient c and isotropic midpoint line W, there are q distinct orders: the trace restriction is fixed projectively on P²/P³, and there is one free k-valued extension to the line W. A midpoint line fixes c uniquely because the linear trace equation on c is one nonzero equation in dimension two. In odd characteristic, the (q+1)/2 metabolic projective coefficients each have exactly two isotropic lines. In characteristic two every projective coefficient has exactly one. These claims follow from the elementary split versus anisotropic binary trace form (or Gauss's residue census). For any two distinct orders within one coefficient class the distance is exactly 1: if lines coincide, they are distinct kernels with codimension one; if lines differ, their common domain is P², on which the projective character agrees. For distinct coefficient classes the lines differ and the character price saturates, so the distance is 2.

Thus one gets (q+1)/2 clusters of size 2q in odd characteristic, and q+1 clusters of size q in characteristic two, including genuine lift variation *inside* a projective class. This is a local metric, not a global descent theorem.
