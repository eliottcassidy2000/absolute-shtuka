# Project Zeros: linear stability of the sharp finite-atom rounding bound

Continue the [exact weighted atomic bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b136cf684fd70416bc4af66cc5c2784b036e0999/sources/heraclitus-project-zeros-sharp-atomic-phase-loss.md). The [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) and alternate [reading edition fdcd369](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/fdcd369af82144e9543786706ea52100278ceea6) were checked; the alternate head is unchanged.

## Original metric edge and scope

The original [M06609.w559687 and w850398](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L45-L57) identify the squared metric under two monotone scalar maps on a common measure with the corresponding integrated square, by changing variables on the paired measure. The [next edge, w996392/w743507/w387374](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L58-L78), gives Lipschitz propagation under scalar compression, applies it to clipping, and identifies clipping cost exactly by integrating max(|x|−A,0)^2. Thus the following new estimate diagnoses rounding of the **clipped** pooled measure, not the clipping term. The [additive and shift wrapper](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M12300.lean#L55-L72) still passes exact first moment at the minimizing phase through the marked output.

## Boundary stability

Work in one unit residue circle (scale Q=p^e). At the distinct ordered rounding boundaries b_i the positive weights are w_i; put W=sum w_i and w=min w_i. Write E for the aggregate squared loss, E_* for its minimum, and
```
B = W/12 − Σ_i w_i³/(12W²),       Δ=B−E_*.
```
With the same cyclic weight list choose the unique extremal boundary arrangement modulo rotation, its gaps being (w_i+w_(i+1))/(2W). Up to common rotation and with the same order and labels, every boundary is within WΔ/w² of its extremal location whenever Δ < w³/(16W²). The order Δ, rather than sqrt(Δ), is sharp for fixed positive weights.

Proof: write c_i for the mean of the two one-sided derivatives at b_i, which are c_i+w_i and c_i−w_i. The preceding weighted bound in its strengthened form gives Δ≥Σ w_i c_i²/(4W²), so the assumed range implies |c_i|<w/2. Thus the derivative crosses zero within every cell (b_i,b_(i+1)), whose length ℓ_i is at least w/(2W). Let m_i be the value at that cell minimum. Within the cell E−E_* equals (E')²/(4W)+(m_i−E_*). Integrate and telescope the cubic derivative jumps as in the sharp atomic proof:
```
Δ = Σ_i w_i c_i²/(4W²) + Σ_i ℓ_i(m_i−E_*).
```
At b_i the two neighboring cell minima differ by c_i w_i/W, by subtracting their two distances to the common boundary value. Every m_i−E_* is nonnegative and at most 2WΔ/w, giving |c_i|≤2W²Δ/w². Finally, the actual gap differs from the extremal gap by (c_(i+1)−c_i)/(2W). This telescopes, so after one rotation the signed displacements are precisely c_i/(2W), proving the claim. In fact their weighted sum is zero: integrate E' over one period, and telescope its square divided by 4W on the smooth cells.

For two unit masses at separation 1/2−ε, the best mean-square cost is (1/2−ε)^2/2, hence Δ=ε/2−ε²/2; the least maximum displacement after common rotation is ε/2. That proves sharp linear order without a limiting zero-weight atom. In original units the boundary errors divide by Q, while squared loss and its deficit divide by Q².

This is a quantitative source-compatible common-scale result, not an independent Lean proof of the stability lemma, a new cross-prime transport, or a reconstruction of absolute shtukas.
