# Independent replication returns to Chebyshev, with a finite-budget lattice correction

With one independent equal-variance read at each of two sites, the [Gaussian design](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dc0bbf609f1baa4d33c750f88bdaf45f7271d8ab/research/artin-two-frequency-gaussian-optimal-design.md) sits strictly between determinant-optimal Jacobi nodes and worst-case Chebyshev nodes. With *replicable* independent reads the answer changes: Chebyshev nodes return, but each node has its own optimal quota. Integer quotas then impose a third-order variance correction, which moving the nodes can partially absorb.

Work in the high-frequency controlling-phase polynomial experiment from the [bounded-noise proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6aa50b31f62c281d26b14cf57117411b8422796a/research/artin-resonant-robust-frequency-design-chebyshev.md). A read at x∈(0,1] measures x^(p/2)Q(x) with independent mean-zero variance-one noise, and the target is the leading coefficient of Q of degree n−1. The other phase and low anchors are fixed in the resonant interpretation. In that interpretation take the high-frequency limit first for any finite design: this is the leading scalar variance after dividing out the last Ω power and the fixed physical moment vector. Denote by B the number of raw reads in the controlling phase.

## Continuous allocation and a lower bound against any sites

For n distinct sites let w_i be the signed leading-coefficient interpolation weights. With k_i repeated reads at site i the exact variance using the site averages is Σ w_i²/k_i. For positive real allocations k_i summing to B it is minimized by k_i=B|w_i|/Σ|w_j|, giving (Σ|w_i|)²/B. The sharp weighted monic Chebyshev bound from the bounded-noise proof minimizes Σ|w_i|, so the best sites are exactly the Chebyshev extrema with the quota proportional to the absolute weights.

Even allowing more than n sites cannot improve this leading constant. An unbiased linear estimate with one weight per raw read must extract 1 on the weighted monic minimax polynomial, whose magnitude is at most E_n everywhere. Cauchy–Schwarz bounds the sum of squared estimator weights below by 1/(B E_n²). At the Chebyshev sites, the proportional quotas attain equality whenever they are integers, and rounding attains it to leading order otherwise. For Gaussian shift noise this is also the usual unrestricted squared-error minimax bound by a diffuse prior in an identifiable linear model. We do not use a Gaussian assumption for the variance calculations.

## Sharp integer correction when there are exactly n sites

Let x⁰ be the Chebyshev bank, x_n⁰=1, S(x)=Σ|w_i(x)|, S₀=S(x⁰), and π(x)=|w(x)|/S(x). Write π⁰=π(x⁰), W=diag(1/π⁰_i), D for the derivative of π in the free n−1 site positions, and A for the Hessian of S² divided by 2S₀² at x⁰ in those positions. Then
```
V_B = S₀²/B + (S₀²/B³) min [δᵀ G δ] + O(B⁻⁴),
δ = k−Bπ⁰,  k∈Z^n, Σ k_i=B,
G = W − W D(A+Dᵀ W D)^(-1)Dᵀ W.
```
This is a nearest-lattice problem in the zero-sum hyperplane. Using fixed Chebyshev sites would instead use W itself. The optimization over sites is not claimed for the B^-3 coefficient if additional distinct sites are allowed.

Here is why the expansion is global over n-site designs. A common dilation of the nodes reduces all squared weights by the same factor, so the largest site is exactly 1. Each |w_i| is log-convex on the ordered chamber since its log is a sum of negative logarithms of positive coordinates and gaps. Their sum has strictly positive Hessian on free node positions (each own-coordinate term supplies curvature), and it diverges at zero or coincident nodes. The unique minimizer is x⁰ by the Chebyshev proof. Balanced rounding at x⁰ gives a competitor with excess O(B^-3). Cauchy–Schwarz plus positive Hessian force any optimizer's positions to be x⁰+O(B^-1). The exact identity
```
Σ w_i²/k_i − S(x)²/B = (S(x)²/B²) Σ (k_i−Bπ_i(x))²/k_i
```
then forces each quota displacement to be O(1). Put x=x⁰+y/B and k=Bπ⁰+δ. Uniform Taylor expansion for these bounded variables gives, after removing S₀²/B,
```
(S₀²/B³) [ yᵀ A y + (δ−Dy)ᵀ W(δ−Dy) ] + O(B^-4).
```
Minimize over y explicitly to get G above. It is positive definite because the expression before minimizing is a sum of two positive forms, and the first forces y=0 for a zero. Therefore a minimizing lattice vector in the stated formula is bounded, and its coordinates do give positive counts for large B. This proves matching upper and lower bounds.

## Two-site sine example

The sites are 1/4 and 1, S₀=4 and π⁰=(2/3,1/3). In the free x coordinate, A=8 and D=(-4/9,4/9). On δ=(d,−d) the frozen-site metric is (9/2)d², while G is (81/20)d². Thus if B is divisible by 3, variance 16/B is attained exactly. Otherwise the optimal n=2 design has variance
```
16/B + 36/(5 B³) + O(B^-4),
```
compared with 16/B + 8/B³ + O(B^-4) if the sites are frozen. The moving site retunes at order 1/B after the integer budget has chosen its nearest quota. This explains why “independent noise” is not by itself enough to choose a frequency design: one also has to say whether individual sites can be replicated and whether the sites can respond to their integer quotas.

Archive transfers: [the Artin finite mass-tick threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/746c1f8f76edbf02ac744415d0e0c4d5cb303e9c/research/artin-adaptive-bin-mass-lattice-sharp-retuning-threshold.md) keeps the count lattice; [the Mondrian typical minimum and arm rigidity](https://github.com/eliottcassidy2000/math/blob/5295933b6ebbff2a4c84d679577e8805e3fb324c/research/mondrian-two-panel-minimizer-arm-rigidity.md) forces each allocation from a shared budget; and the [paired frame marks](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) separate exact counts from continuously adjustable positions. Here their joint quadratic budget is the displayed Schur complement. No arithmetic observations are added to the Artin proof.