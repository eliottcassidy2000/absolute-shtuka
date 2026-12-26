# Frobenius conductor jets: exact saturation depth, same branch partition

Extends the [decoded conductor example](https://github.com/eliottcassidy2000/absolute-shtuka/commit/755944583e5038230fd3c4b5b206bb5501bf79f1). The distinction is local: inseparability can exhaust the nilpotent conductor jets, but the underlying geometric branch partition never changes. This does not establish agreement or descent over a global shtuka.

Let k be a perfect field of characteristic p, \(B=\prod_{i=1}^m k[t_i]/(t_i^{e_i})\), with a \(k\)-subalgebra \(A\subset B\). Let \(\bar A\) be the image in \(k^m\), and \(A^{[h]}=\{b\in B:b^{p^h}\in A\}\). The image \(\bar A\) consists exactly of functions constant on the partition of the m indices defined by agreement on all functions in \(\bar A\). To see equality, for each block and each other block choose a function separating the two named blocks, subtract and scale its values to obtain 1 on the first and 0 on the other; multiply these finitely many functions. This produces every block idempotent.

All \(A^{[h]}\) have precisely the same reduced image \(\bar A\): the reduced pth-power map is injective coordinatewise and preserves equality of named coordinates, and A itself is contained in every \(A^{[h]}\). Once \(p^h\ge\max_i e_i\), every \(b\) reducing into \(\bar A\) belongs to \(A^{[h]}\): lift its reduction to any \(a\in A\), so \((b-a)^{p^h}=0\). Therefore the ultimate Frobenius saturation is exactly the inverse image of the original partition algebra. This is the local split-jet version of why [weak normalization via universal homeomorphisms](https://stacks.math.columbia.edu/tag/0H3I) cannot separate distinct geometric branches over the same pin.

There is an exact finite-height count as well. Write \(F^h(B)\) for the Frobenius image, spanned over the perfect field by the monomials in every component with exponent divisible by \(p^h\). Semilinearity gives
\[
 \dim_k A^{[h]}=\sum_i(e_i-\lceil e_i/p^h\rceil)+\dim_k(A\cap F^h(B)).
\]
This retains the intersection with named jet heights, not just dimensions of A,B or their reductions. Equal module ranks can give different saturation times: in characteristic two take \(B=k[t]/(t^5)\), and compare \(A_1=k+k t^4\), \(A_2=k+k t^3\). Their dimensions are both two, their reduced images coincide, but the first gives all B at h=2 and the second at h=3. The sequences of dimensions from h=0 are respectively 2,4,5 and 2,3,4,5.

For the literal polynomial conductor chart, let \(F=\prod_i(t-a_i)^{e_i}\) for distinct \(a_i\in k\) and set \(A=k+F k[t]\subset k[t]\). Put \(G_h=\prod_i(t-a_i)^{\lceil e_i/p^h\rceil}\). Then the exact preimage inside \(k[t]\) is
\[
 \{b:b^{p^h}\in A\}=k+G_h k[t].
\]
Indeed the branch values must first agree at one c, since their p-powers agree. The multiplicity of \(b-c\) at each branch then gets multiplied by \(p^h\), giving exactly the stated thresholds. The first universal height onto the saturated, simple-root conductor chart is \(\lceil\log_p\max_i e_i\rceil\), witnessed sharply by \(b=\prod_i(t-a_i)\). Distinct branch values never enter at any finite height, so the branch multiplicity from the original comparison survives even when every jet obstruction has been removed.
