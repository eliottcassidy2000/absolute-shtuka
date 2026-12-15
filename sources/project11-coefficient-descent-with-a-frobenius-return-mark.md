# Which coefficient can survive a Frobenius-equivariant descent?

[Euler's field-change source map](https://github.com/eliottcassidy2000/math/blob/d46b8aac654c7bfb8e488e1e1ad2a5f9d132c804/research/abc-witt-coefficient-descent-common-functional-budget.md) pins [P.M63074:31–115](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M63074.lean#L31-L115). That proof applies one linear coefficient functional to a marked polynomial; its Witt lift substitutes powers of variables but does not take powers of scalar coefficients. Thus the chosen functional need not commute with scalar Frobenius. Here is the exact stronger test, in a separate finite/unramified model, if a proposed reconstruction wants that same functional also to commute with a named Frobenius return.

## Exact preserved precision

Let \(A=W(\mathbb F_{p^a})\), \(B=W(\mathbb F_{p^b})\), \(a\mid b\), with absolute Frobenius \(\sigma\). The same statements with precision one use the residue fields. For a return \(\sigma^r\), put \(g=\gcd(b,r)\), \(d=\gcd(a,g)\), \(h=\operatorname{lcm}(a,g)\), \(C=W(\mathbb F_{p^g})\) and \(E=W(\mathbb F_{p^h})\).

Every \(A\)-linear functional \(B\to A\) is \(\ell_c(x)=\operatorname{Tr}_{B/A}(cx)\) for a unique \(c\in B\), because the unramified trace pairing is perfect (its reduction is the separable finite-field trace pairing). It intertwines \(\sigma^r\) on the two rings iff \(c\in C\): apply Frobenius to the trace expression and use nondegeneracy. For any marked coefficient \(x\) the smallest possible valuation of \(\ell_c(x)\), as \(c\) ranges over \(C\), is exactly
\[
v_p(\operatorname{Tr}_{B/E}(x)).
\]
If this last trace vanishes, all equivariant reads vanish. Proof: write \(y=\operatorname{Tr}_{B/E}(x)\). The \(A\)-span of \(C\) is \(E\), by finite-field compositum and Nakayama. Thus the ideal spanned by \(\operatorname{Tr}_{E/A}(cy)\) for \(c\in C\) is the same as for all \(c\in E\), where perfectness gives the minimum \(v_p(y)\). At least one member of the original bank attains that minimum. This gives the precise kernel at each finite output precision, with no independent choices at different iterates.

For example take \(a=1,b=p^t,x=1\), a coefficient already fixed under every Frobenius. If \(\gcd(b,r)=p^j\), the best equivariant output has valuation \(t-j\). Thus even a fixed unit is invisible mod \(p\) unless the return is long enough; the loss is a trace multiplicity, not movement of \(x\).

## When the comparison is also a retraction

If the comparison must be the identity on base constants, impose \(\ell_c(1)=1\). For \(c\in C\) this is
\[
[B:E]\operatorname{Tr}_{C/W(\mathbb F_{p^d})}(c)=1.
\]
The trace in this formula is surjective, by the same finite-field pairing and Nakayama. Consequently an equivariant retraction exists **iff** \(p\nmid[B:E]\). This is an additional integral condition and is not required in the published field descent.

## One functional on several marked coefficients

For each mark with finite individually achievable precision, divide its trace to \(E\) by the relevant power of \(p\). Preserving that optimal valuation is now the nonvanishing of one \(\mathbb F_{p^d}\)-linear map on the residue coefficient \(c\in\mathbb F_{p^g}\). Its bad set is a proper linear subspace. With \(q=p^d\) and \(g/d\ge2\), at most \(q\) such marked conditions can always be met simultaneously; \(q+1\) can defeat every \(c\). Indeed \(q\) proper subspaces have union of size at most \(1+q(q^{g/d-1}-1)\), while the \(q+1\) hyperplanes through a fixed codimension-two space cover the vector space.

For **normalized** reads, when the retraction condition is feasible, the allowed residue coefficients form an affine hyperplane not through the origin. Each nonzero linear bad condition restricts there to a proper affine subspace or the empty set. Thus at most \(q-1\) marked conditions are guaranteed simultaneously; \(q\) parallel bad hyperplanes can cover it. Both obstructions actually arise in this model: choose the desired linear forms from the perfect trace pairing of \(\mathbb F_{p^g}/\mathbb F_{p^d}\); realize them as \(\operatorname{Tr}_{E/A}(cy)\) with \(y\) in \(C\) (the residue fields of \(A,C\) are linearly disjoint over their intersection), and lift \(y\) by the surjective trace \(B\to E\). If \(g=d\), the coefficient space is one-dimensional and any nonzero residue multiplier, including the unique normalized one when feasible, preserves all individually feasible marks.

These are conditions on a single unramified comparison, not an identification of the field extension in the release with this model. They explain precisely why the released existence of an unconstrained coefficient functional is not already a common Frobenius-equipped descent.
