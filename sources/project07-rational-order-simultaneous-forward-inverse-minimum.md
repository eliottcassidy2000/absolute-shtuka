# Project 07: one quadratic order minimizes both denominator directions

The [rational combined-frame ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0dc10a475497f81f1ee18d6281cb46a2667eca48/sources/project07-rational-combined-frame-optimal-quadratic-order.md) chooses the slope-generated order to minimize the larger bill. There is a stronger result: among orders that contain the integral slope, one order attains the separate minima of both bills simultaneously. No trade-off between the two denominator directions is necessary.

Retain notation s=v(a₁)≥0, g=v(b₁), b=v(b₀), and variable conductor depth 0≤c≤s. With v(0)=∞, define
```
F* = max(0,−b,−g)
I* = max(0,−b,s−g)
c* = max(0,s−I*).
```
The old formula immediately yields F_c≥F* and I_c≥I*. More precisely I_c=I* iff c≥c*. If c*=0, F_{c*}=F*. Otherwise c*=s−I*>0, and I*≥s−g implies c*≤g. Hence c*−g≤0, c*−s≤0, and again F_{c*}=F*. The minimizers of the two bills simultaneously are precisely the integers
```
c* ≤ c ≤ min(s,g+F*).
```
Here the upper endpoint records F_c=F* in the admissible range; if g=∞ interpret it as s. Consequently c* is the largest order among the simultaneously optimal admissible orders. On total degree ≤D the two separate minimal bills are exactly D F* and D I*, attained together. For the example s=4,g=3,b=∞, c*=3 has (0,1), whereas the slope-generated order c=4 has (1,1). The difference is real even though both are minimax-optimal.

## Global finite-place construction over Q

For an integral quadratic slope a, let N be the index of Z[a] in the maximal order. Let M be the smallest positive integer with Mβ∈Z[a]. Its p-adic exponent is I* by writing the marked translating point in the basis (1,a). Since s=v_p(N), the integer
```
N / gcd(N,M)
```
has local conductor exponent c* at every p. It specifies one global quadratic order containing a. That same order attains both separate least finite denominator ideals simultaneously, for the whole coefficient lattice and every degree. The least inverse denominator on degree ≤D is M^D; the least forward denominator is the D-th power of the ordinary denominator of β in the maximal order. This is not an archimedean height optimization or a claim about the least denominator of a particular marked polynomial. It is a global finite-place frame choice for this exact rational operator sector.
