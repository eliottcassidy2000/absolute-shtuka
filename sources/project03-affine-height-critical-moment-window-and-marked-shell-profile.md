# The critical affine-height moment window gives a uniform logarithmic scale

The [shell tail and fixed-moment transition](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f18e3d6f45be7a133ba84c7931a9df7a4beea45/sources/weil-project03-growing-height-shell-tail-and-moment-transition.md) has a sharper moving-exponent version. Fix p, let N=p^k tend to infinity, and take one uniformly random projective direction. Give it the height H of its shortest primitive representative. With C=6/[π²(p+1)], and s_N=2+λ/log N for any fixed real λ,

    E[H^(s_N)]/(N log N) → 2C ∫_(1/2)^1 e^(λ u) du.
    
At λ=0 this is C. For nonzero λ it is 2C(e^λ−e^(λ/2))/λ. Under weighting each direction by H^(s_N), its logarithmic height log H/log N converges to the density proportional to e^(λu) on [1/2,1]. In particular **square-height weighting gives a uniform logarithmic height**, not a measure concentrated on the sharp axes.

**Proof.** For 1/2<a<b<1 the shell tail P(H≥t)=(C+o(1))N/t² holds uniformly on [N^a,N^b]. Integrate the tail there against s_N t^(s_N−1), inserting boundary terms for the truncated moment. Those boundary terms are O(N) by the uniform tail bound; after division by N log N the integral tends to 2C∫_a^b e^(λu)du. The range t≤4√N contributes O(N), while the same uniform upper bound O(N/t²) on the remaining tails shows that strips of log-width δ near 1/2 or 1 contribute O_λ(δ N log N). Taking δ→0 proves the law and the corresponding moment asymptotic.

## The retained direction and local power survive as independent marks

In the same tilted limit keep the shortest lattice vector w=p^j v when it is nonprimitive mod p, with v an integer primitive vector up to sign. Define R=|v_1|/(|v_1|+|v_2|). This mark is unique above 4√N: the length estimate from the shell proof gives a vector so short that an independent competitor cannot tie by the determinant bound. The probability of heights below 4√N tends to zero in the tilted model. The limiting law of the three marks (log H/log N, j, R) is the product of
* the exponential tilt above;
* the geometric law P(j=r)=(p−1)p^(−r), r>=1;
* uniform R in [0,1].

To prove this, fix j and a subinterval I⊆[0,1]. For each primitive slope with Manhattan length d there are φ(p^j) allowable basis neighbors, from the [fixed-shell classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ce84b080954d269685436d2c2e0a466c69fa5703/sources/project03-dyadic-affine-height-short-vector-shells.md). Counting coprime pairs (a,b) with a+b<=X and a/(a+b)∈I by Möbius inversion gives |I|·3X²/π²+O(X log(2X)) without sign, since the wedge has area |I|X²/2. The two sign choices modulo joint sign double this; the two axes only change the O(1) term. Replacing X by the shell-length cutoff divided by p^j gives the total-tail coefficient times |I|·(p−1)p^(−j), since Σ φ(p^j)/p^(2j)=1/p. The determinant and rounding sandwich applies with these restrictions too. Now run the same truncated tail integral for this subset of marks. Summing the limiting geometric masses gives one, so none escapes to indefinitely large j. Square weighting therefore preserves a local geometric precision mark and a uniform slope mark alongside the log scale.

These are finite-palette distribution limits. They neither assume that a specific rotation samples the palette uniformly nor decide the Lean angle.
