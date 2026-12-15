# Frobenius-difference trace marks: exact Smith budgets through the first wild band

The [trace-product test](https://github.com/eliottcassidy2000/math/blob/0f5f8a9f6fc7ea0d7aa64f3e878bedfea601713a/research/absolute_shtuka_attenuated_order_trace_product_context_smith_budget_20261215.md) reduces the extra cost of a supplied bank to the Smith profile of its marked trace differences. This note computes that profile for higher Frobenius differences of an integral normal basis.

Let R=W(K), O=W(E) for finite E/K of degree d and characteristic p. Write σ for relative Frobenius, and choose a normal residue generator lifted to η∈O and scaled so Tr(η)=1. This is possible: the conjugates of a normal residue element are an independent K-basis, so their sum is nonzero, and the lifted trace is a unit. Take trace weights η and η+σ^i(σ−1)^mη for every 0≤i<d, where m≥1. These are trace one. This is a *base mark with orbit differences*, not a claim that their entire affine bank is a single Frobenius orbit. If one demands closure under Frobenius of the marks themselves, adjoining those conjugates can change the budget.

In the normal basis, O is the rank-d cyclic group ring R[T]/(T^d−1) as a module for σ. The trace-zero lattice corresponds to the augmentation ideal (T−1), and the differences span (T−1)^m. Restriction from that trace-zero lattice to the dual of ker(Tr(η·)) is an isomorphism: the trace pairing is perfect and its kernel on restriction is Rη, a direct complement because Tr(η)=1. Thus the desired elementary divisors are exactly those of
```
       (T−1) / (T−1)^m
       ≅ R[U]/(U^(m−1), ((1+U)^d−1)/U).
```
The isomorphism sends 1 to T−1 and uses cancellation in the polynomial ring before taking the quotient. The quotient is torsion, since over the fraction field the derivative of T^d−1 at 1 is nonzero.

Set r=m−1. If p does not divide d the quotient vanishes. If a=v_p(d)≥1 and 1≤r<p², the following is an explicit formula for finite Smith factors, omitting units from the final list:

1. In B=R[U]/U^r divide the quotient relation by p^(a−1). The resulting multiplication operator is multiplication by p C(U)+U^(p−1)D(U), with C and D units (omit the invisible U^(p−1) term if r≤p−1). Indeed v_p(binomial(d,k))≥a−v_p(k), and at k=p it equals a−1 because binomial(d−1,p−1) is a unit. Before this point every coefficient is divisible by p after normalization.
2. In its quotient, p and U^(p−1) generate the same ideal, because both C and D are units; below length p−1, p simply vanishes. The U-adic subquotients each have length at most one over R, since after quotienting by U they are over the residue field. Their total length is exactly r, by the determinant p^r times a unit of the normalized triangular matrix. Thus every step has length one, and the p^k image has length max(r−k(p−1),0).
3. Write r=(p−1)b+c with 0≤c<p−1. The normalized nonzero exponents are the positive entries of b repeated p−1−c times and b+1 repeated c times. Pad with zero exponents to r entries, add a−1 to each, and retain positive entries. For the actual trace map, pad the resulting positive list to d−1 with zero (unit) exponents. For r=0, all d−1 exponents in the trace map are zero.

At p=3,d=9,m=4 the nonunit exponents are **1,2,3** (five unit directions as well). At m=7 they are **1,1,1,1,4,4** (two unit directions). Thus different tests on the same carrier can cost mixed precision rather than a uniform loss. Exact p-adic elimination checked 188 small parameter cases. Apply the exponents in the linked product-context lemma only for this explicitly marked bank. The coefficient functional in the released arithmetic proof is not known to supply such a bank or an inter-prime transport.
