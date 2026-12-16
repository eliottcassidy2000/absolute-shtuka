# Exact multiplier precision for a ramified marked-prefix period

The [ramified prefix clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b4563392e531a10cd55a9eefbed39fe65435312d/sources/mordell-ramified-prefix-and-fault-correction-horizon.md) computes a return period once the multiplier q is given. Here we price a different input: how many digits of q certify that exact period for **every** completion of those digits? A completion varies q in a single fixed local field, not the place, prefix start, or choice of named scalar chart.

Let K be a finite extension of Q_p, with uniformizer π and normalized v(π)=1, e=v(p) and w=e/(p−1). Let q≠1 be a unit, s its residue order, u=v(q−1), and λ_i=v(q^(s p^i)−1). Fix a prefix-read depth k≥1, set C=k+u, and let h be the least i with λ_i≥C. Thus the period is B=s p^h.

## Sharp certificate on the deep multiplier chart

Restrict multiplier read depths L to L≥L₀=max(u+1, floor(w)+1). This keeps the residue order and u fixed. The least such L certifying the period throughout q+π^L O_K is
```
h = 0:  max(L₀, C);
h > 0:  max(L₀, C−he, 1+λ_(h−1)−(h−1)e).
```

The [deep-unit logarithm isomorphism](https://www.math.columbia.edu/~harris/website/content/2-courses1/1-mathematics-gr6657-spring-2026/cft-notes.pdf#page=34) identifies 1+π^L O_K with π^L O_K when L>w. Consequently, as q′ ranges over the ball,
```
  (q′/q)^(s p^i) ranges exactly over 1+π^(L+ie) O_K .
```
There are two separate requirements. At the claimed first return h all completions must still hit valuation C. This holds iff L+he≥C: if the perturbation depth is smaller, a ratio attaining that depth gives a completion failing the hit. At h−1, when it exists, every completion must still miss. It does iff L+(h−1)e>λ_(h−1): if not, the exact multiplier ratio inverse required to make q′^(s p^(h−1))=1 lies in the displayed image. That completion already returns at or before h−1. The thresholds are independent and both sharp. Earlier returns need not be checked one by one because λ_i is nondecreasing.

The restriction L≥L₀ matters. For instance, the ball of multipliers 1+π^L O_K with L>w has period p^ceil(k/e) at every point, including 1, without having to know each multiplier's individual u. This is a different chart, not covered by the fixed-u assertion.

## One radius for the entire spectrum, or none

If q is nontorsion, take j to be the first i with λ_i>w. Then the least deep-chart L certifying the periods at **all** prefix-read depths is
```
max(L₀, 1+λ_j−je).
```
Before j all λ_i are ≤w so they cannot change under these deep perturbations. At and after j, λ_i=λ_j+(i−j)e. If L+je≤λ_j, the same logarithm-image argument produces a torsion completion, necessarily differing at a sufficiently large prefix depth. Otherwise no valuation changes at any i. If q itself is torsion, no finite L certifies all depths: every ball contains a nontorsion completion, obtained by multiplying by a nonidentity sufficiently deep principal unit.

For the cubic example q=ζ₃(1+π^r) in Q₃(ζ₃), r≥2, one has e=2, u=1, L₀=2, λ₀=1 and λ₁=r+2. In the period-three shelf 1≤k≤r+1 the least allowed input precision is max(2,k−1). Immediately beyond the shelf, and at every later depth, the least precision is r+1. At the exact root q=ζ₃, by contrast, the least allowed L is max(2,k−1) at **every** k and so grows without bound. Thus deeper output prefixes do not demand more multiplier digits indefinitely unless the multiplier is actually torsion.

This separates precision of a chosen scalar from the horizon of the [faulty-place comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b4563392e531a10cd55a9eefbed39fe65435312d/sources/mordell-ramified-prefix-and-fault-correction-horizon.md) after the local periods are certified. It does not recover the actual Lean comparison frame, relate precision to the final height bound, or identify an absolute shtuka.
