# Modding out the norm makes the hidden double-carry rank drop visible

At the [actual first double-carry gate](https://github.com/eliottcassidy2000/math/blob/2974647265972c110537f9f41f4732b37b8cb35c/research/project11-hyperbola-even-clock-obstruction-at-double-gate.md), ordinary boundary and complement difference both have rank d on the invariant chains of an even clock H of order M=g/d. There is a canonical quotient where their ranks differ: remove the image of the full H-norm from the invariant chains (the Tate degree-zero quotient). For M=2 mod 4 the ranks there are **0 and 1**, respectively. For M divisible by four they are both zero. This uses a quotient supplied by the rotation clock itself, with no chosen basis or complement.

## The norm quotient

Let C be the pure block on the empty face e, vertices, and opposite pairs. The norm map is N_H=Σ_(h in H)h, a chain map for either differential. For even M it sends a single vertex to a nonzero orbit sum V_i, and kills e and every opposite pair because their stabilizers have even size. Thus P=im N_H is the span of the d named vertex orbit sums. Its differential is zero. The canonical quotient C^H/P has basis the class of e and the d opposite-pair orbit sums E_i.

Ordinary boundary maps E_i to V_i upstairs, so it is zero downstairs. The complement differential maps E_i to V_i+(M/2 mod 2)e upstairs, so downstairs it sends every E_i to e exactly when M=2 mod 4. Hence quotient homology has dimension d+1 for ordinary boundary and d−1 for complement in this case. For M divisible by four both give dimension d+1. The norm quotient is intrinsic to the named H-action, so these dimensions obstruct equivariant conjugacy for 2 mod 4 without choosing the norm graph by hand.

For clarity about the exact lost relation, the short exact sequence of these square-zero complexes is P→C^H→C^H/P. In the 2 mod 4 case the induced connecting map for ordinary boundary sends the class of every E_i to V_i independently. For complement the surviving E-combinations have even coordinate sum, and the connecting map identifies their classes with the even-sum hyperplane in P. This leaves one dimension of the norm in invariant complement homology. On the quotient itself, the same distinction is precisely the empty-face bit e. These are two ends of one exact sequence, not two independent losses.

## How much of the rotation must be marked?

Write M=2^v u with u odd and v≥1. Restrict the named rotation clock to a subgroup K. The quotient calculation distinguishes the differentials exactly for subgroups whose order is 2 modulo 4; odd order is the already equivariantly conjugate case. The **least index** of a detecting subgroup is 2^(v−1), attained at the subgroup of order 2u. This is just the cyclic subgroup lattice: one must remove all but one factor of two, and keeping the full odd part is optimal. Thus for a full clock divisible by four, an explicit minimal refinement of the rotation mark reveals the defect without reducing to a single two-position seam. For g=16, for example, the smallest detecting refinement has index eight; for g=12 it has index two.

This is a finite marked-face calculation at the first double-carry gate. It does not assert a similar rank rule at all later degree caps, a degree-30 retraction, or integral descent.
