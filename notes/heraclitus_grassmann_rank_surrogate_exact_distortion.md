# Exact distortion of a rank-metric surrogate on the full Grassmann alphabet

The [six-fixture result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7e6f1bcbeab3ba3b40ba6fe9c7eff1e70f770b0c/notes/frobenius-six-fixture-sharp-spectral-distortion-and-log-probes.md) allows a constant-loss squared-Hilbert surrogate on one finite alphabet. If the alphabet is **all** r-planes over F_q in ambient dimension N, the best noncontracting distortion into either squared Hilbert distances or nonnegative weighted cuts is exactly
```
D(q,d) = d(1−q^(−1))/(1−q^(−d)),   d=min(r,N−r)>0.
```
In particular it grows linearly in d for fixed q. A uniform pointwise surrogate cannot extend the six-fixture method to all ranks at bounded loss. This does **not** rule out logarithmic Frobenius probes by a different argument or on a single orbit. At fixed chart rank the same line cuts do supply a universal surrogate with the stated dimension-free bound.

We use half the rank distance on equal-rank spaces, δ(U,V)=r−dim(U∩V); rescaling does not change distortion. Duality reduces to 1≤r≤N/2. This is the squared-distance version of the neighboring-versus-diametral energy method of [Vallentin](https://arxiv.org/abs/math/0509716); the opposite-pair spectrum agrees with [Lv–Wang](https://arxiv.org/abs/1105.2673). The matched cut upper bound and its application to the Frobenius alphabet are explicit here; no new general theorem about optimal embeddings of arbitrary distance-regular graphs is claimed.

## Upper bound: just rational-line incidence

Write [a]=(q^a−1)/(q−1). For each F_q-line L read b_L(U)=1 if L≤U and 0 otherwise. Then
```
Σ_L |b_L(U)−b_L(V)| = 2([r]−[r−δ]).
```
This is both a cut metric and the squared distance of the incidence vectors. Rescale it so that opposite r-planes are exactly r apart. At distance j the resulting value is r(1−q^(−j))/(1−q^(−r)). The ratio to j decreases with j because the successive increments of 1−q^(−j) decrease. Hence it is noncontracting with maximum ratio D(q,r) at j=1. The lines must be named; a count of lines, identical in all r-planes, contains no distance information.

## Lower bound: the two extremal energies use the same incidence eigenspace

Let P₁ and P_r be the normalized adjacency operators averaging over δ=1 and δ=r, respectively. For j=0,…,r let V_j be the real span of the functions f_S(U)=1_{S≤U} for j-planes S. These form an increasing filtration from the constants to the whole function space (sum the f_S over j-planes containing a fixed (j−1)-plane). Write E_j=V_j∩V_(j−1)^⊥. Both operators preserve the filtration, and the indicated top coefficients give scalar actions on E_j by self-adjointness.

* Neighbors: if dim(S∩U)=j, a neighbor containing S is determined by a hyperplane of U through S and one of q[N−r] extensions. If the intersection has dimension j−1, the hyperplane must contain it and the extension is forced. At smaller intersection dimensions there are none. Thus the unnormalized action on f_S, modulo V_(j−1), is multiplication by
```
q[N−r][r−j] − [r−j+1][j] = q^(j+1)[r−j][N−r−j] − [j].
```
The normalization is q[r][N−r]. These eigenvalues strictly decrease over j, since placing one fewer dimension into both q-integers more than offsets the extra factor q. Call the largest nontrivial normalized eigenvalue λ₁, on E₁.
* Opposite pairs: write a disjoint plane as a graph over an r-subspace of F_q^N/U. It contains S only if S∩U=0, its image contains the projected S, and the graph agrees with the prescribed lift on that j-subspace. So the value of P_r f_S is
```
q^(−rj) · Gaussian(N−r−j,r−j)/Gaussian(N−r,r) · 1_{S∩U=0}.
```
Subspace Möbius inversion, equivalently evaluating the finite q-binomial product at 1, replaces the indicator by Σ_(T≤S∩U) (−1)^dimT q^binom(dimT,2). Its top term therefore gives the eigenvalue (−1)^j q^(binom(j,2)−rj) times the displayed Gaussian ratio. Its magnitude decreases with j, since the successive ratio is q^(j−r)[r−j]/[N−r−j]. Thus the smallest normalized eigenvalue λ_r is also on E₁, at j=1.

For a squared-Hilbert kernel K(U,V)=‖F(U)−F(V)‖², center each coordinate of F and sum the two operator energy identities. Constants contribute nothing. Since P₁ has nonconstant spectrum at most λ₁ and P_r has nonconstant spectrum at least λ_r,
```
mean_(δ=r) K ≤ [(1−λ_r)/(1−λ₁)] · mean_(δ=1) K .
```
Each line incidence coordinate minus its mean lies in E₁, so the ratio is attained by the incidence kernel. Its direct counts give ratio (1−q^(−r))/(1−q^(−1)). Noncontraction gives mean_(δ=r)K≥r, while distortion D gives mean_(δ=1)K≤D. This proves the claimed lower bound. Weighted binary cuts are squared Hilbert distances, so their lower bound is the same. If equality holds, every centered scalar coordinate of any optimal Hilbert realization belongs to E₁, by the strict neighbor spectral inequality beyond E₁.

## Consequence for the phase-shift diagnostic

Use the same cyclic conjugate-column frame as in the six-fixture proof, but permit arbitrary rational r-planes in each block. The line representation is fixed on the alphabet before the word is chosen. Averaging over the same O(log n) bank of shifts compares full squared-Hilbert displacement to twice the bank mean; the rank-median estimate then gives factor 2D(q,d) for this generalized fixed-rank block alphabet. The growing D is a rigorous obstruction to using **any** single pointwise squared-Hilbert or cut surrogate whose bound is uniform in chart rank. The repaired object, the mixed-rank transport maps, and any across-prime compatibility are outside this comparison. For instance, all planes over F₂ in ambient dimension at least four have exact distortion 4/3 even though the chosen six-plane subset needs only 8/7.

Finite check: enumerated every ordered pair for Gr(2,4) and Gr(2,5) over F₂ and Gr(2,4) over F₃, totaling 42,150 pairs, and checked both valencies, the incidence counts, and the two extremal energies. The lower bound for arbitrary ranks is the filtration argument, not extrapolation from these boards.

## Exactly which binary cuts can appear in an optimum

A nonconstant cut term of positive weight in any attaining weighted-cut solution must be a Boolean function of degree one on the Grassmann scheme, meaning its indicator belongs to V₁ (equivalently its centered indicator lies in E₁). Indeed the Hilbert realization with one coordinate per weighted bit has equality in both energy bounds, so each bit meets the E₁ condition separately. Conversely every such cut occurs in some optimum: average its cut kernel under GL(N,q). The action on projective lines is doubly transitive, so the centered real permutation representation on lines is irreducible and its commuting algebra consists of scalars. The centered incidence map to E₁ is nonzero and onto, transferring that property. The averaged centered Gram form of the cut is thus proportional to that of the line-incidence representation. Its normalization is optimal, and the original cut occurs with positive weight in the average. This is a criterion for appearing in an optimum, not an assertion that every arbitrary weighting is optimal.

These are precisely the Boolean degree-one/Cameron–Liebler cuts studied by [Filmus–Ihringer](https://arxiv.org/abs/1801.06034) and [Ihringer's high-dimensional classification](https://arxiv.org/abs/2312.03975). Their classifications can therefore restrict the permitted individual reads in an optimal weighted-cut dictionary. This uses a classification only to name possible reads, not to prove the distortion formula.
