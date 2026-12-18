# Local recovery on tournament tilings: the exact dual seam

Two inputs suggest a concrete local-to-global test: [Kim–Kitaev–Ranard, Definition 3.5 and §7](https://arxiv.org/html/2611.39255v1) require an actual local recovery channel preserving a reference, not just compatible overlap data. [Kim, Theorems 1–3](https://hexagonmath.org/pdf/2612.03328v1) uses conditional mutual information (CMI) as the error of local gluing for quantum Gibbs states and controls it through locality. The model below is classical and binary; it transfers the recovery test, not the quantum locality theorem.

## Sharp exact theorem

Fix a reference orientation on a set of named tournament arcs. Represent reversal by a bit. Split the arc coordinates into A,B,C, with disjoint coordinate subspaces V_A,V_B,V_C, and sample uniformly from a nonempty affine solution space x₀+L. Put D=L^⊥ (the space of homogeneous check vectors). Write D_AB=D∩(V_A+V_B), and define D_BC,D_B similarly. In bits,
```
I(A:C|B) = dim [ D / (D_AB + D_BC) ].
```
In particular the right local repair is to keep A and the actual mark B, then sample C from its conditional distribution given B. This recovers the exact joint law iff the quotient vanishes. More strongly, if the dimension is r, the repair distribution has the same AB and BC marginals but misses the seam in precisely this sense:
```
TV(P_ABC, P_AB P_C|B) = 1 − 2^(-r).
```
The relaxed law is the maximum-entropy extension of the two panels.

**Proof.** A uniform affine projection onto U has entropy dim U−dim(D∩U). The CMI alternating sum yields dim D−dim D_AB−dim D_BC+dim D_B, and D_AB∩D_BC=D_B. To see the stronger statement, put D₀=D_AB+D_BC. A full assignment satisfies the checks of D₀ (with constants taken from x₀) exactly when its AB and BC restrictions are in their respective affine supports. Given any allowed B, the two marginal fibers have constant sizes and the repair samples them independently and uniformly. Therefore the repaired law is uniform on x₀+D₀^⊥. The target is uniform on an affine subset of relative size 2^(-r). The entropy maximum follows by H(A,C|B)≤H(A|B)+H(C|B), with equality for the repaired conditional product.

A smallest *three-coordinate* tournament example is the three marked chords of a four-vertex fixed Hamiltonian path. Impose a+b+c=0. Every pair is uniform, but with b fixed, c=a+b. The repair has r=1, CMI 1 bit and TV 1/2. The chord graph by itself does not distinguish this distribution from the unconstrained one by one- and two-coordinate marginals. Moving coordinates farther apart in a drawing does not remove the debt: decay requires a bound on the actual checks, not on spacing in the drawing.

## Exact soft seam

Choose r independent checks modulo D₀, and let their syndromes on the relaxed affine space have independent error probabilities ε_j instead of uniform syndromes. Sample uniformly within each syndrome fiber. All AB and BC marginals stay unchanged: on a fiber with AB fixed, the syndrome map is onto because a linear combination supported on AB would lie in D_AB⊆D₀. The same holds for BC. The repaired law is still uniform on the relaxed affine space. Relative entropy to it is the entropy deficit of the syndromes, so exactly
```
I(A:C|B)=sum_j (1−h₂(ε_j)).
```
For example a single parity of r' independent Bernoulli flip bits with mean sign ρ has mean sign ρ^r'; its resulting cost is 1−h₂((1−ρ^r')/2), asymptotically ρ^(2r')/(2 ln 2) for |ρ|<1 and long seams. This is one mechanism for decay across a collar, conditional on an actual independent-bit model. Non-independent syndromes instead cost r−H(S) exactly, with S the entire syndrome vector.

## Absolute-shtuka read

The [prime-power cycle test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4a36c1947f86dbd9034b963d92ac2ced3a7fefe8/sources/project-zeros-oriented-cubic-prime-power-cycle-tests.md) determines whether selected transport reports glue. This theorem asks the next question once they do: do the two local panels capture *all* joint constraints, or does a global constraint remain invisible to either separately? A trial arithmetic chart should supply a named filtration and a theorem controlling that quotient (or a soft syndrome entropy bound) under refinement and Frobenius. Pairwise moments and existence of a compatible finite chart do not supply that theorem. The [spherical tournament register](https://github.com/eliottcassidy2000/math/blob/93c00a4531176891a5a02fbc5bacd8c98b9be38a/research/weil-tournament-sheet-bit-integral-homology-and-local-refinement.md) gives a related reason to keep the sheet mark across seams. For Gilbreath the same distinction prevents substituting pairwise gap-count agreement for vanishing of the specific joint wall defect.
