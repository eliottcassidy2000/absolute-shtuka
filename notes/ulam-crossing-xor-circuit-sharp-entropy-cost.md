# The entropy price of replacing crossing parity partitions by independent digits

This tests the common digit replacement step of [CP-108, §§3–4](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/cfdeba9040f1c585722c84ce6d0e01833cf04a0f/research/intrinsic-comparison/ulam-height-laws.tex), not its theorem for chains. Use entropy in bits. On n independent replicates of m−1 independent bits, let A₁,…,A_(m−1) be the coordinate partitions and A_m their coordinatewise XOR, m≥3. All m partitions have entropy n, every proper subfamily is independent, and the total entropy is (m−1)n. Replace them by B_i revealing subsets of a common bank of independent digits, after any one relabeling. The cost per column is d(A,B)=H(A|B)+H(B|A).

Define J(U) as dual total correlation minus total correlation, explicitly

    J(U) = Σ_i H(U_{−i}) − (m−2) H(U_all) − Σ_i H(U_i).

For A it is (m−2)n. For independent-digit subsets, a digit used in k≥2 subsets contributes (2−k) times its entropy, and a digit used in only one or no subset contributes zero. Thus J(B)≤0.

If one column U_i is refined to (U_i,U'_i), let h=H(U'_i|U_i) and g=H(U'_i|U_all). Each of the m−1 changed deletion entropies increases by an amount in [g,h]. The total entropy increases by g and the one-column entropy by h, giving

    −h ≤ ΔJ ≤ (m−2)h.

Via the common refinement (A_i,B_i), reducing J by replacing A_i with B_i can therefore gain at most H(B_i|A_i)+(m−2)H(A_i|B_i) toward the required drop. Sum over the columns. With no entropy restriction one gets total distance at least n (attained by keeping the m−1 independent columns and replacing the last with a constant). If each replacement preserves the entropy n, the two conditional errors are equal, so the sharp bound is

    Σ_i d(A_i,B_i) ≥ 2n(m−2)/(m−1).

For n divisible by m−1, attain it by taking the first m−1 columns unchanged and making B_m reveal all m−1 coordinates on n/(m−1) replicates and none on the rest. Rotate the sacrificed column across equally sized blocks to attain the matching worst-column bound 2n(m−2)/(m(m−1)) when n is divisible by m(m−1). On each block the other m−1 partitions are independent and form a full product chart, so a single bank really realizes the construction.

For prefixes of the same digit bank, equal entropy forces all B_i to be the same partition B (ignoring zero-entropy digits). Each subfamily of m−1 independent A_i has sum of mutual informations with B at most H(B)=n; sum over the omitted index to get ΣI(A_i;B)≤mn/(m−1). Therefore total distance is at least 2mn(m−2)/(m−1). The same full-coordinate prefix on n/(m−1) replicates attains this bound. For m=3 the respective numbers are n for arbitrary equal-entropy subsets, n/3 per column in the balanced construction, and 3n for a common prefix. The XOR at each replicate can use the four-vertex tournament: toggle (1,3) and (2,4) in a transitive order, giving directed-triangle parity equal to the two input bits' XOR. Larger parity circuits concatenate this marked gate; the entropy proof does not treat their overlaps as independent.

This rules out a sublinear entropy replacement error for crossing parity circuits. It does not rule out a different proof of an extended height translation law or construct a descent map.
