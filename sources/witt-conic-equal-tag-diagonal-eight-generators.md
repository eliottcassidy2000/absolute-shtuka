# Eight generators for the equal-tag Witt conic algebra

The [independently tagged algebra](https://github.com/eliottcassidy2000/math/blob/0d28f63a6622ebc9249d7dd17e7b622dd3636d78/research/witt-conic-marked-algebra-sharp-nineteen-generators.md) has nineteen minimal generators. Its equal-tag diagonal has **exactly eight**. This is the two-graded algebra R whose piece R_(m,n) consists of degree-m plane forms with tangent-weight order ≥n at all three points of the marked conic, tagged by n≥0. It is still the weight-115 generated Witt model.

Use bidegrees (plane degree, tag). The generators are:

* Three independent plane lines at (1,0).
* Three at (2,1): Q with tag 1, and lifts of the two independent binary sections of degree four that vanish at the three marked points.
* Q with tag 2 at (2,2).
* One element at (3,2): the product of the three pairwise chords, with tag 2.

Here Q is the conic equation. These choices are over F5. Indeed its marked points are rational and the smooth conic with a rational point has a binary parametrization over F5. The three pairwise chords have each marked point on exactly two factors.

**Proof of generation.** Modulo the kernel of restriction to the conic, the component (m,n) is D^n times the degree-(2m−3n) binary forms, where D is a binary cubic with the three marked roots. This uses the [chord lift](https://github.com/eliottcassidy2000/math/blob/9334c8930c5a6a02fd403845dcfd8b593184c789/research/witt-order75-conic-full-shared-cap-hilbert-function.md). For n even, use the (3,2) element n/2 times and multiply by binary quadratics (restrictions of plane lines). These products span the required even-degree binary forms. For n odd, use one of the (2,1) lifts in addition; their restrictions D times a binary linear basis, together with the quadratics, span all the required odd-degree forms. Negative residual degree means there is no restriction. In the kernel divide by Q, which lowers the plane degree by 2 and the tag by min(n,2). This is the same exact kernel argument as for independent tags, and induction uses the indicated Q in tag 1 or 2. In tag zero Q is already a product sum in the lines.

**Minimality.** At degree one only tag zero is nonzero. Thus every element in the three-dimensional (2,1) space and one-dimensional (2,2) space is indecomposable, as are the three lines at (1,0). At (3,2) every decomposable element is Q with tag 2 times a line (degree one has only tag zero), so has zero restriction. The chord product has nonzero restriction and forces one additional generator. The total is eight. The resulting proof handles all tags, not merely the least cap in each degree.
