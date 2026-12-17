# Physical integer quotas can realize the near-half Chebyshev gain

The [cosine spectrum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/22ea063652943ee0c526418969b0dfce016d7f80/research/ramanujan-artin-chebyshev-retuning-exact-cosine-spectrum.md) bounds what moving sites can save on an arbitrary real quota defect. Here the comparison is between **optimal integer quotas** with fixed sites and with moving sites. For common variance λ=1, any even n, and effective budgets S=B+1=2nm+n/2 as m→∞, the ratio of their optimal leading rounding penalties R_n satisfies
$
\frac{n^2}{n^2+(n-1)^2}\le R_n\le \frac12+\frac{2}{\pi^2}\frac{\log n}{n}+O(1/n).
$
In particular the sharp limiting factor 1/2 is actually approached by integer designs, not just by artificial real-valued modes. This concerns the S^−3 excess above the same ideal Chebyshev variance at each fixed n, and takes n→∞ afterward. No grid restriction on site locations is assumed.

## An integer square wave with lowest possible fixed-node penalty

Order the n+1 extrema by t_i=cos(iπ/n). Take both effective endpoint quotas equal to m and take n/2 of the interior quotas equal to 2m+1, the rest to 2m. The sum is S, and the endpoint that represents the blank has physical count m−1, hence is legal for m≥1. The ideal endpoint quota is m+1/4 and the ideal interior quota is 2m+1/2. Every individual quota is nearest to its ideal, so this family attains the **global fixed-site** rounding minimum independently of which interior marks get the larger share. In weighted cosine units the normalized defect vector e_i/p_i has magnitude n/2 everywhere; hence the fixed-site minimum is C²n²/4. The sharp pointwise spectral lower bound applies to every integer quota and proves the lower bound for the ratio of the minima.

Choose the larger shares at the first n/2 interior marks, i=1,…,n/2. Divide the defect by n/2 to get the square wave g, positive on that single interval, negative everywhere else, including the two endpoints. Its weighted mean is zero and norm is one. For 1≤l<n its cosine coefficient is
$
b_l=\frac4n\sum_{i=1}^{n/2}\cos(l\pi i/n)
=\frac2n\left[\frac{\sin(l\pi/2+l\pi/(2n))}{\sin(l\pi/(2n))}-1\right].
$
For odd l this is ±4/(πl)+O(1/n), uniformly; for even l it is O(1/n), as is the endpoint-frequency coefficient. The cosine attenuation minus 1/2 equals l/(2n)+O(l²/n²). Parseval first gives an exact baseline 1/2. The odd frequencies add
$
\frac{4}{\pi^2 n}\sum_{l<n,\ l\text{ odd}}\frac1l
=\frac{2\log n}{\pi^2 n}+O(1/n).
$
Every expansion error is O(1/n) after summing: for odd l the energy error is O(1/(ln)+1/n²), multiplied by O(l/n), while the attenuation Taylor remainder multiplies O(1/l²). Even modes contribute O(1/n) in total. This proves the upper bound via a concrete integer bank. It does not claim this bank has the best possible second-order term in degree.

The phase choice is essential: it gives many tied integer roundings of the same fixed-site cost, so one may choose a spatially coherent pattern instead of treating those ties as independent. Contrast the [alternating-mode blind direction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3c2ebf1c4215a648c52c7bc526753709e6cee150/research/artin-chebyshev-quota-retuning-exact-cosine-spectrum.md), where moving sites saves nothing.
