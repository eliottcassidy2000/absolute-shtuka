# Fourth-power degrees suffice for the conductor RH test

Let C_j be the maximal polynomial carry conductor through degree j, and define
```
B(x)=Σ_(p,e) (x−d_e(p))_+ log p,     E(x)=x²/2−B(x).
```
The [integrated conductor criterion](https://github.com/eliottcassidy2000/math/blob/9a0d16bb7c720207c112af688d6e7c4b4e5bafeb/research/integer-valued-triangle-integrated-conductor-rh-criterion.md) can be checked on a smaller sequence:

**RH holds iff Σ_(1≤j<n⁴) log C_j ≤ n⁸/2 for every sufficiently large integer n.**

In fact any unbounded increasing sequence of real degrees a_n with a_(n+1)−a_n=O(a_n^(3/4)) suffices. The inequality must be interpreted as E(a_n)>=0 when the samples are not integers. This is a reformulation, not a proof of the sign.

## The sampling error is quadratic, not linear

The integrated jump function B is convex. If E is nonnegative at the two ends a,b of a sample interval, then by comparing B with its chord,
```
E(x) >= (linear interpolation of E(a),E(b)) − (x−a)(b−x)/2
     >= −(b−a)²/8,     a<=x<=b.
```
This argument does not require B to be affine between samples. It is the exact worst-case interpolation loss from the parabola term. Thus eventual sampled nonnegativity implies E(x)+K x^(3/2)>=0 for every sufficiently large x and some fixed K. Fourth powers have the required spacing, and at integer samples B(d) is the indicated sum because all jump degrees are integral.

The Mellin transform of the added term has only a pole at s=1/2. It cannot affect the nonreal poles arising from zeta zeros with real part >1/2. The cited spectral expansion and Landau argument therefore apply unchanged to the eventually nonnegative corrected function, forcing RH. The reverse implication follows directly from the positive margin on RH in the integrated criterion. This uses a correction only in the converse proof, not in the sampled inequality.

More generally a sample gap O(a_n^alpha) with 3/4<alpha<1 would force the zero-free region Re(s)>2alpha−1 by exactly the same argument, since the correction now has its pole there. This does not show that wider sampling is insufficient for RH, only that this convex interpolation method stops at its corresponding line. It explains why discrete fourth-power rather than square sampling is enough without any information about conductor jumps inside the intervals.
