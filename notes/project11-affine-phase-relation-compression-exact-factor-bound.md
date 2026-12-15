# Preserving affine phase relations costs irreducible factors, not just subfield steps

A named tuple of coefficients can be compressed to linear combinations under two different contracts. One [preserves local Frobenius valuation minima](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e60b3762705ceed61e5eb8ac964a95a3458040e0/notes/project11-witt-exact-multiplier-bank-size.md). The stronger contract here preserves all prime-field affine relations on one full Frobenius period. This is a supplied coefficient model, not a claim about higher Witt digits or the selected pivot.

Let E=F_(p^f), let T act by Frobenius, and write f=p^s m with p not dividing m. Put
```
 B=T^f−1,          J = number of distinct irreducible factors of T^m−1 − [s=0].
```
For J>0 the worst-case minimum number of scalar F_p-linear combinations preserving every affine phase relation is
```
 max { r>=1 : (p^r−1)/(p−1) <= J }.
```
If J=0 every tuple has the same affine relation space and no scalar read is necessary. For the exact projective avoidance bound and proof by extending annihilators see the [independent equivalent multiplier-bank calculation](https://github.com/eliottcassidy2000/math/blob/c1417f66b79d9f22367f3690c30a1c41a9c1fbb6/research/project11_witt_multiplier_bank_sharp_projective_threshold.md).

## Why the factor count is exact

A normal basis identifies E with the cyclic F_p[T]-module F_p[T]/(B). The joint annihilator of the marked elements v₁,…,v_k is the lcm H of their individual annihilators. For a coefficient vector on the phases, the polynomial R=Σ_i c_i T^i gives an affine relation precisely if R annihilates the tuple and R(1)=0. Thus the full relation set in degree below f is the set of multiples of lcm(H,T−1) in that degree. A compression tuple has annihilator dividing H. It preserves the affine relations if and only if the new lcm with T−1 is equal to the old one. To see necessity in the full-period read, if the lcms differ then the smaller lcm has degree below f and is itself a new relation.

Each irreducible primary factor P of H contributes one required top-exponent condition, except T−1 contributes no condition when its exponent is at most one. On the P-primary component this asks that at least one retained combination not cancel the leading nonzero primary digit among the input elements. Cancellation is a proper F_p-linear subspace of the coefficient space. There are at most J such subspaces: if s=0, B has T−1 to exponent one and that factor is free; if s>0 every factor can be active. A bank spans a subspace avoiding containment in each such bad kernel. Replace each by a containing hyperplane. If the number is less than N_(r+1), extend a dual subspace avoiding their normals to codimension r: from a k-space, each forbidden point can obstruct at most one of the N_(n−k) one-dimensional extensions, and at the last step there are N_(r+1). Its annihilator gives r combinations.

For sharpness, choose N_r active primary factors and identify the tuple coefficient space with F_p^r. On each chosen primary factor, prescribe the leading residue of the tuple to be the corresponding projective row, times the primary unit. Independent choices coexist by polynomial CRT. A bank of fewer than r forms then misses the leading digit of one factor. One can even insist that the tuple have full joint annihilator B: fill all other factors with any nonzero projective row and use unit leading digits, including at an inactive T−1. Thus the obstruction persists for tuples whose full period is f.

## Characteristic five, degree 60: preserving period is weaker

For p=5,f=60, the tame polynomial is T^12−1. The factor counts by cyclotomic orders 1,2,3,4,6,12 are 1,1,1,2,1,2: for each order d, the number is φ(d)/ord_d(5), with d=1 counted directly. Each irreducible factor has multiplicity 5 in T^60−1. Thus J=8 and N₂=6, N₃=31. The worst affine-relation bank uses two scalar combinations, even though Ω(60)=4 and one always suffices to retain the separate Witt valuation minima. In particular the CRT construction gives a full-period residue tuple where some scalar has full period 60 (all mode valuations zero), yet no scalar preserves every marked affine relation.

This does not contradict the [particular Fermat packet](https://github.com/eliottcassidy2000/absolute-shtuka/blob/main/notes/project11-degree60-packet-scalar-preserves-affine-marks.md): there one scalar does preserve every relation, because the three additive components of the affine phase differences remain independent. The factor-count theorem shows why that needs a structural proof, not merely a check of its period.
