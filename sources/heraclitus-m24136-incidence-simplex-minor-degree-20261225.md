# w441410 bounded incidence polynomial: simplex bank and optimal linear syzygy degree

2026-12-25. Actual original source [M24136 L1152–1460](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M24136.lean#L1152), especially w310495 (degree-bounded polynomial relation), w496800 (base-field relation via separating linear coordinates), w060629 (binomial count), w674421 (nonzero lift), w441410 (incidence polynomial). Reading edition at [ChowFormTransportAndDegreeBounds.lean](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/C/ChowFormTransportAndDegreeBounds.lean), same statements exists_bounded_polynomial_relation2, exists_bounded_base_field_relation, exists_choose_lt_succ_pow, sum_renamed_mul_powers_ne_zero, exists_bounded_incidence_polynomial. Prior w887798/w497078 use this degree bound; no global construction asserted.

## 1. Optimal syzygy degree
Source inductive w310495 picks first pivot and clears it by pair products, doubling e per row and adding e on reconstruction; witness B=(2^r−1)e. For a matrix of r rows, J>r columns over polynomial ring R=E[X], each entry degree≤e, replace with maximal rank minors. Let rank over fraction field be h≤r. Choose h independent columns/rows with invertible h×h minor A, plus one other column b. Put l_b=det A and l_selected=−adj(A)b in the chosen rows, other coefficients zero. This relation holds over fraction field on every row because all columns lie in the chosen rank-h span and chosen row restriction is injective there; hence over R. Degree of all l≤he≤re, nonzero, support≤h+1. Rank zero gives a unit relation. The ring can have infinite variable set: finitely many entries use finitely many variables, and is a domain. This is optimal as uniform bound: r equations l_i−X^e l_(i−1)=0 for i=1..r in r+1 columns force l_i=X^(ie)l_0, and a nonzero relation has degree at least re. No certificate of lower bound for the special Chow matrices.

w496800's separating E-linear forms recover polynomial relations in a finite rank coefficient span V, so the identical replacement gives B=re there, too. In source w441410 with its f, set d=(m+1)f, r=binom(βd+m,m). The lifted incidence polynomial degree is now ≤(r+1)d instead of 2^r d.

## 2. Simplex instead of rectangular exponent bank
There is a stronger independent replacement of the w060629 box. Choose d≥1 with
   binom(d+m+1,m+1) > binom(βd+m,m)=r.
For β≥1 it suffices d=max(1,(m+1)(β^m−1)): binom(d+m+1,m+1)=(d+m+1)/(m+1) binom(d+m,m), while ratio binom(βd+m,m)/binom(d+m,m)=∏_(i=1)^m (βd+i)/(d+i)≤β^m, strictly if β>1,m>0. β=0 works with d=1. For actual arithmetic parameters choose the first d by exact integer binomial comparison instead.

Keep the same pivot j with w_j≠0, the same auxiliary linear forms L_a=−Σ_{i≠j} X_i Y_(a,i), a=0,...,m. Instead of gamma in {0,...,f}^{m+1}, take all gamma≥0 with |gamma|≤d. Define
   G_gamma=∏_a L_a^(gamma_a) X_j^(d−|gamma|).
All coefficient polynomials in X are homogeneous degree d; Y-degree≤d. After evaluating X=w, every coefficient belongs to the very same degree-d span of rank≤r from the source hypothesis. There are binom(d+m+1,m+1)>r columns; by §1 choose relation l over E[Y_(a,i≠j)], degree≤rd, with ≤r+1 nonzero entries. Form
   Q(Y)=Σ_gamma l_gamma(Y_nonpivot) ∏_a Y_(a,j)^(gamma_a).
Distinct pivot monomials cannot cancel, precisely the argument of w674421; Q≠0. At incidence tuples satisfying Σ_i w_i Y_(a,i)=0 for all a, G_gamma(w,Y)=w_j^d times this pivot monomial, so polynomial relation gives w_j^d Q(Y)=0, then Q(Y)=0. This is exactly w929671 via original w409050 (incidence_vanishing_of_eval_zero); no multiplicity claim beyond source's incidence predicate. All Q coefficients are in E. Total degree≤(r+1)d. Nonzero gamma support ≤r+1 bounds number of distinct pivot monomials rather than total monomials of Q.

The sharp polynomial relation and simplex bank are separate improvements to the *existential degree bound*, not a claim that lower degree proves a global shtuka or gives coefficient-height control. w887798 divisibility then inherits the smaller uniform B for its normalized Chow form. No Lean compilation attempted.

Next: w917728 normalized Chow form and w197271 irreducible incidence converse, which are distinct from this elementary bank. Prior w497078 finite support chart now uses smaller B, but the negligible ideal argument itself is unchanged.
