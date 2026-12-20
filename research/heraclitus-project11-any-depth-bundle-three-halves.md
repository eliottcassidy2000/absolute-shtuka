# Any-depth path bundles have common/separate cost at most 3/2

The [sharp theta factor 8/7](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cfe394840357c20aebdd04220c3465ec507f1179/research/lagrange-project11-theta-sharp-eight-sevenths-premium.md) is not universal in larger bundles of paths: [binary examples approach 4/3 while charging every digit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7cea6c1600eef6735d51fac4f02c323cc611dfda/research/euclid-project11-binary-many-level-four-thirds-family.md). Here is a uniform upper bound of **3/2** at *all* depths, for any residue family and any number of paths. It improves the general factor 2 for path bundles, with a certificate using at most two terminal choices. The remaining possible supremum lies in [4/3,3/2]; no claim of sharpness of the upper end is made.

## Two minimal winning classes suffice

Collapse each internally disjoint path to its total label and its minimum edge price. This uses proportional prices across levels: for a fixed terminal difference put the full residual on the cheapest edge of that path. The resulting lemma is purely about a sequence of nested partitions of weighted labels. It applies to any finite rooted residue tree, with nonnegative common layer weights. Normalize total label mass to 1, and let m_j be the largest class mass at layer j. The independent cost at that layer is 1−m_j. If a common terminal label is chosen, its layer-j match mass is the mass of its unique containing class. The m_j are nonincreasing because the partitions refine.

Collect **all** largest classes from every layer at which m_j>1/3. Their inclusion-minimal distinct members are disjoint by laminarity, and each has mass greater than one third, so there are at most two. For a class which persists across several layers, mark the deepest layer at which it is a largest class. Choose one terminal label inside each of these at most two minimal classes; mix the choices equally, or choose any label if there are no such classes. Every collected largest class contains at least one of the chosen labels.

The expected layer cost is at most 3/2 times that layer's independent cost, as follows.

* If m_j≤1/3, even cost 1 satisfies the assertion.
* If 1/3<m_j≤1/2, a largest class contains at least one chosen label, so the expected match mass is ≥m_j/2. Then 1−m_j/2≤(3/2)(1−m_j).
* If m_j>1/2, let C be the winning class. If C contains every chosen label there is no loss relative to the independent cost. Otherwise the other chosen label lies in a minimal winning class B disjoint from C: B cannot strictly contain C by minimality, and if B were contained in C its label would be in C as well. Its marked layer must be strictly later than j. If it were earlier or the same, then its mass would be ≥m_j>1/2 by monotonicity, impossible for a class disjoint from C. Therefore B lies inside the layer-j class of the other label, and the latter class has mass >1/3. In particular m_j<2/3. The expected match mass is at least m_j/2+1/6, which is ≥(3m_j−1)/2 for m_j≤2/3. This is precisely the required cost bound.

Multiply by the layer weights and sum. The cheaper of the two common choices costs at most their average, so the result is deterministic as well. The proof works independently of branching, repeated labels, common initial digits, or unpriced intermediate layers.

For a direct sanity check, tested the layer inequalities on 5,000 integer-weight binary trees of depths 1 through 5 (including cases with more than one maximal class). The proof uses laminarity and mass conservation, not the sample. It says nothing about general weighted hosts with interacting path bundles, and it is not integral descent for Project 11.
