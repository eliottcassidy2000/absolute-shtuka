# One full-depth Witt flow transports the cheap Roth jet

The [depth-two compensated derivation](project11-roth-compensated-jets-preserve-the-actual-bounded-relation-rows.md) fixes the actual two relation coordinates, rather than only the thin graph. At depth n>2 its action on the weight-one powered coordinates cannot be the restriction of an ordinary derivation of the raw ring: such derivations kill pth powers. A higher coefficient of a single full-depth Witt flow is the required replacement.

## Exact substitution in the released variables

For Witt vectors X,Y,Z over the characteristic-p universal coordinate ring with parameter t, let \([t]\) denote the Teichmüller vector. Use
\[
 X'=(1+[t])X,\quad Y'=Y,\quad
 L=F(X',Y)-F(X,Y),\quad Z'=Z+L.
\]
These are defined at every truncated depth using only Witt operations. The **entire** relation vector is fixed identically:
\[
 Z'-F(X',Y')=Z-F(X,Y).
\]
Thus the substitution fixes every polynomial in the named relation coordinates and every element of the bounded relation span in [M56484:78–87](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56484.lean#L78-L87). This is stronger than preserving evaluation or the ideal of the thin graph. On the power-normalized heads \(H_X=X_0^{p^{n-1}}\), \(H_Y=Y_0^{p^{n-1}}\), it sends \(H_X\) to \((1+t^{p^{n-1}})H_X\) and fixes \(H_Y\). The [actual Roth stage factors](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M10391.lean#L36-L46) therefore remain fixed after truncation modulo \(t^{p^{n-1}}\), keeping the original axis marks.

For n≥2 take the coefficient of \(t^{p^{n-2}}\) after substitution. On the first two originally weighted coordinates raised to \(p^{n-2}\), this is exactly the compensated length-two derivation, transported by Frobenius:
\[
 [t^{p^{n-2}}]\,\Phi_t(Q^{p^{n-2}})
   = ([t]\,\Phi_t(Q))^{p^{n-2}}.
\]
It need not be an ordinary derivation on the full raw polynomial ring. This identifies a named operation at the source depth rather than treating the length-two calculation as its literal restriction.

## Sharp scale of the upper weight toll

Give coordinate j of a slot i its normalized weight \(\tau_i p^{j+1-n}\). Let \(D_\tau=\max_{X^aY^b\in\operatorname{supp}F}(a\tau_X+b\tau_Y)\), and \(\Delta_\tau=\max(0,D_\tau-\tau_Z)\); set \(\tau_X=\tau_Y=\tau_Z=1\) to read the ordinary weighted cap. Then extracting coefficient \(t^N\) raises the corresponding weight bound by at most
\[
 \Delta_\tau\,N p^{1-n}.
\]
To see it, expand \(F((1+[t])X,Y)-F(X,Y)\) in the Witt ring. Every summand is a multiple of \([t]\) (expand the scalar \((1+[t])^a-1\)); hence its sum is \([t]L_*\). Consequently the j-th coordinate of L is divisible by \(t^{p^j}\). Its input weight is at most \(D_\tau p^{j+1-n}\) by weighted homogeneity of the Witt polynomials in the coordinate inputs. The scalar deformation of X contributes no weight increase in the X-variables. In the universal addition \(Z+L\), each term has Witt-weight sum \(p^j\) in its participating Z and L slots; the surplus weight of each L slot using index b is at most \(\Delta_\tau p^{b+1-n}\), while it consumes at least \(p^b\) powers of t. Add these estimates over a product, then over the terms in a polynomial. This gives the bound without assuming homogeneous coefficients in t, discarding possible cancellations, or making any pointwise unit assumption.

At \(N=j p^{n-2}<p^{n-1}\) the toll is \(j\Delta_\tau/p\) at **every source depth**, the same upper price as in the compensated length-two calculation. For any term consisting of one named stage factor or source relation polynomial times a free multiplier, the lower extracted coefficients act only on the multiplier. The remaining check is therefore a bounded multiplier-margin problem in the original terminal recursion, not whether the relation rows survive. This construction does not prove that a carry-repaired terminal witness already has those margins, nor any cross-prime height bound.

The [thin-graph lift](https://github.com/eliottcassidy2000/math/commit/ba03dedcc831cbde7809dbded8535d49dadeabc6) and [nilpotent relation envelope](project11-roth-first-graph-rows-keep-a-nilpotent-head-thickening.md) explain why preserving the exact relation vector matters. The flow retains that vector at all depths even while the individual output slots undergo a nontrivial operation.
