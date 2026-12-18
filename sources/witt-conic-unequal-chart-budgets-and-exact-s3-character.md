# Unequal transported Witt budgets and the full S₃ character

Work in the generated weight-115 algebra F₅[g,a,b] of the [shared-cap conic calculation](https://github.com/eliottcassidy2000/math/blob/9334c8930c5a6a02fd403845dcfd8b593184c789/research/witt-order75-conic-full-shared-cap-hilbert-function.md). Its smooth invariant conic is Q=(g+a+b)²−(a²−ab+b²)=0. The six slot tests give three distinct marked points on that conic; each of the two readings at a point measures the same weighted local order.

## Unequal caps

Set the cap at point i equal to 76m+d_i in homogeneous degree m. If the two readings at one point have different caps, take d_i to be the smaller excess. The exact dimension is
```
sum over t=m,m−2,…≥0 of max(0, 2t+1 − sum_i max(0,t−d_i)).
```
To see this, restrict to the conic and require a binary section of degree 2m to have multiplicity at least n_i=max(0,m−d_i) at the i-th point. Any such section lifts: pair its roots over the algebraic closure and lift each pair to its secant, or its tangent if repeated. These lines have weighted order exactly their intersection multiplicity at each marked point. Scalar extension preserves rank, so the restriction map is onto over F₅ too. The kernel is Q times the degree m−2 space with the *same* excess vector, as Q costs exactly 152 in each reading. Iterate. The argument does not require nonnegative or equal excesses.

For instance, at m=3, excesses (0,0,1) leave one direction, whereas (0,1,1) leave two. Raising only two point budgets therefore does not reproduce the fully symmetric cap-one space, which has dimension four.

## Character with all three excesses equal

In the symmetric case d_i=d, put n=max(0,t−d), N=2t−3n in each term of the preceding sum. Discard terms with N<0. The space is, as an S₃-module, the direct sum of
```
sign^n ⊗ Sym^N(Standard)
```
over the remaining t. In particular the contributions to multiplicities of (trivial,sign,standard) are
```
((N+1+3T+2J)/6, (N+1−3T+2J)/6, (N+1−J)/3)
T = 1 if N is even, otherwise 0;
J = 1, −1, 0 for N mod 3 equal to 0, 1, 2 respectively.
```

Here is the linearization check. Identify the rational conic with P¹ and mark 0,1,∞. The projective action is the unique Möbius permutation of those three points, so it is the projectivization of the usual two-dimensional standard S₃ action on coordinates (u,v), with swaps u↔v and (u,v)↦(u−v,−v). Their action on the three plane linears is Sym²(Standard): the Veronese action has the same projective linearization, and the potential sign twist is excluded because the plane linears have the invariant g+a+b (whereas sign⊗Sym²(Standard) has no invariant). The binary equation uv(u−v) of the three marked points transforms by sign. Thus the restriction layer is precisely sign^n⊗Sym^N(Standard). Division by Q introduces no twist because Q is invariant. All the exact sequences split as representations since 5 does not divide 6.

For the character formula, a transposition on Sym^N has eigenvalues coming from (+1,−1), giving trace 1 for even N and 0 for odd N. The sign twist leaves this trace unchanged because N and n have the same parity. A three-cycle comes from eigenvalues ζ,ζ², giving the listed period-three trace and no sign twist. These character calculations give actual integer multiplicities (the representation lifts from the standard characteristic-zero model, with semisimple reduction in characteristic five).

At m=3,d=1 the four-dimensional space is **two trivial lines plus one standard copy**: the cubic orbit product supplies the extra invariant line, while Q carries up the three plane linears. At m=4,d=2 the ten-dimensional space is **three trivial lines, one sign line, and three standard copies**. These are exact chart-budget symmetry statements inside the generated polynomial algebra, not a claim about the full Witt space or global descent.

The independent use of local run marks in the [Gilbreath wheel phase census](https://github.com/eliottcassidy2000/math/blob/59deaf0651e2874de1f27f101af88eeb4ce40cef/research/gilbreath-binary-plateau-typical-wheel-rate-and-depth21-optima.md) suggests a useful distinction here: the number of available witnesses is one datum; their symmetry type is another.
