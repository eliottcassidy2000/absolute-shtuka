# Fixed one-prime reserves have an exact height spectrum on the precision tower

The [effective trichotomy](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a1673dbbbaa0db3fb74e0efaab88f91e018948f6/sources/two-anchor-fixed-reserve-effective-precision-height-trichotomy.md) concerns fixed **algebraic** targets. For arbitrary fixed p-adic targets the same one-prime gluing problem has an exact Hausdorff spectrum, including compatible targets with no exact frame but arbitrarily cheap subsequences.

Fix odd p and reserve {q}. Let a be the order of q in the group of nonzero residues mod p up to sign. Choose g=±q^a so g≡1 mod p and put b=v_p(g−1). The reachable closure is 1+p^b Z_p. For anchors 0,p^s, restrict it further to the prescribed target set 1+p^s Z_p. Write the fixed target u=g^z, z in Z_p, uniquely. Lifting the exponent implies that precision p^(b+n) prescribes exactly z mod p^n. For its centered integer representative e_n the *exact* optimal height and determinant are
```
H_(b+n)=J_(b+n)=q^(a |e_n|).
```
Indeed in the tame kernel all signed powers are g^e. Any other lift differs by a multiple of p^n and cannot improve |e_n|. Reduction gives numerator and denominator q^(a|e_n|) and 1 in one order or the other. The second-anchor entry (numerator−denominator)/p^s is integral by the target condition and does not dominate height. Also z↦g^z scales p-adic distances by p^−b, so no dimension is lost passing from exponents to targets.

## The exact dimension

For 0≤α≤1 set
```
Λ(z) = liminf_(n→∞) log_p(1+|e_n|)/n.
```
Then each exact level **{z:Λ(z)=α} has Hausdorff dimension α**, including when the fixed anchor condition imposes any finite initial zero prefix in the exponent. For noninteger z this exponent is equivalently the lower growth exponent of log H in the modulus.

* Upper bound: at each n there are at most 2 p^((α+ε)n)+1 acceptable residue cylinders of diameter p^−n. Sum their diameter powers over all sufficiently large n. For dimension parameter >α+ε the geometric series converges, and then let ε→0.
* Lower bound at 0<α≤1: choose observation indices n_k increasing so fast that n_(k−1)=o(n_k). On digit positions floor(α n_k),...,n_k−1 in each such block force zero; the intervening digits are free. At each n_k the centered residue is at most p^floor(α n_k), giving Λ≤α. The free-digit count up to n has lower density α. The independent uniform measure on free digits consequently bounds the mass of every depth-n cylinder by p^(-βn) for every β<α once n is large. This gives Hausdorff dimension at least α by the cylinder covering argument. The same estimate and the upper-bound cover show that this measure assigns zero mass to every strict lower level Λ<α (take a countable union over rational thresholds below α). Thus the lower bound applies to the exact level, not just the sublevel set.
* At α=0 the upper bound gives zero. Sparse non-eventually-constant digits furnish noninteger examples; the construction below makes them explicit.

## Typical fluctuations and a cheap nonlifting example

For Haar-almost every z the empirical distribution of |e_n|/p^n is uniform on [0,1/2]. The most significant k digits of the residue are the most recent k p-adic digits in reverse order. On each residue class of n modulo k the k-blocks are disjoint, so the strong law gives the correct frequencies for every k-cylinder; taking k large gives uniformity on [0,1] before centering. This is frequency across precisions for one typical target, not independence of all rungs. In particular the normalized log-height has liminf 0 and limsup 1/2, while the lower growth exponent Λ is 1 almost surely (also immediate from the summable exceptional-cylinder bound for every α<1).

For an explicit opposite case keep anchors 0,5 and reserve {2}; here g=−4 and b=1. Set
```
b_1=1,   b_(k+1)=5^(3b_k),   z=sum_k 5^(b_k),   u=(−4)^z.
```
The exponent z is not an ordinary integer: its expansion is neither eventually zero nor eventually four. Hence no exact frame exists. At n=5^(2b_k) the centered exponent is positive and ≤(5/4)·5^(b_k), so
```
log H_(n+1) = O(sqrt(n)).
```
In terms of the modulus this is H=exp(O(sqrt(log modulus))) on infinitely many rungs, smaller than every fixed positive power of the modulus there. Yet at n=b_k+1 the ratio |e_n|/5^n tends to 1/5, giving exponential-height spikes in the modulus. Every finite stage lifts; no single frame fits the whole fixed target. The target is transcendental by the [fixed-algebraic-target lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a1673dbbbaa0db3fb74e0efaab88f91e018948f6/sources/two-anchor-fixed-reserve-effective-precision-height-trichotomy.md), whose use of [Yu's logarithmic form theorem](https://doi.org/10.1515/FORUM.2007.009) genuinely needs algebraicity.

For larger fixed reserves of r primes the same covering argument alone gives an upper bound min(1,rα): log-height `O(p^(αn))` allows at most `O(p^(rαn))` exponent vectors. Matching lower bounds would need information about collisions among those vectors. This note concerns the fixed-anchor sector, not general shtuka gluing.
