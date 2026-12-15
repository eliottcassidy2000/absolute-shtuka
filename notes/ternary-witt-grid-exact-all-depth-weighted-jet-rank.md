# Exact ternary Witt grid rank at every jet depth

Where the [dyadic result](https://github.com/eliottcassidy2000/math/blob/80ab636c44b4035594de6fdf1b3d1d0e4cb8ca37/research/witt-grid-dyadic-jet-rank-all-depths.md) saturates at r, the analogous ternary grid saturates at **r+3 for every r≥3**. Ordinary head jets at the same three centers instead saturate at 3r−1. This is a finite selected-jet calculation, not the [Smith chart theorem for moving full jets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e2122a49611f3529cfea57dca9870229a231927e/notes/heraclitus-mixed-precision-witt-shear-grid-filtered-rank-20261215.md).

## Three polynomial branches

Over F₃ give X,Y weights 1,3. Translate each marked center (a,0), a∈{0,1,−1}, along a Witt vector with head parameter u and higher increment 0. The length-two ghost addition formula gives X=a+u and Y=−a²u−a u². Thus the three branch polynomials for Y are 0 and P_±(X)=X∓X², with labels ±1. Read the first r coefficients in u on each branch. The branch equation Y(Y−P_+)(Y−P_−)=0 is monic in Y and all its tails have strictly smaller weighted degree than 9. It gives a unique finite-weight normal representative A(X)+YB(X)+Y²C(X) on the three untruncated branches. Below degree D the individual bounds are D,D−3,D−6, respectively. This also explains why the denominator-free normal form should be separated from the finite jet evaluation rank.

For r≥3 define L(D)=Σ_(j=0)^2 max(0,D−3j+1). The exact rank is L(D) for D≤r+1, 3r−1 at D=r+2, and 3r for D≥r+3. For r=1,2 the first full ranks occur at weights 2,4. Direct matrix replay agrees with the first full-rank cutoff at all r=1,…,35.

## The one-dimensional defect at weight r+2

Put s=r−1≥2 and ε=(−1)^s. A kernel element at D=r+2 has A=c X^r(X²−1), since A must vanish to order r at zero and vanish at ±1. Define B'=B+XC and C'=X²C. On the two nonzero branches the output is A+P_± U_± with U_±=B'∓C'. Here deg U_±≤s and the difference U_+−U_− must have coefficient zero at X⁰,X¹,X^s. Those are exactly the conditions for C' to be divisible by X² and have degree ≤s−1; the average gives B', since 2 is a unit.

Vanishing to order r reduces to U_±≡−A/P_± mod (X∓1)^s. All possibilities of degree at most s are
```
U_+ =  c X^s(X+1) + (X−1)^s(λ−cX)
U_− = −c X^s(X−1) + (X+1)^s(μ+cX).
```
The three difference conditions are λ=μ, ελ=μ, and (ε+1)c+s(ελ+μ)=0. If s is odd these force λ=μ=0 and leave c free. If s is even they leave one parameter λ=μ with c=−sλ. Every nonzero resulting normal representative has weighted degree r+2: when c≠0 its A has that degree, and when s is even and 3 divides s, c=0 but B' has nonzero degree-s coefficient λ while XC has degree <s. So smaller weights have no kernel in the normal space. Its dimension at D=r+2 is 3r, hence the rank is exactly 3r−1.

## The missing direction at r+3

For arbitrary target jets first choose A₀ of degree ≤r+1 matching the entire jet on the zero branch and the constant coefficients at ±1, by ordinary CRT. On the ± branches, divide the residual read by P_±, which has a simple zero at its own center. This prescribes U_± modulo (X∓1)^s. Choose representatives of degree ≤r by adding (X−1)^s(λ+bX), (X+1)^s(μ+dX). To recover B,C we now need vanishing of the three difference coefficients X⁰,X¹,X^r. For these four free constants the coefficients are ελ−μ, εb−d−s(ελ+μ), and b−d, respectively. They have rank three unless ε=1 and s=0 in the field. In that exceptional case the linear and high corrections coincide. Use the additional allowed A adjustment X^r(X²−1), which leaves the initial r+2 conditions unchanged. After division its two contributions differ by a nonzero multiple of X^r and have zero linear coefficient (r≥3). It supplies the missing direction, so all 3r target coordinates are attainable.

For r=1 use univariate interpolation. For r=2 and D≤3, no nonzero kernel is possible: A must be divisible by X²(X²−1), and after A=0 a constant B is read at either nonzero center. At D=4 the two missing nonconstant branch directions after choosing A₀ are independently supplied by Y and X²(X²−1), since their first derivatives on the ± branches are proportional to (1,1) and (1,−1).

## Archive intersection and source boundary

- [Fixed-center versus moving Smith grids](https://github.com/eliottcassidy2000/translations/blob/53270f5f2e6aad9fd368573e78172af20ffab2fb/absolute-shtuka/witt-affine-congruence-grid-filtered-rank.md) suggested keeping labels and truncations while changing only the polynomial normal form.
- The [weighted staircase translation](https://github.com/eliottcassidy2000/translations/commit/c88b31a98d24f18a5fdb5234680259f8a0c1acf6) and [staircase problem routes](https://github.com/eliottcassidy2000/each-problem/commit/bbbbd3e3e55ce139f8f2fe85f7dcab108ff71806) separate nominal normal-form size from the later read. Here that distinction is the one-dimensional kernel in a square readout.
- The [staircase numerology index](https://github.com/eliottcassidy2000/numerology/blob/27c633e56d99215cdf42f2d5d7fdc73da60460e9/8/README.md) is an independent organizational prompt, not evidence for the rank. The [first carry proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/151dc0a9423d5f1ad18b64d427b3e51b22961a40/notes/witt-length-two-grid-first-carry-and-sharp-visibility.md) pins the connection to the actual Witt formulas and the Lean complement shear.

The peer fixed-integral-basis result concerns heights on a chosen arithmetic carrier. The exact ranks above do not imply a height bound or a transport across primes. The next test is whether any marked subquotient of the actual remainder/norm pipeline realizes this explicit rank defect, instead of merely having the same number of basis states.
