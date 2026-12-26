# M55674: ramification filtration and exact multibranch gluing Smith ledger

Original pinned [M55674.lean](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M55674.lean#L1986-L2150); reading edition [ValuationsFieldDegreesAndSpecialization](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b/Edition/P/AdditionalResults/V/ValuationsFieldDegreesAndSpecialization.lean#L1992-L2156). Read the full w985672, w405001, w708163 and w513091 in original, corresponding edition through the lies-over proof (source tail original also read). No Lean compile performed.

- w985672 / place_isDiscreteValuationRing: surjectivity onto the integer-valued group gives pi of valuation exp(-1). It is irreducible by integer log additivity and factorization x=pi^ord(x) times a unit. Thus the valuation subring is a DVR.
- w405001 / place_maximalIdeal_ne_bot: DVR is not a field.
- w708163 / place_extension_unit_ball_iff: positive ramification e gives ord_w(a)=e ord_v(a); both weak and strict balls pull back exactly, with zero separated before integer exponent arguments.
- w513091 / exists_heightOnePrime_of_extension: in the Dedekind integral closure S, every element is integral in the upper valuation ring. Pull back its maximal ideal to a nonzero prime P, using a base uniformizer to witness nonzeroness; strict ball equivalence gives lies-over. Localizing S at P embeds in the upper valuation ring; since the latter is proper, equality follows from the valuation-subring lemma, then surjective normalized valuations are equal. This is a local algebraic reconstruction, not the proposed global shtuka.

## Exact new finite gluing law

Assume a DVR R with uniformizer pi and fraction field K, S a finite Dedekind integral closure over R, and distinct named primes P_i over pi with ramification e_i>=1 and residue degree f_i. For j_i>=0 let Q=direct_sum S/P_i^{j_i}, and C=Q/image(R), diagonal residue map. Zero j_i contributes the zero factor. These are finite-length R-modules.

The kernel of R->Q is (pi^m), m=max_i ceil(j_i/e_i) (m=0 for no constraints). Indeed each ordinate multiplies by e_i, so contraction of P_i^{j_i} is (pi^{ceil(j_i/e_i)}). Thus CRT is surjective from S, but need not be from R.

More strongly, for all r>=0,

**length_R(C/pi^r C) = sum_i f_i min(j_i,e_i r) - min(r,m).**

Proof: Q/pi^r Q decomposes into S/P_i^{min(j_i,e_i r)}, because pi generates P_i^{e_i} in that local ring. The P_i factors have successive residue-field layers of R-length f_i. The image of R in that quotient has kernel pi^{max_i ceil(min(j_i,e_i r)/e_i)}=pi^{min(r,m)}. Quotienting by it gives the formula. In particular length(C)=sum f_i j_i-m and the number of Smith cyclic factors of C of exponent >=r is the first difference at r, exactly

sum_i f_i min(e_i,max(0,j_i-e_i(r-1))) - 1[r<=m].

This determines the full local obstruction, not just number of possible residues. Since R is a PID the invariant factors classify C. It also shows that repeated precision traces can recover the multiset of lengths but not necessarily the named primes or ramification data: e=1,f=2,j=2 and two e=f=1,j=2 branches both have C=R/(pi²). Both map the same diagonal base register into two free length-2 coordinates yet their residue-field structures differ. To retain actual descent one must retain the named residue algebra and multiplication.

For one totally ramified branch e, f=1, j=qe+s (0<=s<e), Q as R-module has s copies of exponent q+1, e-s copies of q (omit zeros); diagonal R removes one copy of maximal exponent. This includes e=1, q=0 and s=0. A concrete realizable model is S=k[[t]], R=k[[t^e]], pi=t^e; basis t^a, 0<=a<e, gives these lengths directly.

This connects prior Zeckendorf/Ferrers carry work with named branch Smith contraction and the earlier square-discriminant height law: ramification is a horizontal-to-vertical rescaling of the exact filtration but its quotient has an explicit residual. It is neither a construction of global Frobenius descent nor a computation of the missing real-valued rank/dimension axioms.
