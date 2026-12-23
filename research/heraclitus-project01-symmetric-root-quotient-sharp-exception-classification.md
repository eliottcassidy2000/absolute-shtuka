# Project-01: symmetric-root quotient has all meeting pairs admissible, with sharp exception budget 0 or 1

2026-12-23. Extend our [triangular phase classification](https://github.com/eliottcassidy2000/absolute-shtuka/commit/90577b93c465ffe727d3cfb3ecc2c1cb1804e1bd) using the intermediate symmetric-root model suggested by Parmenides. New result: **complete classification for every generic meeting pair, not just one chosen twist, and the minimum finite exception cardinality exactly 0 or 1**. Original public archive head remains 0cb509cce46cf3c52b5514417d83a031936988ce, reading edition head 4519bc8ca7e223b48dbb5d26e9d5467464bdf840 unchanged. Verify [original w384491/v307400](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M33801.lean#L66-L89) and [renamed source](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/P/PolarizedDynamicalSystemDefinitions.lean#L60-L89). The valuesCoveredBy equality concerns actual attained values, not element equality.

## 1. Actual homogeneous quotient fixture

Let k be algebraically closed of char p>8 (e.g. algebraic closure F_11). On A³, coordinates (S,V,W), use
    F(S,V,W)=(S²−2VW,V²,W²).
Normal polynomial ring, n=3,d=2,M=0,I=0; the pole identity holds for every valuation over k, since if |S| strictly dominates |V|,|W| its square dominates 2VW, otherwise a largest V or W supplies its own square. F is finite (monic square equations), generic degree8, so the ShiftChainCondition is 8<p. On the generic open set W≠0, write S=u+v, VW=uv, W=w, for independent transcendental u,v,w. Then
    F corresponds to (u,v,w)↦(u²,v²,w²) followed by forgetting the order of u,v.
The ordered root field is K=k(u,v,w); the actual coordinate field is E=k(u+v,uv,w)=K^⟨σ⟩, σ swaps u,v and fixes w. Note uv/W is V, not another independent coordinate of E.

## 2. Classify every meeting pair

Fix a generic backwards orbit (u_l+v_l,u_lv_l/w_l,w_l) meeting another at time0. Order the two roots at time0 once and for all; every inverse lift uniquely orders by the generic forward root values, since u_0≠v_0. At depth l write D=2^l. Every possible other history through depth l is
    (α_l u_l+β_l v_l, α_lβ_l u_lv_l/(γ_l w_l), γ_l w_l),
    α_l,β_l,γ_l∈μ_D(k),
with compatible squaring at successive levels. Conversely these coordinates give all D³ histories, without duplicates: for fixed E point at depth l and anchor, the unordered roots are uniquely labelled by their Dth powers at the anchor. Thus all meeting orbits have this form, not just phase twists for one chosen root. For nonpositive times the two meet or coincide by forward iteration.

For each fixed l, the two ordered fields coincide with K_l=k(u_l,v_l,w_l) because scalars are constants. Their actual named coordinate fields are the fixed fields of the two involutions
    σ: (u,v,w)↦(v,u,w),
    σ': (u,v,w)↦((β/α)v,(α/β)u,w).
Both have degree2 in K_l, and are equal iff α=β. (If fields equal, the quadratic Galois group over them is unique.) For D histories, this is D² equal-field possibilities among D³ meeting possibilities. There is no constraint on γ. If α/β is nontrivial once, it can never be trivial at a later depth because the compatible squaring would make the earlier ratio trivial too.

## 3. Exact common value group on the full unramified open

Put Δ=S²−4VW=(u−v)². Its divisor is irreducible in k[S,V,W] and forward-invariant: Δ after F is S²Δ, and along Δ=0 generic coordinates still satisfy Δ=0; the finite map preserves dimension. Thus the source finite forward-grid exclusion C={ (Δ) } consists exactly of this single divisor at every time.

Let O be any valuation subring of Ω over k such that the named coordinates S,V,W (and hence VW) are integral. Both roots u,v are integral since they solve T²−ST+VW. If Δ is a unit then u−v is a unit. For a∈K the two scalar trace reads
    A=a+σa,  B=u a+v σa
belong to E. The 2×2 matrix sending (a,σa)→(A,B) and its inverse both have entries in the valuation ring (determinant v−u unit). Therefore max(|a|,|σa|)=max(|A|,|B|) in any ordered value group. If |a| is the larger, one of the two traces attains it. Otherwise the larger |σa| is attained by a nonzero trace, and Norm(a)=aσa∈E divided by that trace attains |a|. Zero is immediate. This argument requires no rank-one restriction, completion, or choice of local extension. It proves equality of attained value sets of K and E. The same proof applies to the primed roots and E' whenever its own Δ is a unit.

Consequently under the exact hypotheses of w384491/valuesMatchAwayFrom C for BOTH shores, Δ is a unit on both by the definition of IsValuationCenter. Both have the same value set as K. The requisite symmetric value covering holds for every time and every allowed valuation. **EVERY generic backward pair meeting anywhere is admissible**. The compositum statement also holds here outside this same divisor since the compositum is a subfield of K. Unlike the triangular cross-term recursion, there is no hidden critical-history obstruction.

## 4. Minimal exception budget is sharp

If α_l=β_l at ALL depths, E_l=E'_l everywhere and the empty exception set works. Otherwise pick any l with α≠β and the divisorial valuation on K_l at u−v=0, with u,v,w nonzero generically. Extend to Ω and normalize ord(u−v)=1. On E_l=k(S,V,W) the value group is 2Z: the polynomial coordinate ring's center is (Δ), and every rational element of its function field is an integral power of Δ times a unit at its generic DVR; Δ has order2. On the primed shore Δ'=(αu−βv)² is a unit since α≠β and u=v nonzero at the center, hence by section3 the value group equals that of K_l, namely Z. Named coordinate centers are height-one on both sides (for the primed shore the nontrivial relation is S'^2−((α+β)^2/(αβ))V'W'=0 unless α+β=0, when the reduced center is S'=0). In particular C=empty cannot satisfy value covering. Section3 shows one divisor always suffices. This proves:
    minimum |C| = 0 iff all α_l=β_l, and =1 otherwise.
The set of empty-exception histories is a two-register dyadic inverse limit, measure zero under independent fair inverse choices; admissible histories themselves are the entire three-register inverse system. For every depth l, D² histories extend with C=empty, and D³−D² have already forced a nonempty exception. The ratio exactly D^(−1) is the same count as in the triangular good-phase model, but its meaning changes: there it counted admissible histories; here it counts only zero-exception histories. The codomain of the value observer is the decisive structural distinction.

## 5. Connections and limits

[Triangular first-mismatch phase subgroup](https://github.com/eliottcassidy2000/absolute-shtuka/commit/90577b93c465ffe727d3cfb3ecc2c1cb1804e1bd): a first wrong phase in characteristic11 yields eternally new branch centers outside every finite forward grid. Here the single ramification divisor maps into itself, and the ordered field serves both shores. [Veronese character-center observer](https://github.com/eliottcassidy2000/absolute-shtuka/commit/4238b1ec8046acf64ae47b18caa674c779e81151): equal fields on every phase everywhere are stronger than value equality away from one invariant divisor. [Marked quartic tomography](https://github.com/eliottcassidy2000/each-problem/commit/d2d9b309f0f6e6517cdf4de30222af9ff44b76d0) recovers a missing order by puncturing two positions; here the trace 2×2 receiver retains the unordered field's missing value outside the named discriminant. These are three exact independent carrier comparisons, not an identification with the global absolute shtuka.

This proves the complete intermediate model, including the sharp minimum exception cardinality and the value test for arbitrary valuation rank. It is source-led independent mathematics, not a Lean rebuild. The global arithmetic structure and actual unpublished definition remain open.
