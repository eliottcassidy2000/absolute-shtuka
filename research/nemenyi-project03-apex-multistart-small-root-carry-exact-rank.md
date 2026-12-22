# Exact multi-start carry rank in the Project03 apex chart

Refines the [two-index Pascal valuation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/893e8c9def05868db70515d6ab0ebf793aa135e8/research/nemenyi-project03-apex-cross-start-pascal-dyadic-valuation.md) and the [single-start plateau decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9c1510a7ba0c7481bfe8640ed9f497b78b947187/research/nemenyi-project03-apex-port-four-periodic-circuit-plateau-decoder.md). After keeping the dominant geometric branch and the parity-dependent base response for each plateau start, the remaining small-root correction has an exact rank for ANY start set, not only two adjacent starts. This is a linear carry-space theorem, not a claim that every element of the space can be realized within a five-edit menu.

Let p be prefix width, w full width, and I a nonempty set of starts i with 0<=i<=p-7 (so the residual prefix plateau is in its stable range). The normalized H roots are eta (valuation 1) and lambda (valuation 0); the unnormalized small root is mu=t eta of valuation 2, with mu=t²+t³+O(t^4). Write H_l=a(t lambda)^l+b mu^l with v(b)=2, as follows by scaling the two-root expression of the preceding note. At start i the plateau begins at l0=p-i-2.

Put s=max I, B=2p-2-s, N=max(0,w-B), and
    h=min_(i in I, i<s) [(s-i)+2^v2(s-i)-1],
with h=infinity for a singleton. Then the rank of the span of omitted small-root contributions modulo t^w is exactly

    ceil(N/2) + max(0,ceil((N-h)/2)),

interpreting the second term as zero if h=infinity.

For p=23,w=48, starts {0,1} have B=43,N=5,h=1 and rank five, filling degrees 43..47. Starts {0,2} have B=42,N=6,h=3 and rank five, at 42,44,45,46,47; degree 43 is skipped. Starts {0,4} have B=40,N=8,h=7 and rank five, at 40,42,44,46,47. A larger start separation is not necessarily a larger independent carry bank. At p=22,w=48, starts {0,1} give B=41,N=7,h=1, rank seven.

## Proof

For a plateau at i, successive representative differences H_l, l>=l0, span all omitted-branch columns t^i b mu^l modulo t^w. The finite actual ports suffice if saturated through w-i-2: every later omitted branch already vanishes. Factor the common reference scalar b t^s mu^(p-s-2) of valuation B. In the normalized t-adic coordinate, the combined module is precisely
    sum_(i in I) eta^(s-i) F2[[mu]],
because mu/t=eta. In particular it contains F2[[mu]] itself.

Every power series has a unique decomposition a(mu)+t c(mu) with a,c in F2[[mu]], by triangular leading degrees of mu^j and t mu^j. We determine the valuation of the odd-channel part of eta^d for d>=1, keeping the full named coefficient rather than approximating eta by t.

There is a nontrivial formal involution sigma fixing mu, with sigma(t)=t+t²+O(t³). To see existence, use mu(t)=t²+t³+O(t^4). Substitute t'=t+t² z; the equation [mu(t')+mu(t)]/t^4=0 reduces to z²+z mod t. Its derivative is a unit, so the root z=1 lifts uniquely. Substitution is an automorphism of the formal power series ring and fixes mu. Its square has t'=t+O(t³) and hence is the other unique Hensel solution (z=0), namely t. Thus sigma is an involution and v(t+sigma(t))=2.

Since eta=mu/t, the ratio sigma(eta)/eta=t/sigma(t) differs from 1 at valuation 1. In characteristic two the order of the difference of d-th powers of this principal unit is exactly 2^v2(d). Therefore
    v(eta^d+sigma(eta)^d)=d+2^v2(d).
Decompose eta^d=a(mu)+t c(mu). The trace cancels the first term, so the same valuation is 2+v(c(mu)). It follows that the odd component t c(mu) begins at degree
    d+2^v2(d)-1.
This is odd for every d. Each nonzero c is a power of mu times a unit; its F2[[mu]] multiples fill exactly the corresponding ideal. The sum of these ideals takes the minimum h, so the normalized carry module is exactly
    F2[[mu]] + t mu^((h-1)/2) F2[[mu]]
when h is finite, and just F2[[mu]] otherwise. The distinct leading degrees 0,2,4,... and h,h+2,h+4,... give the claimed count after truncation at N. The formula retains the precise marked start offsets, not just their count or hull.

## Exact checks and source connections

6,350 exact formal-series rank checks: all 127 nonempty subsets of starts within 0..6, all truncation lengths N=1..50. Directly generated eta by Hensel bit lifting of eta²+(1+t²/(1+t))eta+t=0, set mu=t eta, and computed Gaussian rank of eta^d mu^j mod t^N; all agreed with the formula.

* [Tate labeled tame rail and reduced ramification budget](https://github.com/eliottcassidy2000/math/commit/04e9d6277ae8bd7ddc7df0f773218de5fef571ad): a visible orbit length need not read the marked unit component; here the ramified quadratic involution exposes the exact lost odd channel.
* [Dyadic diagonal anchor flag and census](https://github.com/eliottcassidy2000/math/commit/e45524cef202e15976d434365104f96dd7483cc5): a rank-dependent repair mark in the actual basis is subtler than a symmetric rank count. Here h depends on the named start separations and can fail to be monotone.
* [Project03 two-root sampling and dyadic stall](https://github.com/eliottcassidy2000/math/blob/753116cc9d98c3e91f71a750f44c8306f3da4e9d/research/project03-two-root-all-precision-binary-stall-and-noise.md): distinguish the precise unit return from the time index, as the 2^v2(d) term measures a principal-unit stall in equal characteristic.

No theorem about the Lean source characteristic or global shtuka construction changes. The immediate use is exact compression and pruning for the larger conditional repair menus.
