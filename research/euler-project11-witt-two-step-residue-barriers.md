# Two exact escape heights for the Witt field pair F_(q³), F_(q⁵)

[Gauss's successor-residue argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dda1cffb75add004fb4770a09481b5ebc061ad69/research/gauss-project11-witt-successor-residue-uniform-barriers.md) covers periods b≡d mod a. The pair F_(q³), F_(q⁵), over the same prime-power base q, is not of that type. Its one-lane barriers still have only **two** finite values, and this gives a finite formula for every weighted cutoff.

Put a=q³−1, b=q⁵−1, d=q−1 and k=q+1. Positive exponents in one gcd class have reduced representatives x=r+di with 1≤r≤d, 0≤i≤qk. The exact minimum maximum exponent H needed to join x to a smaller exponent satisfies

    i=0:       H=∞,
    1≤i<k:     H−x=b+(q−1)dk,
    k≤i≤qk:    H−x=b−dk.

Exponent zero is separately isolated. In particular F₈ versus F₃₂ has increments 34 and 28; the formula below yields strict cutoff 76 at weights (1,2).

## Activated cycle

Collapse the a-chains as soon as a b-edge appears, since b>a. The b-edge out of representative x activates at maximum b+x. On indices i, b-edges step by k modulo n=a/d=qk+1. Since gcd(k,n)=1, this is a cycle. If i≥k, the predecessor index is i−k and its edge activates first, immediately reaching a smaller index. If 0<i<k, go forward through i,i+k,…,i+(q−1)k; the next index is i−1. These edge activation times increase and the last one is b+x+(q−1)dk. The other edge incident to the starting index comes from i+n−k=i+(q−1)k+1, so it is still inactive at that time. The cycle has no other route, and no earlier forward vertex is smaller. This proves the formula. The same argument works for any abstract period pair with b mod a=dk and a/d=qk+1.

## Weighted cutoff with no product-graph enumeration

Set L=b−dk and U=b+(q−1)dk. For a terminal reduced vector let its first escape increment be λ, the minimum of w_i times its finite lane increment; the last cutoff at which that vector survives as an extra component is its weighted size plus λ. To test the largest such cutoff, scan λ over {Lw_i,Uw_i}. The largest allowed exponent at lane weight w under the condition 'escape costs at least λ' is

    a       if Lw≥λ,
    dk      if Lw<λ≤Uw,
    d       if Uw<λ.

Add these exponents with their respective weights, then add λ, take the maximum over the scan, and add 1 to obtain the first permanently correct strict cutoff. For each λ in the scan, at least one lane can be chosen noncanonical. The maximizing vector may have actual escape cost greater than λ; this only increases its actual last cutoff. Conversely take λ equal to the actual escape cost of a maximizing vector to see exactness. For m unit lanes the formula is 1+max(ma+L, mdk+U). At weights (1,2), q=2, the four candidates before adding 1 are 49, 51, 67, 75, giving 76.

The same lane polynomials as in the existing alias-dimension convolution now only require thresholds at these two values per lane. The argument concerns truncated operator intersections, not an integral shtuka or elliptic curve descent.
