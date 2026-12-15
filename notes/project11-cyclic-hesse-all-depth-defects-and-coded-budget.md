# Cyclic Hesse defects are exactly cyclic coboundaries after the axis reads

Extend [the Hesse defect torus and ten coded reads](https://github.com/eliottcassidy2000/math/blob/f7a5553fbf7f71b4c318df693dc9666fec9f77a0/research/project11_q4_hesse_defect_torus_and_ten_coded_reads.md) to n≥3 with p not dividing n, over an unramified Witt ring or any finite truncation with finite residue field F_q containing a primitive nth root. The distinguished sides and their unit frame are supplied. This is not a reconstruction of the cross-prime pivot.

Work relatively to the marked toric chart, with A_0=B_0=1 and unit deviations in U=1+pW. The n² defects are d_ij=A_i B_j C_(i+j), after relabeling the third side. Put
```
h(i,j) = d_ij d_00 / (d_i0 d_0j).
```
The **complete all-depth condition** on a proposed unit array d is the cyclic cocycle law
```
h(i,j) h(i+j,k) = h(j,k) h(i,j+k)
```
on the named group Z/n. Normalization h(i,0)=h(0,j)=1 follows from the definition. No separate symmetry constraint is needed. If this holds there is exactly one normalized chart realizing d at the given precision, with an explicit compatible inverse.

Indeed for an actual chart h(i,j)=c_(i+j)/(c_i c_j), where c_i=C_i/C_0, so the law is necessary. Conversely put S_i=∏_k h(i,k). Multiplying the cocycle identity over all k and using that j+k permutes the group gives
```
h(i,j)^n = S_i S_j / S_(i+j).
```
Taking the unique nth root in U (Hensel, since n is a unit) proves h(i,j)=c_(i+j)/(c_i c_j) with c_i=S_i^(-1/n). Then C_i=d_00 c_i, A_i=d_i0/C_i and B_i=d_0i/C_i. The formula and uniqueness work in every truncation and commute with reducing precision. A single bad projected equation is not removed by getting more unit digits.

For a concrete freely choosable bank of size 3n−2 use the axes plus h(i,1) for i=1,…,n−1. They determine the products along the labeled cyclic recurrence, solve once for c_1^n, then recover every c_i. Explicitly if t_i=h(i,1), take c_1^n=(∏_(i=1)^(n−1) t_i)^(-1), and c_(i+1)=t_i c_i c_1. Thus the entire array can be tested by exact relations, not just by matching tangent ranks. This clean number agrees with [the cyclic rigidity result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/603d02ea46b314c785884398935933ce07f2bf12/sources/fermat-project11-hesse-rigidity-seven-mixed-secants.md).

## Exact coded cost for one wrong digit

Let r=3n−2. If reads are allowed to be arbitrary F_q-linear combinations of the named first-digit defects, *the worst-case exact number of reads with one changed answer*, even adaptively, is r+z, where z is the least positive integer satisfying
```
r+z ≤ (q^z−1)/(q−1).
```
Pad an adaptive tree to length N. For each input the uncorrupted transcript and all N(q−1) single-answer alterations yield distinct transcripts (take the first differing answer), and transcripts for different inputs cannot overlap. Therefore q^(N−r)≥1+N(q−1). For the upper bound, use a parity-check matrix with N distinct projective columns spanning F_q^z (choose a basis among them). Its kernel has dimension r and minimum distance at least three. Compose an encoder with the r freely choosable first digits. This is precisely a fixed bank of allowed coded queries.

Because n divides q−1 and n≥3, z is either 2 or 3: z=2 exactly when 3n≤q+1, and otherwise z=3. For example n=3 over F4 needs 10 reads, n=5 over F16 needs 15, and n=7 over F8 needs 22. One erasure instead costs r+1, by the same dimension count after deletion and a single global parity check. These are symbol counts, not physical named-secants counts; compare the [minimum shapes of named erasure failures](https://github.com/eliottcassidy2000/absolute-shtuka/blob/78a4e378b6fd8d42c02e0b445a0f812044d28834/notes/project11-cyclic-hesse-erasure-distance.md) in characteristic two.

Archive checks: the [tournament seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/tournament-rooted-integral-seams-carry-and-precision.md) is a warning not to divide away torsion without a unit (here n is a unit); the [two-axis quotient](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/project11-two-axis-quotients-to-finite-mark-jointness.md) likewise needs one witness shared across axes; the [punctured Witt spread](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/witt-shared-mark-blocking-spread.md) deals with genuine common subproducts, whereas here the cyclic averaging constructs the whole defect array from one shared unit chart. The [Gilbreath simplex certificate](https://github.com/eliottcassidy2000/math/blob/dd1732d18d24f1bb846417184cd0b9a8e027a4ba/research/weil_gilbreath_248_gap_two_cooling_cones_fault_price.md) uses a similar coding step only after proving its own unsafe subspace; higher precision by itself does not certify the prime cap.
