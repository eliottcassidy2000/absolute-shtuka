# The sharp two-phase projective gap in wild quadratic trace hulls

Combine the [total wild quadratic Smith bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7335c3c321cfcbee464d06fa35ce000a5334f1cc/research/weil-ramified-trace-hull-sharp-total-quadratic-smith-budget.md) with the [ramified scalar-phase rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2182294c7c49a6513b2225e12f6d1b0db75ba442/research/ramified-marked-projective-descent-trace-different-phase-hull.md). For a wild ramified quadratic extension of different exponent δ, the maximum **after choosing the better scalar phase** of the orbit-sum-to-trace-hull determinant length of a rank-r lattice is exactly
```
floor(r/2) · δ.
```
The unoptimized maximum for odd r is larger by one; that extra unit never survives the choice of better phase. This objective compares the orbit sum to its trace hull, not the cost from the input lattice to an arbitrary primitive rational frame.

## A phase identity valid in every ramification index

For a finite Galois local extension of index e in a common K-frame, let N_a be the orbit sum of π_L^a M and H_a=O_L B_a its trace hull. Then N_(a+1)=π_L N_a, because each σ(π_L)/π_L is a unit, and B_(a+e)=π_K B_a. Inclusions
`π_K B_a ⊂ B_(a+1) ⊂ B_a`
come from the corresponding lattice inclusions before taking hulls. Write d_a=length_(O_K)(B_a/B_(a+1)); this equals its residue dimension. If D_a=length_(O_L)(H_a/N_a), subtract covolume changes in the two lattices to obtain
```
D_(a+1) − D_a = r − e d_a,       sum_(a=0)^(e−1) d_a = r.
```
This supplies a complete phase walk for the determinant once the actual nested base hulls are read; it is not a claim that a wild stable lattice splits into tame character spaces.

## Wild quadratic sharpness

For e=2, D₀ and D₁ have opposite parity if r is odd. Both are at most floor(r/2)δ+1 by the total Smith budget, so at least one is at most floor(r/2)δ. For even r the upper bound already has no +1.

To attain it, use direct sums of the stable rank-two block M=⟨e₁+π_L e₂, π_L^δ e₂⟩. At phase zero the hull is O_L² and D₀=δ. At phase one, reduce the coefficient vectors of π_L(e₁+π_L e₂) and π_L^(δ+1)e₂ modulo π_K. The second generator contributes zero (δ+1≥3); writing π_L²=a+bπ_L with a,b∈π_K O_K, the first contributes just e₁ as the π_L coefficient. Thus B₁ has one-dimensional image in B₀/π_K B₀ (so B₁ has index q in B₀), so d₀=1 and D₁=D₀ by the phase identity. For odd rank add the stable rank-one lattice O_L. It has gaps 0 and 1 at the two phases, so the better total stays floor(r/2)δ. Direct sums preserve both orbit sums and trace hulls.

The [tame cut optimization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/851d9489a1ce7ba6edbbfea2220c96c8549967b1/research/euler-tame-stable-lattice-projective-cut-optimization.md), [marked coordinate atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md), and [observer boundary catalog](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md) distinguish phase selection from the size of the fixed-frame defect. This is local and uses no cross-prime gluing.
