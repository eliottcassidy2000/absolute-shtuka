# Weight stratification extends the typical nearest-repair degree window

In the binary radial Witt point model, keep the notation of [the exact typical fraction theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bff20f2d8231b28331bc84ece30910eac4dcb32e/research/shannon-project11-typical-nearest-repair-degree-window.md): m odd, n=2m−2, and d_s the invariant scalar test dimension through Boolean degree s. For every fixed rho with 2H₂(rho/2)<1 and 0<rho<1, with probability 1−o(1) the fraction of nearest repairs of quotient degree ≤n−s−1 is exactly 2^(−2d_s), simultaneously for 0≤s≤rho m. The new limiting coefficient for this sufficient window is 2H₂^(-1)(1/2)=0.2200557288… (inverse on [0,1/2]), versus 0.1679465… when all tests are treated as if they had minimum support. This does not reach [Cauchy's counting ceiling](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f1b240181a82d18328772222d3d3a9d206ee2aee/research/cauchy-project11-typical-degree-entropy-ceiling.md).

## Count sparse tests at their own degree cost

Let B(n,d)=Σ_{j≤d} binom(n,j). If a Boolean polynomial h of degree ≤s has relative support at most 2^(-ell), 0≤ell≤s, the number of possibilities is at most

    2^(O(n B(n,s−max(0,ell−2)))).

Here it is enough to count all such polynomials, not just invariant ones. For ell≤2 use the trivial count. Otherwise use the higher-derivative majority method of [Kaufman, Lovett and Porat](https://eccc.weizmann.ac.il/report/2008/111/revision/2/download/). Put r=ell−2 and choose r independent uniform shift vectors. At a fixed point, the iterated binary difference agrees with h except when a nonempty subset sum of shifts lands in the support after translation by that point. Each such shift sum is uniform, so the disagreement probability is at most (2^r−1)2^(-ell)<1/4. Choose O(n) independent tuples and take the pointwise majority of the derivatives. A binomial tail and union bound show some such majority equals h on all 2^n inputs. Each derivative has degree ≤s−r. Listing just the derivative polynomials, not the shifts, suffices to specify that majority. This proves the stated bound.

## Combine sparse counts with actual witness density

Group nonzero invariant tests into relative support bands (2^(-ell−1),2^(-ell)] for ell from 0 through s, using the minimum-support bound 2^(-s). A given test in the band misses all all-distinct squares with probability at most

    exp(−c 2^(m−ell)/m)

by the same disjoint projective-orbit witness selection as in the earlier proof: its support has order at least 2^(2m−ell), the O(m 2^m) nonclean squares are negligible uniformly in ell, and each selected clean square removes at most O(m2^m) others before independence. The number of tests in the band has logarithm bounded by a polynomial in m times

    2^(2m H₂((s−ell)/(2m))).

Absorbing the two-degree slack and n=2m−2 into a polynomial factor is uniform even at ell=s. On 0≤t≤rho the function t+2H₂((rho−t)/2) is decreasing: its derivative is 1−H₂'((rho−t)/2)<0 for rho below the stated threshold. Thus its maximum is 2H₂(rho/2)<1. The log count in each band is exponentially smaller than 2^(m−ell)/m, uniformly. Union over the at most s+1 bands, then condition on admissible parity, whose probability is bounded below. Every nonzero invariant test meets a square with both repair bits free, proving full moment rank and the exact fraction as before. The maximal s bound implies all smaller ones on the same palette.

The improvement comes from pairing hard-to-hit sparse tests with a smaller family count. It does not assume independent occupancies across overlapping squares, nor use any integral descent or cryptographic application.
