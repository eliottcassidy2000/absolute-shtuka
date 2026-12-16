# The quartic merger window occurs for infinitely many integer recurrences

The [quartic lag-phase theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/60873804191e2aad05bb6c991a8ba4ac18136ef0/sources/project03-lag-quartic-phase-at-angle-merger.md) applies to arbitrary positive right sides. The usual base-two construction with the lag coefficients divided by 2^q does not keep them integral near the merger: it requires q≤N−2, while the merger needs q≈1.27155 N. A base-four denominator fixes the arithmetic constraint without changing the normalized angular problem.

Put u_c=log(1+√2), α=u_c/log 2, and n=N+1. The *exact* envelope value at the merger is M(u_c)=exp(u_c); hence the merger equation is q=nα. The irrationality of α follows since a positive power of 1+√2 cannot be a power of 2: take the other real embedding and absolute values. Take q/n to be any continued-fraction convergent to α, so |q−nα|<1/n. The envelope equation and its radial derivative N+O(1) then give
```
λ = N²(sinh u_*−1)
  = √2 log(2) · (N²/(N+d_c)) (q−nα) + O(N^−2)
```
on this sequence, with d_c=1+1/√2. In particular λ is bounded, and its sign is the sign of q−nα. The error estimate follows by expanding the envelope on each side at the merger, whose first radial derivatives agree, and using u_*−u_c=O(N⁻²).

Now substitute y=4x in y^N(1+2y−y²)/4=2^q. The characteristic polynomial is
```
X^(N+2) − 2^(2N−q−2) (X²+8X−16).
```
The reciprocal roots are x; the normalized y roots have exactly the same angle and log-radius shifts as in the merger law. All three nonzero lower coefficients are integers for sufficiently large N because α<2. Thus infinitely many genuine integer recurrences meet the quartic window. For each sign of q−nα, doubling p/q's numerator and denominator in the approximation (i.e. replacing (q,n) by (2q,2n)) makes n even and keeps |q−nα|=O(1/n) with that sign. This gives the odd-N lattice on both sides of the merger. Infinitely many ordinary convergents have odd denominator (two consecutive denominators are coprime), giving infinitely many even-N lattice examples as well, without a claim about their signs.

For any such sequence the [effective-length refinement](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ad2360a4660715448d6206fcc36cfc28181ac9ae/sources/project03-lag-merger-effective-phase-length-and-tie-breaking.md) applies with its O(N⁻⁷) error. This establishes arithmetic access to the bounded transition window, **not** to an arbitrary prescribed λ, the individual nominal tie values, or a Skolem cutoff.
