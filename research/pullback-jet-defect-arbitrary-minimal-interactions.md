# Jet-kernel defects can begin on any prescribed higher-order interaction

In the ordinary DVR model of the [two-pullback correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bab945297b7f95ba20c73220ecc4c2582ad39c9/research/heraclitus-two-pullback-clipped-defect-correction.md), denote the excess of the raw kernel at precision h over the image of the integral kernel by D_h. It is a finite module, not just a length.

For any finite label set I, assign a finite torsion DVR module M_E to each subset E of size at least two. There is a bank of surjective maps F_i from one finite free module to finite free targets, such that for every subfamily S and every precision h≥1,

    D_h((F_i)_{i∈S}) ≅ ⊕_{E⊆S} M_E[π^h].

The construction uses independent coordinate blocks. In particular the inclusion-minimal subfamilies where reduction has any defect can be an arbitrary antichain of subsets of size at least two. Vanishing defect for every proper stack at every precision does not imply vanishing for the whole stack; the omitted interaction can have any torsion type.

## One marked interaction

For one E of size k, enumerate its labels. For one summand O/(π^a) of M_E, use k coordinates, with scalar maps in the first k−1 labels x_1,…,x_(k−1), and use the final label for

    x_1 + ... + x_(k−1) + π^a x_k.

A proper stack omitting the last label is coordinate projection. A proper stack retaining it omits at least one coordinate label; its last output has coefficient 1 in that free coordinate, so it too is split surjective. For the whole stack subtract the first k−1 rows from the last: its matrix is diag(1,…,1,π^a). Its true kernel is zero, and its raw kernel at depth h is the cyclic module of length min(a,h), equivalently the π^h-torsion in O/(π^a). For exact equality of all proper defect data between a zero and nonzero joint model, compare the same construction with a=0 and a>0. The raw reduced maps themselves need not agree for those two models; it is their individual and proper-stack defect modules that agree.

Take the direct sum over every cyclic summand and every E. At label i collect the scalar outputs of all incident blocks as separate named target coordinates. After permuting coordinates, any chosen stack splits blockwise, because rows from a block touch only its own domain coordinates. The full formula follows. All individual maps remain surjective. For a prescribed antichain put M_E=O/(π) on exactly those sets.

## Finite check and what to retain

For a three-label interaction, directly counted all kernels over p=2,3, at depths h=1,2 and exponents a=1,2,3, over all eight subfamilies. All 96 counts agreed: every proper stack has just the kernel predicted by its free rank; the triple acquires exactly p^min(a,h) kernel points. In the two-pullback identity this entire defect appears on the true kernel of the first two labels, because those two have no correction to transmit. This supplies an exact higher-order obstruction for ordinary DVR jets, not an additional Lean lemma or a Frobenius descent theorem.
