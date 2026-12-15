# The linear kernel's Smith spectrum counts which Witt columns survive

The [kernel toll](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2107af093cf67180e5f43adbcec4a77a68068d4c/sources/riemann-marked-frobenius-column-repair-kernel-toll.md) bounds how many digits a marked column loses when the clocks are not changed. The [independent retuning test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6497a723445bee553f634e9c57da53411053de08/sources/witt-frame-finite-digit-retuning-without-exact-commutation.md) allows changing the clocks instead. Here retain the original finite joint action and count all candidate columns, simultaneous independent marks, and partially repairable reductions. This refines a worst-case toll to the whole Smith spectrum. The [pinned Lean row completion and caller](https://github.com/eliottcassidy2000/absolute-shtuka/blob/06e6ea0ce2b6e4e569b9029e5fe0baa0845c88aa/sources/heraclitus-witt-frame-marked-frobenius-overlap-digit-gate-20261215.md) do not supply the finite joint action assumed here.

Let G act exactly and semilinearly on a finite free module L over the unramified Witt ring R. Let K be the kernel on coefficients, H the coefficient image, S=R^H and q=|S/p|. For generators s of K take the R-linear stacked displacement
```
D_K : L -> ⊕_s L,   v |-> ((s−1)v)_s.
```
Let r be its kernel rank and c_1,...,c_(n−r) the valuations of its nonzero Smith factors, including zeros. Write A_k=(L/p^k)^G and B_(k,j) for its reduction image in L/p^j, 1≤j≤k. Then
```
|A_k|       = q^(kr + Σ_i min(k,c_i)),
|B_(k,j)|   = q^(jr + Σ_i max(0,j−max(0,k−c_i))),
d_k         = r + #{i:c_i ≥ k}.
```
Here d_k is the maximum number of members of A_k whose residue columns are independent over R/p. The number of ordered m-column banks having that independence is
```
 (|A_k|/q^d_k)^m · ∏_(0≤i<m) (q^d_k−q^i)
```
for m≤d_k, and zero for m>d_k. In B_(k,j), exactly q^(jr) reductions are those of *exactly* fixed columns. Thus the number can distinguish models with the same largest kernel loss.

## Reasons for the formulas

For a nonzero Smith coefficient p^c, the condition in its coordinate is p^c x=0 modulo p^k. Its solutions are exactly the multiples of p^max(0,k−c). Reducing modulo p^j gives the displayed coordinate length. The r kernel coordinates are unrestricted. This proves the corresponding lengths over R for K-invariants and their images. It also proves that these lengths and the c_i are independent of the chosen generating set: all k determine the whole multiset by taking successive differences.

Although the chosen Smith basis need not be stable under H, the modules (L/p^k)^K and their images at all smaller precisions have a genuine semilinear H-action, because K acts trivially on them. Finite étale Galois descent therefore applies to each of these modules and their reduction maps, *including torsion modules*. The invariant functor on this semilinear category is exact: one can lift a fixed image to any preimage and use the trace-one projector Σ_h h(θ·), with Tr_(R/S)(θ)=1, to make the preimage fixed without changing its image. Descent changes the residue cardinality base to q without changing the lengths. At j=1 the descended image has dimension d_k, and extending scalars from S/p to R/p recovers the full K-image, so linear independence of the fixed residue columns can be counted over S/p. Every independent residue bank lifts in the stated fiber sizes. Finally L^K is saturated in L, and exact descent makes L^G free of rank r over S with the same injective reduction into L/p^j; its residue image therefore has size q^(jr). This argument does not claim a canonical Smith basis.

## Same maximum loss, different independent-frame populations

Every c>0 can be realized by a single augmentation summand. For the cyclic group of order p^c, the ideal I=ker(R[C_(p^c)]→R) has exact invariant rank zero and precisely one positive displacement exponent c. To see this without a Smith computation, let a mod p^k be a fixed vector of the cyclic permutation on the group ring lying in the reduced augmentation ideal. All its coordinates must be equal mod p^k. A common value x is eligible precisely when p^c x vanishes mod p^k. Conversely all such constant vectors are in the reduced ideal, since the integral augmentation map is split surjective as a map of R-modules. This reproduces length min(k,c) at every k and hence the claimed single exponent.

In particular arbitrary lists bounded by a are realized by a direct sum of these augmentation ideals for the quotients of C_(p^a), with any number of trivial summands. One may add a nontrivial unramified coefficient action on all coordinates to keep the example semilinear. For p=2 take K=C4 and L=R⊕I(C2)⊕I(C4), with unramified quadratic coefficient action fixing Z₂. Then r=1 and the positive exponents are 1,2. The first three precisions have
```
k           1    2    3
|A_k|       8   32   64
d_k         3    2    1
```
Thus there are 42 ordered independent two-column banks at one digit, 384 at two digits, and none at three digits even though there are more individually valid columns. At k=3,j=2, eight distinct two-digit reductions survive, and exactly four can be matched by exact columns. Neither the order of K nor the maximum loss two records these rank changes.

The calculation concerns finite local semilinear marks, not global arithmetic descent or a verification run of the Lean source.
