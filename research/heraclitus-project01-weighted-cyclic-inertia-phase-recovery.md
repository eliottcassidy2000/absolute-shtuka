# Project 01: weighted collision valuations recover the phase word and its odd/even blind spot

Dec 24 2026. Continue the [normalized alternating root cover](https://github.com/eliottcassidy2000/absolute-shtuka/commit/33076d7ded1a6effbda4d74004dd37b3e5e24439). The preceding fixture has identical attained value groups at **every original height-one center** for all backward root phases, even if the fields are different. Now enlarge the allowed valuation centers, without changing the finite normalized model.

Source crosswalk, read side by side: [original M32687 L1–80](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M32687.lean#L1-L80), [reading edition InertiaSubgroupsAndApproximateFibers L1–90](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/I/InertiaSubgroupsAndApproximateFibers.lean#L1-L90). The actual Index/AdditionalResults.tsv entry maps P.M32687 to this file in projects 01 and 04. Original w967193 is the inertia subgroup fixing the tuple and reducing every integral element identically; w581013 is divisorial coverage below a center D; w037450 identifies a nearby iterate fiber with an inertia orbit; w312302 and w765769 are proposition statements with a nonvanishing Δ guard, the latter compares Loc exponents. These definitions are not themselves proofs of those propositions. Our result is an independent field/valuation calculation, not a Lean build, global absolute shtuka, or a violation of the Δ guard.

## Constructing a genuine cyclic collision valuation

Keep K=k(W,u_1,...,u_r), E=K^(A_r), r>=3, with the characteristic bound of the previous normalized d-power fixture. Independently phase-scale the ordered roots by α_i in μ_D (D=d^l); E'=K^(diag(α) A_r diag(α)^−1), with the conjugacy convention immaterial to phase equality. W's phase does not change the field.

Choose any cyclic ordering of m distinct root indices (3<=m<=r), denoted 0,...,m−1 within this support. Let ζ be primitive m-th root in k and use independent Fourier coordinates:
```
u_i=a+Σ_(j=1..m−1) ζ^(ij) X_j.
t=X_1, b_j=X_j/t^j (2<=j<m).
K=k(W,a,other u's,b_2,...,b_(m−1))(t).
```
Take the discrete t-adic valuation v(t)=1, all displayed coefficient registers independent units in the residue field. Thus v(X_j)=j, all chosen roots have residual value a, all other roots are independent and distinct, and W is a unit. Its center on the normalized A and B models is generically an m-root collision, codimension m−1. Indeed residual transcendence degree of the actual coordinates is r−m+2, the other b_j being exceptional residual ratios not in the coordinate residues. All coordinates are integral; W is inverted here so denominators in the normalized model do not interfere.

The rotation σ:i↦i+1 sends X_j↦ζ^j X_j, t↦ζt and fixes each b_j. Hence σ preserves v and is identity on its residue field. Conversely any inertia permutation must fix all other roots and permute only the cluster, by the independent residual values. It fixes a and the residues
```
(u_i−a)/(u_0−a) ≡ ζ^i.
```
If its cluster permutation is π, identity on these ratios forces ζ^(π(i)−π(0))=ζ^i, so π is a rotation. This proves that the entire inertia in the ordinary symmetric-root extension is precisely C_m, even when m is composite. In the alternating extension it is C_m intersect A_r: order m if m odd, m/2 if m even.

For the diagonally twisted permutation group an inertia element sends u_i to (α_j/α_i)u_j (or reciprocal under the other convention). Independent nonzero residual root variables imply j=i outside the cluster, and inside the cluster imply α_j=α_i. Thus the inertia element is actually an ordinary rotation on this support, preserving its phase word, and it must still be even. Conversely every such rotation acts trivially on all the residue registers. No other twisted inertia is possible.

## Exact attained value-group law

Let h be the least cyclic period of α_0,...,α_(m−1), a divisor of m (constant word has h=1). For odd m every cyclic rotation is even; for even m exactly the even-step rotations are even. Hence write q=1 if m odd, q=2 if m even. The two inertia subgroups have orders m/q and m/lcm(q,h). The tame finite Galois extensions K/E and K/E' have ramification index equal to their inertia order (discrete valuation, group order prime to characteristic). In the chosen integer normalization their value groups are exactly
```
v(E*)=(m/q) Z,
v(E'*)=(m/lcm(q,h)) Z.
```
In particular the group-index read recovers h for odd m, or lcm(2,h)/2 for even m. For a triple it distinguishes the value groups 3Z and Z exactly when the three phase factors are not all equal. One direct check for the unprimed triple: each of its three pair differences has order one, all other differences order zero, so the normalized orientation register H=V/W^a has v(H)=3. Prime characteristic p cannot remove the difference by multiplying value exponents by p^j (p is coprime to m).

**A minimum named bank in this weighted-cycle class.** For odd r choose the whole r-cycle: equality of its two value groups is equivalent to all phases equal, hence precisely E=E'. For even r>=4, the full r-cycle equality permits a two-periodic phase word, i.e. two parity shores. Add a triple crossing the parity classes, e.g. indices 0,1,2. The triple requires those three phases equal and therefore joins the two shores. No one valuation of this weighted-cycle class suffices at even r: a proper-support cycle misses at least one phase, a full even cycle admits nonconstant alternating phase words whenever D>=2. Thus minimum 1 at odd r, 2 at even r. If only codimension-two triple tests are allowed, equality says phases constant on each triple. Their hypergraph must be connected on all labels; each triple joins at most two fresh components, so exact minimum ceil((r−1)/2), achieved by triples sharing one label and adding two fresh labels (last leftover label shares an extra old one). These minima are only for the specified test families, not arbitrary divisorial compactifications or arbitrary valuations.

This explains a strict odd/even orientation transition in a concrete arithmetic object. At all original height-one centers, every pair remains value-covered; weighted exceptional valuations over higher-codimension collision centers distinguish exactly the residual cyclic phase law. Those special centers may be removed by the source's Δ condition, so no contradiction to w312302 is implied. Nor does this establish an absolute shtuka comparison across unrelated primes.

## Independent finite phase audit and three archive links

For m=3..9 and D=2,3, enumerate each of the 30,527 phase words. Compute its least rotational period and explicitly count its phase-preserving even rotations. All 30,527 match m/lcm(q,h); the full-cycle-plus-crossing-triple equality criterion likewise matches global phase equality in all cases. This checks the finite group calculation, not the geometric valuation proof, which is given above.

* [October 13/4 gain lift](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/05-knowledge/results/hamiltonian_observer_restrictions_20261023/history/VALUATION_CYCLE_GAIN_LIFT.md#L1-L72): a representative change can hide a cycle debt. Here original divisorial coverage hides genuinely unequal lifted fields; named residue ratios restore the debt.
* [Smith clock isolated cyclic phase moments](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/research/marked-smith-clock-isolated-cyclic-phase-moments.md#L1-L72): parity of antipodal cyclic windows requires a separate mark; here the even-rotation subgroup hides the alternating phase genuinely, not heuristically.
* [Hardy mixed odd cycles Ferrers primary torsion](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/research/hardy-crypto-note-136-mixed-odd-cycle-rotation-ferrers-torsion.md#L1-L72) has an exact rotational stabilizer in terms of least periods of physical words; same period mechanism controls this inertia intersection. Unlike its multiple coordinated cyclic factors, this tame local inertia is one cyclic group. This is a structural transfer, not a cryptanalytic result.
