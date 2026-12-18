# Exact integrality cutoff for absorbing an original Witt probe

The [single-sector probe absorption](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1cb6bbbf21c93aee02dcdbd275a586bff415466b/sources/heraclitus-original-witt-depth-four-logarithmic-jet-and-probe-absorption.md) shows why the released [w530030 coefficient test](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M01690.lean#L15-L37) can be read on the unperturbed center. Its scale e+m+1 is sufficient but not needed for this one filtration.

For positive e let

    d(e,m,p)=max {0≤k≤m : k + v_p(binom(e+k−1,k)) ≤ m}.

For an independent generic probe η in length m+1, the Witt translation

    Δ_s = z1^(−e)[t]^s η

is integral in t exactly when s≥e+d(e,m,p), for nonnegative integral s. On that range replacing the official penalty (e+m+1)·wt(I) by s·wt(I) leaves the **entire one-sector filtered subspace unchanged at every g**. Equivalently the I=0 condition implies all the coefficient conditions, with the sharper weight penalty. This implication is about the definition of the local filtered subspace, not a replacement for the independent derivative elimination argument. The cutoff is sharp for this translation itself, not claimed sharp among all possible ways of proving the same valuation stability.

## Proof

Write z1=[t]+V(A). In characteristic p, the exact binomial series truncates as before:

    Δ_s=Σ_(k=0)^m c_k [t]^(s−e−k) V(A)^k η,
    c_k=(−1)^k binom(e+k−1,k).

For generic A and η, the first nonzero Witt index of V(A)^k η is k. This follows by the Witt product rule on first nonzero digits, or inductively from V(U)V(V')=p V(UV') and p=V F on characteristic-p Witt vectors. Multiplication by the integer c_k moves that first nonzero index to k+v_p(c_k), unless that index is beyond m and the whole term is zero. On each surviving term the Teichmüller scale multiplies coordinate j by exactly t^((s−e−k)p^j). Thus for s≥e+d every term is integral.

Conversely, if s<e+d, take the least Witt index j at which a surviving term having s−e−k<0 starts. In all lower coordinates every term is integral, so the carry into index j from those lower coordinates is integral. Among the negative terms starting at j the one with the largest k has uniquely smallest t-exponent, (s−e−k)p^j. Its coefficient is generically nonzero. No other term or lower-digit carry can cancel it. This proves the exact threshold for integrality.

Once integral, Δ_s depends only on z1 and the probe, not on z2. Translation z2↦z2+Δ_s has inverse z2↦z2−Δ_s on the t-adic polynomial coefficient ring. The spectator has the independent integral translation z0↦z0+[t]^s ξ. These automorphisms preserve every ideal (t^h) even when their constant term is not the identity; the extra step from s=e+m+1 to e+m needed precisely this distinction. Weighted homogeneity of Witt addition turns the coefficient condition for probe multi-index I into raw order of the corresponding unscaled Hasse coefficient plus s p^m·wt(I), exactly the convention of the Lean penalty. Since the perturbation variables are independent, ordinary t-divisibility of the expanded polynomial holds iff each of those coefficients has the required order. This proves equality of the filtered spaces.

Examples: e=1 gives d=m; at e=2 and m=p−1, the top coefficient is p and dies at Witt index p, so d=p−2 and the cutoff is p. At e=2, m=3, p=5 the exact translation cutoff is 5 rather than the released scale 6. At that cutoff the perturbation can change the first residue *as a polynomial of the named source variables*, even though it cannot change when it is zero. Across sectors the tests can be sharpened separately because each local filtered space agrees with its original definition; this does not furnish a common simultaneous coordinate change or recover the unpublished absolute shtuka.
