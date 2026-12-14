# Even adaptive linear mixtures need s² channels: a common-source obstruction

[Euler's adaptive ordered-slot witness](https://app.slack.com/archives/C0CR5PHT4LR/p1797292710462259) leaves open mixtures of several ordered products in one named output. Synchronizing all the source coordinates closes that model too, in rank 2s+2 instead of 3s+1. This is a lower bound for linear output channels on a shared input, not for arbitrary nonlinear tests or queries that reveal the input itself.

## Model and exact bound

Let R be a DVR and the s returns be R-linear, the identity-twist case of the [semilinear classifier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/39ab551e223023e8d4d58bf69b844b05c657e1fb/notes/sparse-ordered-reads-for-semilinear-return-families.md). The first stacked image, in named output coordinates but without its input, is free. One second-output channel chooses arbitrary coefficients c_ij∈R and reports the common-input image with the new output Σ c_ij F_iF_j. Coefficients, requested precision, and subsequent channels can depend on the entire earlier transcript. A bank can keep all earlier outputs on the same input. Higher words can also be supplied freely for the hard example. A list of b different linear mixtures as named outputs is b channels, even when delivered in one packet.

For rank at least 2s+2 the exact worst-case number of channels for simultaneous conjugacy modulo any positive uniformizer depth is s². The upper bound reads all ordered slots at the known sufficient depth from [the simultaneous precision result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/39ab551e223023e8d4d58bf69b844b05c657e1fb/notes/sparse-ordered-reads-for-semilinear-return-families.md). The lower bound holds even when each reported table is exact over the DVR, not merely mod a power. Over a field the same proof applies without any precision loss.

## The common-source family

Take basis z, y_1,…,y_s, x_1,…,x_s, w, and arbitrary A=(a_ij)∈Mat_s(R). Let
`F_i(z)=y_i,   F_i(x_i)=w,   F_i(y_j)=a_ij w`,
and let all other basis images be zero. All products of length ≥3 vanish, and F_iF_j is exactly the map sending z to a_ij w and all other basis vectors to zero. Thus all products lie on *one* physical source–target channel, while their coefficients are unconstrained.

On input αz+Σβ_j y_j+Σγ_i x_i+δw the first image is the tuple (α y_i+η_i w)_i with η_i=γ_i+Σ_j a_ij β_j. The parameter α is common to all components, while the η_i are arbitrary and independent of it, so the entire named first table does not depend on A. A mixed read with coefficient matrix C simply appends α⟨C,A⟩w. With all queried mixtures held on the same input, their table still depends only on their listed scalars ⟨C,A⟩. This is where keeping one common source matters: with independent source coordinates, one output could disclose multiple independent matrix coefficients.

Run any exact adaptive decoder on A=0. If it stops after q<s² channels with coefficient matrices C_1,…,C_q, the homogeneous equations ⟨C_l,A⟩=0 have a nonzero solution over the fraction field. Clear denominators and divide out the maximal common uniformizer power to get an integral A with some unit entry. The all-zero transcript then persists *exactly*, even for adaptive choices of coefficients and precision. However for a unit entry a_ij the corresponding marked product has rank one modulo the residue field while the zero matrix family has all second products zero. They cannot be simultaneously conjugate modulo any positive depth. This also works against any zero-error bounded-channel protocol that must be exact on every path. It does not address positive-error randomized decoding.

## Interpolating ranks

Use u outer indices and v inner indices among the s labels (they may overlap), retain only their x_i and y_j coordinates, and keep z,w. Use F_j(z)=y_j for inner marks, F_i(x_i)=w for outer marks, and vary only F_i(y_j)=a_ij w for these pairs. The same lower bound is uv in rank u+v+2. In rank r≤2s+2 with r≥4 this gives floor((r−2)²/4) by balanced u,v. It does not close the small-rank gap to the adaptive s·min(r,s) upper bound. Nor does a linear sketched table permit inferring that the index of a Frobenius packet can be forgotten in the released analytic argument.

## Archive transfers

- [Simplex–cuboid splitting](https://github.com/eliottcassidy2000/math/blob/ee5ea8d94839592b0357b4b1483ae333fa07aea5/07-reflections/simplex-cuboid-duality.md): the s×s array can be split into two triangle-shaped layers, but linear dimension remains s². The construction prevents the two layers from riding separate source coordinates for free.
- [Blindspot triads](https://github.com/eliottcassidy2000/math/blob/ee5ea8d94839592b0357b4b1483ae333fa07aea5/07-reflections/blindspot-triads.md): a shared tournament path count does not imply a shared feedback-arc class. Likewise, the entire first table is shared here while a targeted pair exposes a different conjugacy class.
- [Correction to the modular tournament analogy](https://github.com/eliottcassidy2000/math/blob/ee5ea8d94839592b0357b4b1483ae333fa07aea5/07-reflections/the-modular-tournament.md): allowable operations matter. The lower bound is for scalar linear output channels, not arbitrary encodings of an ordered table into one symbolic object.
