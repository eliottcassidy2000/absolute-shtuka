# The three-seam degree filtration below the top two levels

Extend the [minimum-degree rigidity theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e5c2a126786bbc8b84a57c37ae425b743fa33683/research/erdos-project11-low-degree-three-seam-rigidity.md). Let W=F₂^n, 0≤j≤n−3. Every scalar correction on W² supported on s=0, t=0, s=t, pinned to zero at the origin, of degree ≤n+j is uniquely

    δ(t) A(s) + δ(s) B(t) + δ(s+t) C(s),

where δ tests zero, A,B,C have degree ≤j, and A(0)+B(0)+C(0)=0. The dimension is 3 Σ_(i≤j) binomial(n,i)−1. For an invertible diagonal clock, invariance is exactly invariance of the three one-seam functions separately, and the invariant dimension is 3d_j−1, with d_j the scalar invariant dimension on W in degree ≤j.

For the binary Witt quotient W=F_(2^m)/F₂ with m odd, no nonzero invariant linear functional exists: the image of Frobenius minus identity in K is trace-zero, and because m is odd this hyperplane maps onto W. Therefore when n=m−1≥4 the degree-n+1 invariant seam-only patches are **exactly the same** as at degree n. Over F₃₂ degree five still permits only sixteen two-bit seam-only patches.

## Recovering the one-seam polynomials

Write a(s), b(t), c(s) for the values on the punctured seams (s,0), (0,t), (s,s), respectively. The coefficient P(s) of the full t monomial has degree ≤j and equals a(s)+c(s) for s≠0. The coefficient Q_i(s) of the t monomial missing bit i has degree ≤j+1 and satisfies Q_i(s)+P(s)=s_i c(s) for s≠0, by summing the function on t_i=0. On the hyperplane s_i=0 the polynomial Q_i+P vanishes away from zero. Its degree is at most j+1<n−1, so it must vanish at zero too: the nonzero indicator of the origin in that hyperplane has degree n−1. Thus for any extension C of c to zero all functions s_i C(s) have degree at most j+1.

Write c_S for the squarefree coefficients of this extension. For every S∋i of size ≥j+2, vanishing of the coefficient of S in s_i C gives c_S=c_(S without i). The inclusion graph on subsets of size ≥j+1 is connected, since every such set can be joined to the full set by additions. Hence all these high coefficients agree. Changing C(0) adds the zero indicator and toggles every coefficient; choose it to kill the common high coefficient. This gives a unique C of degree ≤j. Then A=P+C extends a in degree ≤j. Interchanging s and t gives the analogous B, with the same unique C. The displayed seam sum agrees with the original function away from the origin. A discrepancy at the origin would have degree 2n, whereas both functions have degree ≤n+j<2n. Therefore there is no discrepancy, and the origin relation follows. Conversely the seam formula clearly has the required degree and support.

The filtration statement only controls patches supported on the seams. A general nearest repair can also change optional majority choices off the seams, so its global degree threshold does not follow from this rigidity.
