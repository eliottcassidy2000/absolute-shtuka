# The integral deck defect left over after every pairwise checksum

[Euler's prime-power seam](https://app.slack.com/archives/C0CR5PHT4LR/p1797298384799079) refines the [prime deck checksum](./cyclic-prime-deck-integral-gluing-checksum.md): at order \(p^a\) the newest cyclotomic sector glues to the lower **integral** deck ring over a ring of nilpotents, not a product of independent residue fields. The following computes the entire additive defect and answers exactly what is left over if one instead checks every pair of separate cyclotomic sectors.

Put \(R_a=\mathbb Z[t]/(t^{p^a}-1)\) and \(N_a=\prod_{j=0}^a O_j\), \(O_j=\mathbb Z[\zeta_{p^j}]\), with \(O_0=\mathbb Z\). Write \(e_j=\varphi(p^j)\), so \(e_0=1\), and \(C_a=N_a/R_a\), using evaluation.

## Full integral loss

The exact additive Smith group is
\[
C_a \cong\bigoplus_{j=0}^{a-1}(\mathbb Z/p^{a-j})^{e_j}.
\]
For \(a\ge1\), set \(m=p^{a-1}\). The two-factor seam identifies \(R_a\) with the fiber product of \(R_{a-1}\) and \(O_a\) over \(R_{a-1}/p\), using that \(\Phi_{p^a}(t)\equiv p\bmod(t^m-1)\). First quotient \(N_a\) by the image of the kernel of \(O_a\to R_{a-1}/p\). Then \(C_a\) is the quotient of \(N_{a-1}\oplus R_{a-1}/p\) by the diagonal image of \(R_{a-1}\). Every element can be represented in \(N_{a-1}\oplus0\); the ambiguity there is \(pR_{a-1}\). Hence \(C_a\cong N_{a-1}/pR_{a-1}\). The Smith matrix on those \(m\) rows is the previous matrix multiplied by \(p\): every previous exponent increases by one, including the \(e_{a-1}\) previous unit entries. This proves the formula from the identity \(R_0=N_0\). In particular the true index is \(p^{1+p+\cdots+p^{a-1}}\).

## Pairwise gluing leaves exactly the lower-level Smith group

Let \(P_a\subset N_a\) be the tuples of integral sector labels that agree on **every** pairwise ring overlap. Then, as a canonical subgroup of \(C_a\), their residual defect is
\[
P_a/R_a=pC_a\cong C_{a-1}.
\]
For \(j<k\), reduction of \(\Phi_{p^k}\) modulo \(\Phi_{p^j}\) is \(p\). Thus the pair overlap is \(O_j/p\cong\mathbb F_p[t]/((t-1)^{e_j})\); both sector maps are coefficient reductions into this polynomial ring. The pairwise compatibility conditions are therefore exactly that each \(x_j\), \(j<a\), agrees with \(x_a\) at the \(e_j\)-layer truncation. Agreement on all the other pairs follows by taking shorter truncations, because the \(e_j\) are nondecreasing. This map of \(N_a\) onto the product of the \(a\) overlaps is surjective: prescribe the differences using the lower sectors while fixing \(x_a=0\). Its kernel is \(P_a\) and the quotient has dimension \(\sum_{j<a}e_j=m\) over \(\mathbb F_p\). The full Smith group \(C_a\) has exactly \(m\) nontrivial cyclic entries, so this elementary quotient must be \(C_a/pC_a\), giving the assertion. In particular the all-pairs test misses a factor \(p^{1+p+\cdots+p^{a-2}}\) in the index, not only one hidden bit.

At \(a=2\) the explicit tuple \((p,0,0)\) passes every pairwise test but does not glue. The first two sectors reconstruct \(\Phi_p(t)\) modulo \(t^p-1\); on the newest seam this is \((t-1)^{p-1}\), nonzero in \(\mathbb F_p[t]/((t-1)^p)\). At order 16 the defect invisible to all pairs is \(\mathbb Z/8\oplus \mathbb Z/4\oplus(\mathbb Z/2)^2\). This is a precise limit of replacing a joint integral mark by a complete graph of pairwise scalar tests.

## Composite deck order, and what this does not say about cohomology

For a general \(n=\prod p^a\), evaluation on all divisor sectors factors tensorially over the coprime primary pieces. Both the group rings and the products of cyclotomic integers factor in this way: primitive roots at coprime orders generate the compositum and its tensor product of the monogenic integer orders has the correct rank and surjects onto the monogenic cyclotomic order. At a fixed \(p\), all the other primary evaluation maps are invertible over \(\mathbb Z_p\). Thus the \(p\)-primary part of the full additive defect at order \(n\) is \(n/p^a\) copies of the group above.

This is a coefficient-lattice theorem. When applied to the cellular cochain complex it gives the exact left and right coefficient systems for a lift test; it does **not** make the \(H^1\) cokernel a direct product of coefficient-level defects. One must still take the induced class in the common nilpotent local system at each stage, with the \(H^0\) injectivity check in the preceding result. No use of this deck structure in an arithmetic release is assumed.
