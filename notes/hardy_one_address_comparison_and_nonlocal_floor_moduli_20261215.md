# What the released local update composes, and what its moduli do not

This follows [the independent-label source trace](heraclitus-released-comparison-measured-carrier-independent-frobenius-labels-20261215.md) past its one-address comparison. I read the [MIT archive](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html) part 12, with matching SHA-256 `824760f2607481c851d00aa8c5c52718ac53d715400694bda23120e6219d9334`. The following files are under `Arithmetic/project-zeros/src/P/`.

## Named operation and scope

- `M53654:72` extracts the comparison from `M17243.v105279`; `M53654:140–150` applies it. The full name starts `w883580.Field.v690086.w993584`: the same short symbol appears on several unrelated declarations.
- `M17243:68–82` universally quantifies over the fixed carrier, its jointly uniform label family X and two distinct addresses x,y. It changes the address selection by `Function.update pos α₀ y`, with y outside the current image and the source tile α₀ reading x. The conclusion is an inequality for two evaluations on the **same** assembled carrier. It does not return an element of the new residue alphabet as a function of the old digit, a ring map, or a coherent residue lift. At line 101 it actually invokes joint uniformity for the pair X x, X y.
- In `M53654:104–150` the source already proves the update inequality for *arbitrary injective pos* with that one old address present. The packaged proof at 151–194 schedules tiles at one common stage and telescopes uniform rounds. The declarations at 33–47 certify pairwise separation of tile and stage addresses within the displayed range.

### An asynchronous comparison follows from the same hypotheses

For each tile independently choose a depth j_α in [0,n] and put pos(α)=addr(p,j_α,α). Address separation makes every such selection injective. Advancing any one tile with j_α<n inserts a fresh address, so the same one-address inequality applies. For coordinatewise depth profiles s≤t, the source inequalities therefore imply
```
F(pos_s) ≤ F(pos_t) + Σ_α (t_α−s_α)·cost_α,
```
with cost_α exactly the term at `M53654:101–103` used in the single update. The result is independent of the chosen monotone schedule because both the terminal address selection and the cost sum are independent of its order. Updates of distinct address slots commute as ordinary functions on selections. This is an extension of the displayed proof, not a new Lean replay. It gives composition of *address replacements and bounds*, not a transport law for the arithmetic values stored at those addresses. The result supplies no reverse comparison.

## A nonlocal obstruction in the floor-modulus family

Consider the numerical scheme from the source trace `N_j=G floor(q/(G Γ^j))`. Even asking for one common integer by CRT, rather than a reduction map at every step, cannot be certified by checking consecutive displayed stages, or by **any fixed spacing bound**.

Fix Γ≥2 and a prime ℓ not dividing Γ(Γ−1) with multiplicative order L for Γ mod ℓ. Such orders are unbounded for fixed Γ: primes with orders ≤R all divide the finite product of Γ^j−1 for j≤R. Choose t=ℓ^A, write
```
u_L=t,   u_j=Γ u_(j+1)+1 for j<L,   q=G u_0.
```
Then floor(q/(G Γ^j))=u_j by the radix expansion. Adjacent u's are coprime. More strongly, u_j≠0 mod ℓ for 0<j<L, since u_j≡(Γ^(L−j)−1)/(Γ−1) mod ℓ. But u_0 and u_L are both 0 mod ℓ. Prescribe the residue 0 at every stage j<L and the residue G at stage L. Every pair except (0,L) is compatible: pairs not involving L are identically zero, and each intermediate u_j is coprime to t, so its modulus meets N_L in exactly G. The two endpoint residues disagree modulo Gℓ, so there is no common integer. Taking A large makes all moduli large relative to Γ. Taking L large moves the sole failure beyond any chosen spacing.

For example Γ=3 gives u=(40,13,4), with endpoint gcd 4 but adjacent gcd 1. The residues (0,0,G) pass the two adjacent checks and fail globally. This is an arithmetic test on the displayed floor-modulus formula, not an assertion that every such choice is an admissible input to the entire analytic construction. It is independent of the much simpler **independent residue labels** obstruction in the actual measured law. A proposed refinement in this numerical model would need to name its nonconsecutive overlap checks or impose extra structure that forces them.
