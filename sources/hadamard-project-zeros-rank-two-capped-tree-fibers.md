# Rank two: exact fibers of bounded anisotropic lattice reads

This extends the [binary and first sign layers](https://github.com/eliottcassidy2000/absolute-shtuka/blob/02e65b37e86164d22b27ef2fe3f5ae6bdc33521d/sources/hadamard-project-zeros-cap-two-tournament-rectangular-holonomy.md) in the ordinary local model for [Project Zeros uniform growth](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M50779.lean#L109-L118). It separates the actual local residue marks from their unmarked refinement tree, and gives an exact finite gluing cost. No new statement about the Lean model's comparison action is assumed.

Normalize the two named pivot rows to e1,e2. Take the outsider rows to be (1,t_i) with t_i units of Z_p. Independent outsider row units and pivot-coordinate units allow the normalization t_1=1; absent the normalization the ratios t_i are determined modulo one shared multiplicative unit. Use cap h≥1 on individual row scales.

**The entire cap-h response is equivalent to the labeled depth-h partition tree of the t_i.** At level j the labels i,i' lie together iff t_i=t_i' mod p^j. For every pair of outsiders, its 2-row minor valuation is v_p(t_i−t_i'), whereas pivot-containing minors are units. The corner for an outsider pair reads precisely min(h,v_p(t_i−t_i')): a pivot plus one of those outsiders has a unit minor and costs h, while every competitor costs at least h. For a pivot-containing corner the value is zero. Therefore the entire corner list and the truncated pairwise distances are equivalent; by [the bounded corner identity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4cb20ff4d7b86b68456f3bd586b99a472db0901a/sources/heraclitus-project-zeros-growth-anisotropic-pluecker-corner-budget.md), this is exactly the whole bounded response. No distinction between equality and an unresolved congruence is made beyond the cap.

**Exact fiber.** For the labeled tree, let d_v be the number of children at each node v above depth h. Let b_v=p−1 at the root (units) and b_v=p at every later node. Write (b)_d=b(b−1)…(b−d+1). The number of charts mod p^h with t_1=1 producing the tree is the product of
```
(b_v)_(d_v)                       if v is off the branch of label 1,
(b_v−1)_(d_v−1)                   if v is on that branch.
```
Assign actual residue digits to each node's distinct, labeled child blocks. At the root there are p−1 choices, elsewhere p. The digit of the marked branch is pinned, and fresh assignments at different nodes are independent. Conversely any such assignment is a unique marked normalized chart. This gives a lossless representation by the unmarked partition tree *plus* only these local digit decorations.

**An all-scales obstruction.** At p=2 with two outsiders, t_2=3 and t_2=7 have identical valuations of every minor and therefore identical diagonal-shift response at *every* cap. They differ already mod 8 and cannot be related by the allowed unit gauges after t_1=1 is fixed. In this example cap two is enough to recover the mod-four sign, but additional scales do not recover the next actual digit. It must be marked, not inferred by merely increasing accuracy. This is the concrete distinction between a refinement tree and its transport into a named residue field.

The exact fiber product was checked on 17,928 normalized charts in 809 distinct profile classes, using (p,h,#labels)=(2,4,5),(3,3,4),(5,2,4).
