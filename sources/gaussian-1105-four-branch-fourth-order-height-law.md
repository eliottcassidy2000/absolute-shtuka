# The 1105 branch square: three independent heights and a fourth-order excess

Extend the [common-frame Gaussian construction at 5 and 13](https://github.com/eliottcassidy2000/absolute-shtuka/blob/117eb7f3c39afda9dbfbb8503cdf5446eb943bc0/sources/two-anchor-gaussian-two-place-branch-height-and-reserve.md) to the third place 17, in the same fixed two-anchor sector. Keep anchors 0 and 5, the root branch U≡1 mod 5 of U²=−4, and independently choose the root branches at 13 and 17. There are four named choices.

At modulus M=5^m 13^n 17^r, form the single Gaussian integer
\[
\Delta_{\varepsilon,\eta}=(2-i)^m(3+2\varepsilon i)^n(1+4\eta i)^r.
\]
Here the root at each place is specified by \(i=-U/2\) and the vanishing named Gaussian prime. Rotate by a unit to give \(\Delta=A+iB\) with B positive even. A shortest primitive frame is (a,d,c)=(A,B/2,(A−B/2)/5), as before: a+2di must be divisible by this exact product, a norm-two cofactor is incompatible with parity, and a norm-four cofactor cannot reduce max-entry height. The same proof works for every combination; no separate local height estimates are added.

At the first rung M=1105, the named triples (a,d,c) and optimal heights are
\[
 (-33,2,-7):33,\quad (31,6,5):31,\quad (-9,16,-5):16,\quad (-23,12,-7):23.
\]
These are exactly the four primitive Gaussian norm representations up to the usual sign/coordinate choices: \(33^2+4^2=31^2+12^2=9^2+32^2=23^2+24^2=1105\). The equal norm does not identify the four branch heights. The archived companion number 3315=3·1105 is not a Gaussian norm: 3 is inert and occurs to odd exponent. This is a literal arithmetic distinction, not a claim about a nearest-deficit rule from a different model.

## A literal fourth read not predicted by any three

Take any linear rung sequence with all three integer slopes positive. Modulo π, the three contributing angles x,y,z are jointly Haar in the limiting empirical law. Indeed a rational relation, after squaring the normalized directions, contradicts valuations at the three disjoint pairs of conjugate Gaussian primes unless its coefficients vanish. As in the two-place case rotate the first direction by i for each factor 2−i, since the other two factors are 1 mod 2. The four branch angles are \(x+y+z,x+y-z,x-y+z,x-y-z\). Each triple of rows has nonzero determinant, so **any three angles, and hence any three normalized heights, are independent**. But all four satisfy the relation angle₁+angle₄=angle₂+angle₃.

A normalized height below its median 1/√2 corresponds to membership of the angle modulo π in an interval of length 1/2 of the circle. If f is its indicator, the probability that all four pass is
\[
 \int_{\mathbb R/\mathbb Z}(f*f)(t)^2\,dt
 = \int_{-1/2}^{1/2}(1/2-|t|)^2\,dt
 = \frac1{12},
\]
not \(1/16\). The first identity follows because any three branch angles have independent uniform law, and the fourth is their signed sum. Thus the normalized height tests have a genuine fourth-order excess \(1/48\), after every lower-order independence check passes.

The full law for K, the number passing, is (1,2,6,2,1)/12 for K=0,...,4. Translation of x by a half-turn in the normalized circle interchanges pass/fail. Triple independence gives \(\mathbb E\binom K3=1/2\), so P(K=3)=1/6 and P(K=2)=1/2. More generally, for any common normalized height cap giving a threshold interval of length λ≤1/2, the all-four probability is \(2λ^3/3\). For λ≥1/2 with an interval condition, put q=1−λ and use inclusion-exclusion to obtain \(1−4q+6q^2−(10/3)q^3\). This is a four-branch integer-gluing effect, not independence of four separate problem instances or a proof about general shtukas.
