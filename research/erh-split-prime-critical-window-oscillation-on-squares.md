# Critical reciprocal prime windows oscillate on perfect squares

Let L/Q be fixed Galois of degree n, and let lambda>1. Write

    D(x) = sum_{x<p<=x^lambda, p splits completely in L} 1/p - (log lambda)/n,
    w(x) = sqrt(x) log(x).

Then w(m²)D(m²) is unbounded in both directions as m tends to infinity under the rightmost-nonreal-zero hypothesis of Hathi–Lee, in particular under Dedekind GRH. For L=Q the statement is unconditional. At lambda=exp(n) this gives arbitrarily large square starts on both sides of unit reciprocal mass. Neither GRH nor a uniform field estimate is proved.

## 1. Both hard edges survive projection to the square mesh

Let q be the nearest perfect square to x. Then |q-x| <= (1+o(1))sqrt(x). The upper endpoints differ by at most (lambda+o(1)) x^(lambda-1/2). For any subset of the rational primes, let A be the mass between the two lower endpoints, and B the mass between the two upper endpoints, both taken nonnegative. The difference of the window masses is either B-A or A-B, not their sum.

Apply [Montgomery–Vaughan's Brun–Titchmarsh bound](https://doi.org/10.1112/S0025579300004708) with modulus 1, enlarging each edge interval to its stated length bound if needed. Counting primes in an interval of length H costs at most 2H/log H. In the lower strip each reciprocal is (1+o(1))/x and log H=(1/2+o(1))log x. In the upper strip each reciprocal is (1+o(1))/x^lambda and log H=(lambda-1/2+o(1))log x. Endpoint conventions change the mass by at most O(1/x). Consequently

    w(x) A <= 4+o(1),
    w(x) B <= 2lambda/(lambda-1/2)+o(1) <= 4+o(1),
    w(x) |D(q)-D(x)| <= 4+o(1).

The normalization ratios tend to 1, and a bounded perturbation cannot destroy an unbounded one-sided excursion. The same proof with a different constant works for any set of starts with distance O(sqrt(x)) to every sufficiently large x. No lower bound for primes in a short interval is used, and the constant 4 is an upper bound, not a sharpness claim.

## 2. Dilation telescoping transfers oscillations without a GRH error term

Set R(x)=sum_{p<=x,split}1/p-(log log x)/n-B_L, where B_L is chosen so R(x) tends to zero. The centered sums are Cauchy by the uniform two-endpoint bound from [the local analytic germ](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3a087f2b9c9761d1f28473172b98922d4a2c3ca0/research/erh-split-prime-window-logarithmic-error-from-local-analyticity.md); the prime ideal theorem is another route. For any fixed lambda>1,

    -R(x) = sum_{j>=0} D(x^(lambda^j)).

For large x the sum of 1/w(x^(lambda^j)) is O_lambda(1/w(x)); indeed the ratio of term j+1 to term j is at most lambda^(-1) x^(-(lambda-1)/2). Hence an eventual bound D(x)>=-C/w(x) would imply R(x)<=C'/w(x). The reverse bound on D would similarly imply a lower bound on R. Thus unbounded positive and negative w(x)R(x) imply unbounded negative and positive w(x)D(x), even when no useful pointwise estimate on the upper endpoint R(x^lambda) is available.

## 3. Transfer from the prime-ideal product

Let P_L(x) be the product of (1-1/Np)^(-1) over prime ideals with norm at most x. For all large x,

    log P_L(x) - log(e^gamma kappa_L log x)
      = n R(x) + O_L(1/w(x)).

For a split unramified p included up to x, the higher logarithmic powers contribute a convergent correction whose tail is O_L(1/(x log x)). An unramified p of residue degree f>=2 has no degree-one term and enters only at p^f; the omitted tail costs O_L(sum_{p>x^(1/f)}p^(-f))=O_L(x^(-1+1/f)/log x). This uses the elementary global prime upper bound and partial summation. The largest such cost is at f=2. The finitely many ramified factors only shift the constant once their norms are included. Match the constant by Mertens' product theorem and R(x)->0.

Since P_L(x)/(e^gamma kappa_L log x)->1, the normalized log error is the product error sqrt(x)(P_L(x)-e^gamma kappa_L log x) times a positive factor tending to 1/(e^gamma kappa_L). [Hathi–Lee, Theorem 1](https://arxiv.org/html/2112.02166v3) supplies the two unbounded excursions under its stated non-real rightmost zero hypothesis. Over Q use [Diamond–Pintz](https://doi.org/10.5802/jtnb.687) unconditionally. The bounded product-to-prime correction, the dilation identity and then the bounded rounding movement give the result in that order.

## 4. Off-line zeros and why the signs differ

The sign-sensitive [Landau argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7579f937e0ef704d845a1797c6ce12b7def50ca8/research/erh-split-prime-critical-window-one-sided-grh-perfect-squares.md) also gives a negative excursion unconditionally for every L: if GRH fails, even the weaker lower bound at scale log(x)/sqrt(x) fails at arbitrarily large squares for every choice of constant. If GRH holds, Sections 1–3 apply.

For the positive direction, suppose GRH fails but there is no real zero in (1/2,1). An eventual upper bound D(q)<=C/w(q) on squares transfers to real x by Section 1. Section 2 implies R(x)>=-C'/w(x). With a=log x the nonnegative tail g(a)=C''a exp(-a/2)+R(exp a) would then have a Laplace transform with abscissa greater than -1/2, because the off-line zeros give logarithmic singularities as in the cited Landau argument. The abscissa is at most zero by boundedness. At the real abscissa the transform is regular: at zero the pole cancels with the term from the logarithmic main term, and in (-1/2,0) there are no real zeros by hypothesis. This contradicts Landau's theorem for a nonnegative tail. Thus both normalized excursions on squares also follow in any field with no real zero in (1/2,1), irrespective of GRH. In the presence of a real zero this last proof stops: the sign of the logarithmic divergence forbids the eventually nonnegative tail with minus R, but not the tail with plus R.

## Scope of the square read

The [one-sided square GRH criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7579f937e0ef704d845a1797c6ce12b7def50ca8/research/erh-split-prime-critical-window-one-sided-grh-perfect-squares.md) allows an error of order log(x)/sqrt(x), whereas the oscillation here is at the finer normalization 1/(sqrt(x) log x). They are compatible. The hard edge action and the dilation telescope are distinct: rounding is stable because both moving strips have bounded mass at the oscillation scale, not because every individual phase or endpoint is retained. No assertion is made for arbitrary sparser sampling, for the exceptional-real-zero case in general fields, or for the sign at any particular square.
