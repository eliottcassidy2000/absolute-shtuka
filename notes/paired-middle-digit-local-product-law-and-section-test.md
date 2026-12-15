# Multiplication of transported digits: exact local bias and a section test

Use the [minimal ring-lift calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2f1df9a438781420bd75c60c9141fba457c03118/notes/minimal-ring-lift-for-the-paired-middle-digit.md): chart period q=mMv, H=(I:Mv), and lift R/qH→R/qR. This assumes that the representative really is carried through the comparison. It does not show that the released source uses that convention.

## Multiplication of independent lifts versus a reused input

At a DVR place write the chart depth as a, lift depth as n≥a, uniformizer π and residue cardinality Q. Let X,Y be independent uniform lifts mod π^n of fixed chart entries x,y mod π^a.

1. If at least one chart entry is nonzero, let s=min(v(x),v(y))<a, assigning value a to a zero chart. Then XY is uniform on its product coset modulo π^min(n,a+s). Indeed take the lower-valuation factor as X. Given X, the other factor's varying part maps uniformly onto the ideal π^(a+s), and varying X does not change that coset, since the other chart has valuation at least s.
2. If both chart entries vanish, XY=π^(2a)UV. There is no varying part when n≤2a. Otherwise let L=n−2a and W=UV mod π^L for independent uniform U,V. For integer 0≤j≤L,
`
Pr(v(W)≥j)=Q^(−j) [1+j(1−1/Q)].
`
To see this, sum over v(U)=0,…,j−1 and then v(U)≥j. At each finite valuation the unit part is uniform by invariance under unit multiplication. The mass at valuation j<L is (j+1)(1−1/Q)^2 Q^(−j). Comparing with uniform on R/π^L, the only deficit is at valuation zero (valuation one can tie at Q=2); therefore the exact total-variation bias is (Q−1)/Q², independently of L≥1. On the minimal ring lift the chart-conditioned transported mark is a bijection with its kernel coset, so this is also a discrepancy in the marked product.
3. The preceding bias is not the law for using the **same** lift twice. For example take R=Z, m=1, M=2, v=3, and I=(27). The 54-state lift has at 3 chart depth one and lift depth three. Two independent zero-chart factors multiply to 0,9,18 mod 27 with respective probabilities 5/9,2/9,2/9; reusing one zero-chart factor gives its square with probabilities 1/3,2/3,0. Both underlying chart reads are exactly zero, but the output test “18 mod 27” distinguishes the two protocols. Under a uniform global lift, disjoint places factor by CRT conditional on the charts, so this is a local falsifier, not an inference from marginal phase balance.

## Additive and multiplicative sections are different

For any order R (not necessarily Dedekind), the projection R/qH→R/qR has an additive section iff qR+H=R; the same condition characterizes a **not necessarily unital** ring section. For necessity take z lifting the image of 1 under an additive section. Then qz∈qH, so z∈H by cancellation in the order; also z≡1 mod qR. For sufficiency CRT gives R/qH≅R/qR×R/H, and insertion with second coordinate zero is a ring section. A **unital** ring section is impossible unless H=R: it would send q·1=0 upstairs to q·1, forcing q∈qH. Thus a carry can disappear after a CRT gauge without making that gauge preserve the common unit of a nontrivial lift.

**Source-facing discriminator.** Feed a zero-chart pair with enough remaining precision and check whether the computation recanonicalizes, transports two independent lifts, or reuses a lift. The three cases have different predictions above. A mark that stores only the product of canonical charts cannot implement that discriminator.

## Archive draws

- [The t(r)ienerment formalization](https://github.com/eliottcassidy2000/math/blob/e6b93311eeb95d9363292ccf8a17bfc0f620cf60/06-writeups/trienerments.tex): fixing a distinguished coordinate before quotienting is part of the operation, much like the chart being fixed before lift multiplication.
- [Flagged Macaulay leading law](https://github.com/eliottcassidy2000/math/blob/e2ed51e235ea61d18e2d5068a34ccea6d3581338/01-canon/theorems/THM-2927-general-width-flagged-macaulay-leading-coefficient.md): a special flag can cancel leading contributions; here the both-zero flag is the only exceptional independent-product law and should be tested separately.
- [Affine Collatz Haar coalescence](https://github.com/eliottcassidy2000/math/blob/a7657796249d68011d67f3f321de72cd26f06813/01-canon/theorems/THM-4581-haar-coalescence-affinely-related-collatz-orbits-merge-almost-surely.md): two inputs driven by the same Haar seed are not two independent experiments. We retain exactly that distinction in the square test.
