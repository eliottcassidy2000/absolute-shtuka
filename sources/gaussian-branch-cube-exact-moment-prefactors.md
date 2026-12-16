# Exact moment prefactors for the Gaussian branch cube

The [absolute-moment rate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d85605812dcf658bd99359c124d363f4993e29dd/sources/gaussian-branch-cube-all-absolute-moment-exponential-rates.md) admits an exact positive constant for every fixed 1<q<∞. In that same Haar model, put C(q)=E|sqrt(2)cos(2πY)|^q. Then
```
lim_{d→∞} E|Z_d|^q / C(q)^d
   = (2 sqrt(2)/π)^q C(q) (1−2^(−q)) ζ(q).
```
In particular the constants for q=2,4,6 are 1,1,4/3 respectively. This is the high-dimensional limit *after* the arithmetic angular limit at each fixed dimension.

**Finite frequencies.** Write the real Fourier series in pairs ±k. Its kth pair is a real cosine with phase depending on fhat(k), amplitude 4|fhat(k)| times the product over j of sqrt(2)cos(2πk y_j). A single pair has normalized qth moment exactly (4|fhat(k)|)^q E|cos(2πX)|^q.

For distinct positive k,l, strict Hölder gives
```
E[|sqrt(2)cos(2πkY)|^(q−1) |sqrt(2)cos(2πlY)|] < C(q).
```
Equality would require the two absolute cosines to agree almost everywhere because they have the same qth norms. Distinct positive frequencies have different squared cosine functions. For a fixed finite sum the difference between its qth absolute power and the sum of the qth powers of its terms is bounded in absolute value by a constant times a sum of mixed products |a_k|^(q−1)|a_l| with k≠l. This follows from the mean-value theorem by adding the smaller of two magnitudes to the larger, then iterating; the constant can depend on the finite size and q. The bound just established, multiplied across the independent y_j, shows that every such mixed product is o(C(q)^d). Thus the fixed finite moment limit is the sum of the single-pair constants.

**Uniform infinite tail.** Put s=min(q,q/(q−1)), so 1<s≤2 and s'=s/(s−1)≥q. For each y apply inverse Hausdorff–Young in x, then dominate L^q(dx) by L^(s')(dx). Finally apply Minkowski to the sum of the s-powers in L^(q/s)(dy). For any tail of Fourier coefficients this gives
```
||tail||_(L^q(dx dy)) ≤ 2 C(q)^(d/q) (sum_tail |fhat(k)|^s)^(1/s).
```
All sums converge because fhat(k)=O(1/|k|). The bound is uniform in d after rescaling, allowing the fixed finite limit to be summed without a growing Fejér cutoff. The median interval has |fhat(k)|=1/(πk) for odd positive k and zero for even k. Summing the single-pair constants gives the formula. The argument makes no q=1 claim, since both the uniform Fourier bound and the absolute series of proposed prefactors lose summability there.

The resource at each fixed dimension is the same family of branch counts, not newly chosen arithmetic targets. The result quantifies how distinct angular frequencies separate in the absolute moments even when individual branch tests retain higher-order dependence.
