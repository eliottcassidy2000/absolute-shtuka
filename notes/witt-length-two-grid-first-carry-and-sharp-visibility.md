# Witt length two: the first carry changes the grid detection threshold

## Source seam

[Complement shear](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/2202f6b698244e2f2cff30b75e00edfbff99a5de/Edition/P/Elimination/W/WittAdditionComplementShear.lean#L69-L115) obtains its coefficients from Witt derivatives supported on the complement of a closed coordinate set. The [closed-support power bound](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/2202f6b698244e2f2cff30b75e00edfbff99a5de/Edition/P/Elimination/W/WeightedEliminationForWittShears.lean#L45-L89) keeps the derivative ideal and the per-level weights. The [single-coordinate removal](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/2202f6b698244e2f2cff30b75e00edfbff99a5de/Edition/P/Elimination/S/SingleHigherWittCoordinateElimination.lean#L42-L81) then uses a prime-ideal argument and support, not preservation of ordinary grid jets. The calculation below tests why that distinction is needed. It is not a claim that the source has only two coordinates or that it uses our chart.

Archive breadth: [Witt derivative component profile](https://github.com/eliottcassidy2000/abstract-structures/blob/6a0f9eab86763b99a137249ea9eef88d1c902878/abstract-concepts/witt-derivative-component-profile.md) motivates keeping the point index in the jet matrix; [Witt digit cutoff vs named phase certificate](https://github.com/eliottcassidy2000/translations/blob/4b11fa1baf5634f6a1ddf3ee62ac821738af3cb5/absolute-shtuka/witt-digit-cutoff-and-sierpinski-phase-certificates.md) distinguishes point equality from a preserved witness; [the split Tate archive](https://github.com/eliottcassidy2000/each-problem/blob/594adfc908b68424e69cac5e9e20a6d0b802b8fc/absolute-shtuka/README.md) distinguishes a tame observer from a thicker digit test; [the 132 replay entry](https://github.com/eliottcassidy2000/numerology/blob/eb1df4f8ddd637deedef9f5cba9c642b8e94f6b3/132/witt-replay-and-paley-restricted-sum.md) warns not to confuse the number of finite checks with rank. Here both rank and the first blind degree are computed separately.

## Address-preserving chart: existence but not filtered equivalence

Use length-two p-typical Witt coordinates over a characteristic-p field and normalized weights (1,p). The two ghost addition equations, before reducing coefficients, give
```
(a,b)+(u,v) = (a+u, b+v+C(a,u)),
C(a,u) = −Σ_{1≤j<p} [binom(p,j)/p] a^{p-j}u^j.
```
In particular the coefficient of u is −a^(p−1). For finite distinct first-coordinate centers S and finite jet threshold θ≥0, choose r=floor θ+1. The Chinese remainder theorem on the pairwise coprime ideals (x−a)^r gives a polynomial H of degree <r|S| with H(a+u)≡C(a,u) mod u^r at every a∈S. Its value at each center is zero. In the triangular chart z=y−H(x), the translated input is (a+u,b+v) modulo u^r, so every read of weighted index ≤θ is identical to an ordinary jet of the corresponding transformed polynomial. This is an exact chart for the **tests**. It need not preserve the degree filtration on the polynomials being tested.

At first order (θ=1), write G=∏(x−a), so any address-preserving H is G A. The derivative condition at a is G′(a)A(a)=−a^(p−1); the degree-minimal A is the ordinary interpolation remainder (any other differs by a multiple of G). For S=F_p, G=x^p−x and G′=−1, so the least degree of H is 2p−1 and a minimizer is (x^p−x)x^(p−1). For S=F_p^×, G=x^(p−1)−1 and G′(a)=−a^(−1), so A=x as a function on S. For p>2 the least degree is p, while for p=2 the single value has constant representative A=1 and the least degree is 1. Hence over every p the full-grid first-order chart costs degree 2p−1>p. Dropping the zero residue permits a chart within the weight of y. These exact costs refer to triangular charts fixing the centers, not arbitrary changes of variables.

## First invisible polynomial on the line of Witt centers

Test the constant and u-linear coefficients at every center (a,0), a∈F_p. For the ordinary rectangular rule y already vanishes in both tests (and no nonzero polynomial of weighted degree below p passes). With Witt translation, the exact least invisible weighted degree is **p+1**.

If weighted degree is at most p, F=A(x)+c y. Constant tests give A=λG; the first-order tests are −λ−c a^(p−1)=0 for all a, forcing λ=c=0 by comparing a=0 and a=1. For degree p+1 the nonzero F=x(y−G) passes: its ordinary ∂/∂x at (a,0) is a, and its Witt carry term is −a·a^(p−1)=−a^p. The sum vanishes. This proves the sharp degree even though the least chart correction itself has degree 2p−1. Exact rank replay over all eleven primes 2 through 31 at cutoffs p−1,p,p+1 agrees. At the final cutoff the kernel dimension is one for p>2 and two at p=2 in the replay.

## Parallel prime-array check

The same warning applies to transporting a binary Gilbreath address to a second-bit jet: for nonnegative x=a+2A and y=b+2B modulo 4, the high bit of |x−y| is A⊕B⊕((1−a)b)⊕((a⊕b)[x<y]). An actual comparison uses (11,13,17,19), whose half-gaps are (1,2,1): the two pair orders give the same absolute difference 1 and different borrow bits before the order correction. This local check justifies retaining order at the lift; it neither gives a mixing estimate nor a bound on long runs.

Next source question: how much of the degree increase can disappear after taking a target ideal or a supported power in the actual complement theorem? The line calculation says not to infer preservation merely from a successful coordinate chart.
