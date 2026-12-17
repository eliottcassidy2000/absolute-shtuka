# One trace-zero norm test reads the wild A5 involution flag

In the [totally ramified quintic ambiguity at 5](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7d426149e6d4b309ef2518b6684abcb4c06fcea1/research/chebotarev-a5-involution-quintic-fingerprint-wild-ambiguity.md), let E/Q₅ be the local quintic. The missing bit is whether its normal closure has decomposition group D₁₀ and inertia C₅. It can be read **without constructing the normal closure**. Fix the unramified quadratic F=Q₅(√2), put V=EF, and form u=1+5√2. Then
```
the exceptional involution correction is present
    if and only if u is NOT a norm from V to F.
```
The same fixed probe works for all local quintics in the stated A5 setting. In particular the two local examples with identical discriminant exponent 8 give opposite answers to this probe.

## Why this unit separates the cases

The possible totally ramified quintic closure types are those in the cited fingerprint proof. The two fields E,F are linearly disjoint by their degrees, and V/F is a totally ramified quintic. In the cyclic case over Q₅, V/F is cyclic and its norm character is the original order-five character composed with Norm(F/Q₅), by functoriality of local reciprocity. Every order-five character is trivial on 1+25 Z₅: the fifth-power map from 1+5Z₅ onto 1+25Z₅ follows from the p-adic logarithm. Since N(u)=(1+5√2)(1−5√2)=1−50 lies in 1+25 Z₅, the probe is a norm.

In the flagged dihedral case F is the unique unramified quadratic subfield of the closure and V/F is its cyclic layer. Its order-five norm character is nontrivial on U₁(F) since the layer is totally ramified and the residue-unit group has order 24. It is trivial on U₂(F) as before. The induced linear functional on U₁/U₂ ≅ F₂₅ is anti-invariant: the nonidentity automorphism of F/Q₅ acts on the cyclic Galois group by inversion. Thus the invariant line F₅ is its kernel, and a nonzero trace-zero element is not in the kernel. The residue of √2 spans the trace-zero line, so u is not a norm.

If a dihedral closure is totally ramified, adjoining F leaves that closure group unchanged. V/F is still a nonnormal quintic of prime degree, so its largest abelian subextension is just F. Its entire base multiplicative group is a norm by the [local norm limitation theorem](https://www.math.ucsd.edu/~csorense/teaching/math204B_W19/Milne_CFT.pdf). This case therefore also answers yes. This distinguishes the unramified quadratic direction, not just whether a quadratic survives somewhere in the closure.

## A finite computation in the quintic ring

All of U₂(F) consists of norms, even in the nonnormal case: every base element has norm its fifth power. Hence norm membership of u is determined modulo 25. One does not need to enumerate every unit of O_V/25. Choose a uniformizer π of V. For j=1,…,9 the two units 1+π^j and 1+√2 π^j generate the additive layer U_j(V)/U_(j+1)(V) over F₅. Together they generate the principal unit quotient modulo U₁₀(V); U₁₀ maps into U₂(F) because π¹⁰O_V=25O_V and the determinant norm respects that congruence. Teichmüller factors come from F, and their norms are fifth powers in the same order-24 group, so they do not change the principal-unit span. Compute the 18 determinant norms modulo 25 in V/F and read whether √2 is in the F₅-linear span of their principal residues. This is an exact local test, not a new analytic or global realization claim.

Archive mechanisms: the shared degree ledger leaves just one wild flag; the marked Frobenius direction becomes an invariant/anti-invariant split; the precision atlas explains why reading beyond the determined unit layer adds nothing. The original abelian Chebotarev input is unchanged.
