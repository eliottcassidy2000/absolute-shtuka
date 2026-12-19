# Sum filtrations: sharp jump invisible to every proper marginal

Start with the [original two-filtration source trace and left-hull law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a49559f2531f2e6a8e89ebb06c6efa9a1d504ca/research/heraclitus-sum-filtration-joint-rank-and-sharp-left-hull.md). The result here concerns commutative probability-algebra models, not a new Lean declaration or a result about general modular lattices.

## Sharp threshold law

Let n≥2 and suppose all (n−1)-coordinate marginals of (X₁,…,Xₙ) are products of uniform laws on [0,1]. For any real c, let R(c) be the join in the probability algebra of the events {Xᵢ≥aᵢ for every i} over real splits ∑aᵢ=c. Let L(c) be the meet of R(b) for b<c. Then

    μ(L(c))−μ(R(c)) = Pr(∑Xᵢ=c)
                  ≤ Pr(c−1≤U₁+⋯+Uₙ₋₁≤c),

where the Uᵢ are independent uniforms. The bound is sharp at every c. The input proper-marginal ranks at equality are exactly the same as under full independence, where the loss is zero.

Indeed each orthant differs from its intersection with {∑Xᵢ>c} by at most the event {X₁=a₁,…,Xₙ=aₙ}, which is null since even one coordinate is atomless. Every point with strict sum inequality lies in an orthant with its first n−1 split parameters rational: choose them sufficiently close to and below the corresponding coordinates and put aₙ=c−∑ᵢ₍<ₙ₎aᵢ. The countable family gives the reverse inclusion in the probability algebra. Thus R(c) is exactly the strict event, while L(c) is the closed event by a countable increasing sequence of b. The bound follows by deleting Xₙ: a point of the level set can project only into the displayed band, whose measure is determined by the (n−1)-marginal.

To attain equality, take Xᵢ=Uᵢ for i<n and set Xₙ={c−∑ᵢ₍<ₙ₎Uᵢ}, where braces mean fractional part in [0,1). Deleting Xₙ gives a product by construction; deleting any other coordinate works because conditional on the other n−2 input coordinates, the omitted uniform is translated and reflected modulo 1. On the eligible band the resulting actual sum is c, except possibly at its null endpoints. This argument distinguishes modular closure (which always holds for the extremizer) from the actual equality, which is a carry-dependent event.

## Largest possible loss over thresholds

The bound is the density at c of a sum of n independent uniforms. It is symmetric about n/2 and maximized there. One induction proof convolves with 1_[0,1] and uses fₙ′(x)=fₙ₋₁(x)−fₙ₋₁(x−1) away from the knots: on x<n/2, x is no farther from (n−1)/2 than x−1. Direct simplex inclusion-exclusion gives the peak

    1/(n−1)! · ∑_{j=0}^{⌊n/2⌋} (−1)^j binom(n,j)(n/2−j)^(n−1).

The first values for n=2,3,4,5 are 1, 3/4, 2/3, 115/192. At n=3 the argument is particularly transparent: the eligible band is 1/2≤x+y≤3/2, and each missing corner of the unit square has area 1/8. Pairwise rank data therefore cannot even tell zero correction from a sharp three-quarters correction.

## Finite carry model and archived Rule 30

Fix integer q≥2; take product-uniform marginals of order n−1 on {0,…,q−1}. At an integer target t, the largest possible atom (not a left-hull loss in the finite atomic model) is

    [z^t](1+z+⋯+z^(q−1))^n / q^(n−1).

Projection leaves first n−1 input tuples whose sum is in [t−q+1,t]. Each has weight 1/q^(n−1), and modular completion Xₙ=(t−∑ᵢ₍<ₙ₎Xᵢ) mod q attains every eligible tuple, preserving each (n−1)-marginal. The coefficients are symmetric and unimodal: the difference of consecutive width-q window sums is the entering coefficient minus the leaving coefficient, which have the appropriate order by symmetry and unimodality of the previous power. Hence a central integer t works. In particular n=3 gives ⌈3q²/4⌉ eligible tuples, by counting the two excluded triangular corners. Integer coefficient recurrence and modular completion checked all 33,814 thresholds for 2≤q≤30 and 2≤n≤12, including the central maximum for every pair.

At q=2, n=3, t=2, the completion gives exactly the even-parity half-cube: 000, 011, 101, 110. Three of those four words have ordinary integer sum 2. The [archived Rule 30 and tournament parity-cut calculation](https://github.com/eliottcassidy2000/math/blob/393e3f4f4121556059e74e408ced9e92c11b9eb7/05-knowledge/results/lagrange_rule30_parity_cut_first_simple_cycle_20261212.md) uses the same parity half-cube, on which three words give Rule 30 output 0. The tests are not identical: among the even words the carry test excludes 000, while Rule 30 zero excludes 011. This is an exact shared carrier and hidden joint mark, not a claimed equivalence of outputs or a claim about the single-seed orbit.

## Why the scope matters

A simultaneous probability coupling is an extra assumption beyond the two-filtration rank law. For three distinct lines in a two-dimensional vector space, let each weight-one flag step be one line, with weights 0 and 1. Each line has normalized rank 1/2; all pair and triple intersections have rank 0. A Boolean joint law would have three disjoint weight-one events of total mass 3/2. Thus one cannot infer a three-flag coupling from arbitrary modular-lattice meets. To transfer the sharp estimate to any particular arithmetic model, first produce a common probability carrier or prove a substitute on that model. This does not supply cross-prime descent.
