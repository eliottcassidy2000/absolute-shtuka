# Rational tangent marks: long progressions must lie on one rational ray

The [zero-correction progression law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2dac8f7bb293080b0fdf90bf389f954eed133829/sources/project03-tangent-window-progression-length-and-bad-approximation.md) gives an offset-independent upper bound and a homogeneous construction. When the translated minimum is rational, a determinant makes the conclusion exact: sufficiently long accepted progressions cannot use the decreasing signed phase direction, and their primitive approximation denominator has to pass a congruence test.

Let alpha be irrational, beta=a/b in lowest terms, b>=1, and fix one orientation. Write epsilon_N=N alpha−beta−m_N for the principal signed representative. Accept it when it has the chosen sign and |epsilon_N|<h(N), where N h(N)→tau>0. Work in a tail where h(N)<K/N<1/4 for a fixed K>tau.

**Rigidity.** Suppose n,n+d,...,n+Ad are accepted, A>=2. Set i=floor(A/2), N=n+id, and delta=d alpha−p for the nearest integer p to d alpha. Because all representatives are on one side in an interval of width <1/4, their consecutive differences are delta without wrap. Comparing positions i and A gives

    N |delta| < K/(A−i),     d |epsilon_N| < K/i.

But N delta−d epsilon_N=d beta+d m_N−N p belongs to (1/b)Z. Therefore if

    bK (1/i+1/(A−i)) < 1,

that determinant is exactly zero. The relation transfers to every index of the progression. For p/d=P/Q reduced, this means

    N' P/Q ≡ beta mod 1,
    epsilon_(N') = N' (alpha−P/Q)

throughout the progression. Necessarily b divides Q; the index N' belongs to the single residue class N'P ≡ aQ/b mod Q. In particular the magnitudes increase along the progression. From the last endpoint one gets the sharper inequality

    d ||d alpha|| < K/(A+n/d)^2.

For rational marks the limiting universal upper constant is therefore tau rather than the factor-four midpoint bound valid for arbitrary translates.

**Converse and sharpness.** Fix a reduced P/Q with b|Q, |Q alpha−P| small, and the desired sign of alpha−P/Q. Choose the first positive n_0<=Q in the residue class n_0 P ≡ aQ/b mod Q. For any k<tau and all sufficiently large Q, the progression

    n_0+Q, n_0+2Q, ..., n_0+L Q

is in the tail and accepted if (L+1)^2 Q|Q alpha−P|<k. Its representatives equal the displayed linear errors since they are bounded by k/(n_0+jQ)<1/4. Consequently arbitrarily long tail progressions in the chosen orientation occur **iff** there are reduced P/Q of that sign with b|Q and Q|Q alpha−P|→0. Necessity follows by reducing p/d above: if d=gQ, the approximation product drops by g², and the resulting Q must tend to infinity because alpha is irrational. Sufficiency reaches the constant sqrt(tau) in the length scale (Q|Q alpha−P|)^(-1/2), by taking k up to tau. The offset does not change the constant but changes the admissible denominator class.

For a prescribed long stride which is not primitive, the same starting-index argument works with the same residue class and stride d instead of Q. One may start beyond a fixed tail threshold by shifting n_0 by at most a bounded number of eligible periods; this only changes the additive endpoint term. The theorem is a statement about a rational tangent mark, not a claim that the marked Project 03 phase is rational or that its specific rotation admits these congruence-restricted approximants.
