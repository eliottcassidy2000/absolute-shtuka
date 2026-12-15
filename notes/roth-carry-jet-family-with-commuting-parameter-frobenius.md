# Keep the slope jet parameter to preserve the common Roth carry frame

The [squarefree carry frame](roth-carry-squarefree-ghost-frame-with-normalized-height.md) has one integral monomial lift. The [repaired marked output](roth-prime-blind-repaired-carry-common-mark-height.md) is a named differential read of it; simply differentiating its ghosts and dropping the parameter fails the squarefree Frobenius congruence. The missing parameter can be retained in one ring before that contraction. Here is the exact integral fix for the graph datum.

Fix an order J and work in \(R_J=\mathbb Z[X,Y,T]/(T^{J+1})\). For each prime define
\[
 \Phi_p(X)=X^p,\quad \Phi_p(Y)=Y^p,\quad \Phi_p(1+T)=(1+T)^p .
\]
These endomorphisms all commute, preserve the truncated parameter ideal, and are Frobenius lifts: modulo p the image of T is \(T^p\). In first order, the infinitesimal variable is sent to \(pT\) (not to T). The usual ghost construction with these Frobenius lifts is the standard Witt formalism (cf. [Borger, The basic geometry of Witt vectors, I](https://maths-people.anu.edu.au/~borger/classes/copenhagen-2016/references/BGWV1.pdf)); the application and height estimate here concern the same marked Roth form.

Let \(\widetilde F=F((1+T)X,Y)\). At squarefree index n its ghost is
\[
 \Phi_n(\widetilde F)=F((1+T)^nX^n,Y^n).
\]
If \(b_n\) are the original coordinates, the new coordinate is **exactly** \(\widetilde b_n=b_n((1+T)X,Y)\): substitute into every original ghost identity and use the equality of the displayed ghosts. There is no claim that individually extracting a coefficient of T is a Frobenius morphism. The *uncontracted* family with its parameter shares one integral ghost frame; its Taylor coefficients supply the marked reads. This repairs the congruence failure from removing the tangent parameter. No new exceptional prime is introduced by keeping it.

At a single prime, \(\widetilde b_p\) reduces to the whole truncated diagonal-Hasse family of the first Witt carry. Its coefficient identity is just
\[
 [T^j]\widetilde b_p=X^j\partial_X^{[j]} C_{F,p}.
\]
At the released depth n₀, the [full-depth source flow](../sources/project11-roth-full-depth-witt-flow-fixed-rows-and-weight-toll.md) on the first carry after powering uses \(T=t^{p^{n_0-2}}\), with the corresponding powering of the heads. This identifies the same jets that [fit in the original terminal rows](../sources/project11-roth-first-carry-mark-fits-actual-terminal-rows.md), not a new allowance to change the selected point or selector.

## Height is bounded in that same truncated frame

If F has degree a and coefficient 1-norm L≥2, then for any \(j\le J\)
\[
 \|[T^j]\widetilde b_n\|_1
   \le \binom{na}{j}\|b_n\|_1
   \le \binom{na}{j}\,3L^n/n .
\]
Indeed each monomial \(X^iY^{na-i}\) acquires exactly the multiplier \(\binom ij\). For fixed J, the whole packet of retained coefficients has log norm per product degree at most \(\log L+O_{a,J}(\log n/n)\). Truncation is material: evaluating the entire untruncated parameter at 1 would allow an extra exponential contribution \(2^{na}\). The exact repair uses finitely many named coefficients, so there is no reason to pay that unrequested height.

This supplies a single integral lift and a normalized height bound for the *Roth carry jet datum*, not for the terminal witness multiplying it, and not for an absolute shtuka. In particular the prime-independent repair remains a marked linear read after extracting the jet coefficients. Those coefficients have been accounted for in the same chart; this does not imply the contraction commutes with Frobenius or that one common higher-coordinate witness lattice has been constructed.
