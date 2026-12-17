# Recover the binary transport's route from a bare tournament

The [binary Horner board](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0bb59d6daf6701adc3b4dc7cd0d6b34c5f35f002/sources/project11-binary-tournament-horner-integral-transport.md) stores an arbitrary integral companion in unweighted arcs but keeps an ordered list of shores. The [cyclic determinant](https://github.com/eliottcassidy2000/absolute-shtuka/blob/704d3ccfad9e28c15d97f7331fc9a1b8f22c5447/sources/project11-binary-return-determinant-without-base-shore.md) can forget the base shore, while retaining a mask. Here the mask and all physical labels can instead be recovered from the **unlabeled binary tournament itself**, by adjoining a small canonical scaffold. The observer needs the tournament incidence relation, not merely the ordinary trace or characteristic polynomial of its adjacency.

## Canonical address lemma

Given any tournament on n named vertices, label its data as 1 through n. Put k=ceil(log2(n+1)). Add a directed transitive chain of 2n+2k vertices, in order:
- k signature anchors;
- n guards;
- n+k trailing anchors.

For a data vertex i, its relation to signature anchor j is its j-th binary address bit (data beats anchor for bit one). Every data vertex beats all guards and loses to all trailing anchors. Preserve all old data arcs.

The resulting n-dependent total 3n+2k is strictly increasing in n, so n and k are inferred from the bare order. The **k vertices of largest outdegree are exactly the signature anchors**, without ambiguity at the cutoff:
- Each signature anchor beats all 2n+k later chain vertices, so has outdegree ≥2n+k.
- Each data vertex has at most n guards plus k signature anchors plus n−1 other data wins, at most 2n+k−1.
- Each guard loses to every datum and to each earlier signature anchor, and has at most 2n+k−1 later chain wins.
- Each trailing anchor has at most n+k−1 later chain wins plus exactly n data wins, again at most 2n+k−1.

The signature anchors have a transitive internal orientation, so their order is recovered by sorting their **internal** scores. All non-signature scaffold vertices have address zero; each data vertex has a unique nonzero address. Reading those addresses reconstructs the original named tournament exactly. No quotient, averaging, characteristic restriction, or graph-isomorphism search is required. Counting outdegrees and reading the arcs is polynomial time. This is an explicit way to keep exactly the requested labels after the external marks have been removed.

## Composing with the Witt transport

For the companion construction, order the data vertices in the standard Horner shore order, then in coordinate and contrast-slot order. The desired route and contrasts are therefore known once data addresses are decoded. To avoid an extrinsic convention about the two integers D and L in the raw data order (different factorizations can have the same order), add one delimiter among the data vertices: label it n and orient its arcs to the first ceil(log2 n) addresses as a binary encoding of D, using the remaining data addresses in the standard payload order. From bare n, D is read from the delimiter; the payload order has n−1 vertices and, in the unpadded Horner construction, equals (8L+12)D, which recovers L. The required bits fit since 1≤D<n. All remaining delimiter arcs are fixed freely and do not affect the payload transport.

The data reconstruction is integral, so subsequent evaluation recovers the same companion, its marked return traces, and its [directional Smith test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0d1b9c1e6c0ae4aa27f2b47a809fafc634a1314d/sources/project11-directional-shift-stabilizer-hankel-smith.md) at every prime, including 2. The number of vertices remains O(D·(1+log(1+max |C_ij|))). This is a construction from the **full unmarked incidence structure**, not a theorem that the bare tournament's one-variable spectrum carries the same information.

Cross-archive: the [marked shore versus formal determinant](https://github.com/eliottcassidy2000/absolute-shtuka/blob/704d3ccfad9e28c15d97f7331fc9a1b8f22c5447/sources/project11-binary-return-determinant-without-base-shore.md) separates what the observer needs; the [one-backward-arc trace bank](https://github.com/eliottcassidy2000/abstract-structures/blob/main/matrix-tournament/one-backward-arc-unimodular-trace-bank.md) gives a genuinely spectral alternative on a different carrier; and the [Ferrers valuation read](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/frieze-orientation-square-class-and-ferrers-color-layers.md) illustrates why distinct phase addresses matter. This removes the external labels, not the final Witt nonvanishing obligation.
