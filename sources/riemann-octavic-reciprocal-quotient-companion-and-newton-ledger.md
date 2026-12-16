# One reciprocal quotient gives an octavic companion at every place

This extends the [nine-address height ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8ab0e45563b2b35441ca8d59555a89eb226549ce/sources/octavic-degenerate-exact-nine-address-height-ledger-20261216.md), using the projective tuple in [original M38354 lines 12–17](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M38354.lean#L12-L17). It gives an exact carrier for this height observable on the whole return-address chart, not just the nine exceptional addresses. This is not a new Lean build or a construction of an absolute shtuka. See also [the atlas on preserving named arithmetic reads before quotienting](https://github.com/eliottcassidy2000/abstract-structures/blob/main/translations/absolute-shtuka/nemenyi-pressure-period-versus-pentagon-gauge.md).

## Symmetric quotient before evaluating at a place

Write X+X⁻¹=2/W−2 and Y+Y⁻¹=W−2, with W nonzero. The previously identified projective tuple is [X² : X⁻² : −2Y²/W² : −2Y⁻²/W²]. Multiply by W and change the two minus signs, which does not affect any local absolute values. The resulting four numbers are
```
    W X², W X⁻², (2/W) Y², (2/W) Y⁻².
```
Put beta=W+2/W and S=2 beta−8. Each reciprocal pair now has the **same sum S**. The pair products are W² and 4/W², whose sum is beta²−4 and whose product is 4. Thus the entire *unordered, sign-normalized* four-number multiset is exactly the root multiset, with multiplicities, of
```
    P_beta(T) = (T²−S T)² + (beta²−4)(T²−S T) + 4.
```
This follows by multiplying the two monic quadratics and holds without any root-of-unity restriction. It retains the unordered coordinates, not just their maxima; it does not recover which sign-normalized root belonged to a named coordinate, much less the original reciprocal switches. A single explicit integral companion over Z[beta] is
```
    C_beta = [  0    I_2 ],
             [ −K   S I_2],
    K = [0   −4       ],
        [1   beta²−4 ].
```
Its characteristic polynomial is P_beta and determinant is 4. At every place, the contribution of this gauge to the height is the log of its spectral radius over the completed algebraic closure. The change of projective scale W disappears globally by the product formula. The matrix is an arithmetic companion, not a Frobenius operator.

## The full nonarchimedean Newton ledger

For any additive nonarchimedean valuation v, put e=v(2)≥0 and b=v(beta), with b=+infinity when beta=0. The two roots W and 2/W of T²−beta T+2 have valuations {b,e−b} if b<e/2 and {e/2,e/2} otherwise. Taking u=v(W), the two valuations of the first coordinate pair are u ± 2 max(0,u−e); the second pair gives (e−u) ± 2 max(0,−u). Indeed a reciprocal pair with nonunit roots has sum of the same norm as its larger root; the formulas follow from 2/W−2 and W−2. Thus the full four valuations are
```
    b<0:            {b,b,e+b,e−3b};
    0≤b<e/2:       {b,b,e−b,e−b};
    b≥e/2:         {e/2,e/2,e/2,e/2}.
```
In particular the exact finite spectral radius is max(|beta|,sqrt(|2|)). All odd places agree with the usual local height factor. At each dyadic place the correction to that factor is supported on |beta|<1, depends only on beta, and is never below sqrt(|2|). No selection of W or named reciprocal branch enters this correction. The four valuations sum to 2e, as demanded by det C_beta=4.

## A uniform height comparison

If t=max(1,|beta|) at an archimedean place, then max(|W|,|2/W|)≤2t by the quadratic root bound and |S|≤10t. Applying the quadratic bound once more to either pair gives spectral radius at most (5+sqrt(29))t. Conversely it is at least max(|W|,|2/W|)≥max(sqrt(2),|beta|/2)≥t/2, since the pair products are W² and 4/W². For normalized absolute projective height H of the octavic tuple this yields
```
    h(beta) − (3/2) log 2 ≤ H ≤ h(beta) + log(5+sqrt(29)).
```
This bound is uniform, not asserted sharp. For W=4, beta=9/2: the archimedean spectral radius is 4, the dyadic one is 2, and all odd-place factors are 1. It recovers the exceptional height log 8 in the earlier ledger by one polynomial rather than four unrelated charts.
