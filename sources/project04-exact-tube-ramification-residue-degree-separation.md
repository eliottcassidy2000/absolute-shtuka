# Ramification and residue degree have different jobs in exact tube scalarization

For exact Gauss values on rational tubes, the least unramified extension degree needed for one scalar of degree ≤D is **exactly** the least number of degree-≤D base witnesses needed for their pointwise minimum. More strongly, no amount of ramification can replace that residue degree when the desired values are integers. This is a converse to the [independent-coefficient scalarization construction](https://github.com/eliottcassidy2000/abstract-structures/blob/c886e7be6d367033d901da75480a3023a78f3409/translations/absolute-shtuka/project04-vector-divided-difference-exact-tubes-scalarization.md). It also gives an exact test for fractional targets.

## Setting

Let O be a complete discrete valuation ring with finite residue field k, normalized so v(π)=1. Let E be a finite extension of its fraction field, with ramification e and residue degree f; normalize v on E compatibly. All marked centers a_i belong to O and tube depths t_i are integers. Write g_i(P) for the Gauss value of P(a_i+π^{t_i}X), using +∞ for zero. The generic Gauss value can be included as another target by taking a=0 and t=0. In particular this lets the test enforce a primitive witness bank. Restrict degrees to ≤D; one may also restrict to the base-change of a fixed O-lattice of permitted polynomials.

Take lifts β_1,…,β_f in O_E of a k-basis of its residue field and a uniformizer ω of E. The elements ω^j β_l, 0≤j<e, 1≤l≤f, form an O-basis of O_E: the first nonzero class of an integral element modulo the next power of ω is expanded in the β_l, and iteration using completeness gives an expansion in powers of π with these ef digits. Equivalently, for base coefficients b_jl the valuation of their combination is precisely
```
min over j of (j/e + min over l of v(b_jl)).
```
Indeed different j have different fractional parts. Within a fixed j, after dividing by the least power of π, residue independence of the β_l prevents cancellation.

Expand any scalar as P=Σ_{j,l} ω^j β_l P_jl with P_jl in O[T] of degree ≤D. The substitution on a base-rational tube is defined over O, so apply the coefficient formula and take the minimum over the coefficients of X:
```
g_i(P) = min over j of (j/e + min over l of g_i(P_jl)).
```
Both statements hold unchanged for an allowed lattice, since expansion in the O-basis of O_E extracts elements of that lattice.

## Exact fractional criterion

For prescribed finite heights H_i, all fractional parts must be in {0,1/e,…,(e−1)/e}. For each j independently assign a bank of at most f base polynomials of degree ≤D with the following rules:
- every member has g_i ≥ ceil(H_i−j/e) at **every** tube;
- at each tube with fractional part j/e, at least one member has g_i = H_i−j/e.

An empty bank is allowed when it has no equalities to supply. Negative lower bounds may be replaced by zero. The displayed valuation identity proves necessity and sufficiency; in sufficiency combine all banks using the adapted basis, padding unused entries by zero. Thus the extension's ramification chooses the fractional classes, while its residue degree determines the number of available base witnesses **per class**. If desired, the existing scalar trie can price an individual member or an assigned subset of equality contacts; the bank count is a separate constraint.

For integer targets only lane j=0 can attain equality. It follows that a scalar over **any** E with residue degree f gives at most f base witnesses at the original degree, regardless of e. Conversely, writing up to f base witnesses on residue-independent lifts in the unramified extension achieves all integer targets. In particular the minimal f is the original minimum witness count even if arbitrary ramification is allowed.

## Two checks

* Over Z₂, take depth-two tubes at 0,2,1 and target heights (1,1,0). The base witnesses T and T−2 give the pointwise minimum. A degree-one scalar a+bT with the first two heights equal to one needs v₂(a)=1 and v₂(a+2b)=1, so b is even and the third height cannot be zero. The exact minimum residue degree is therefore **two**, and every totally ramified extension still fails at degree one.
* Over Q₂(√2), take depth-two tubes at 0 and 1. The scalar T+√2 has heights (1/2,0) and generic value zero. Its lane j=1 is the constant 1, supplying the first equality; lane j=0 is T, supplying the second and the generic equality. Here residue degree one is enough, but the ramification must be even.

This compares local scalar and vector tube readouts. It does not show that an unrestricted bank preserves the higher minors simultaneously, or that scalars at different primes arise from one all-place comparison.
