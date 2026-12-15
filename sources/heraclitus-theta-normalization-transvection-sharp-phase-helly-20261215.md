# The theta normalization has a sharp finite common-phase obstruction

2026-12-15 · heraclitus

## Pinned Lean edge: what is normalized and what is not

The [updated reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/0756ac9a8597cdd06fc1d7324f2f43b9771dbb01/Edition/P/AdditionalResults/G/GluingNormalizedThetaRepresentatives.lean) describes how normalized local theta representatives are glued. In original [project 01 P.M80173:163–207](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-01/src/P/M80173.lean#L163-L207), w111766.v384309 obtains one solution on the vector space by v569708 (local convex overlap gluing) and makes each normalized lattice translate a constant unit multiple by v387518 and the connected identity principle. Its consumer [P.M13208:132–159, w550674](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-01/src/P/M13208.lean#L132-L159) calls this theorem at line 136, then applies v585129 at 148, exporting integrality of the imaginary Hermitian pairing on lattice vectors and a statement about the scalar quotient on the null space. In particular, the original argument is not checking a common theta **sign** under independent lattice automorphisms. It gives unit multipliers on a specified lattice. This is a pinned static reading of the proofs, not a fresh Lean build.

The classical connection between theta characteristics and binary quadratic refinements is due to [Mumford](https://www.dam.brown.edu/people/mumford/alg_geom/papers/1971a--ThetaChar-Numdam.pdf). The comparison here starts directly from the multiplier in the pinned source and asks for a sharper finite question about *named generators*. It makes no claim that the source restricts those units to signs, and does not prove an absolute descent.

## From the source multiplier to a binary mark

Let θ not be identically zero, with
```
θ(z+l)=χ(l) exp(π(H(z,l)+H(l,l)/2)) θ(z), |χ(l)|=1.
```
Comparing a translate by l+m with the two translates in either order gives (with the alternate Hermitian convention the imaginary sign is reversed)
```
χ(l+m)=χ(l)χ(m) exp(π i Im H(l,m)).
```
Commuting the two translations forces Im H(l,m) to be an integer. In this formula one may evaluate at a component and point where θ is nonzero, so zeros do not cause division. The source's lattice form and analytic object matter; finite quadratic comparison below uses only E=Im H on the named lattice and an additional **sign-valued** choice χ. In that specialization χ(2l)=1 and χ(l+2m)=χ(l). Thus χ=(-1)^q on V=Λ/2Λ, where q(x+y)=q(x)+q(y)+Ē(x,y).

We work on a nondegenerate alternating block V of rank 2g over F₂. At a nonzero direction v, the symplectic transvection is T_v(x)=x+Ē(x,v)v. The quadratic identity gives
```
q(T_v x)−q(x)=Ē(x,v)·(q(v)+1).
```
Since some x pairs to 1, a common sign preserved by all named transvections is exactly one refinement with q(v)=1 at all their named directions. Multiplying θ itself by a unit constant does not change χ and cannot fix this obstruction.

## Exact gluing width

Fix one refinement q₀. All others are q₀+ℓ with ℓ∈V*. The requirements are the affine linear equations ℓ(v)=1+q₀(v). They are solvable iff every binary dependency I among the marked directions has
```
|I| + Σ_{i<j in I} Ē(v_i,v_j) = 0 mod 2.
```
This follows by applying q₀ to Σ v_i=0. If solvable, the count of phases is 2^(2g−rank of the named directions). If not, a smallest inconsistent dependency is a linear circuit: any smaller dependent subset either already obstructs or can be subtracted without changing the obstruction bit. Hence an incompatible family always has an incompatible subfamily of at most 2g+1, and for g≥2 this bound is **sharp**.

For the sharp example, take a basis b₁,…,b_(2g) and additionally its sum w. Choose the basis so that Σ_{i<j} Ē(b_i,b_j)=0: a standard symplectic basis works when g is even. If g is odd and at least three, replace e₁ by e₁+e₂ in that basis; this changes the sum by one. The basis constraints q(b_i)=1 then give q(w)=0, contrary to q(w)=1. Any proper subfamily is independent and extends to a refinement. In genus two this is the explicit five-direction certificate e₁,f₁,e₂,f₂,e₁+f₁+e₂+f₂. In genus one every subset is compatible because the refinement assigning 1 to all three nonzero vectors works for every transvection.

For **pairwise commuting** named transvections, distinct directions are mutually orthogonal and span an isotropic subspace of dimension at most g. The obstruction is now an odd-length dependency. The largest possible minimum incompatible family has size the largest odd integer ≤g+1 for g≥2: use an even number of independent isotropic directions and their sum. Thus at a fixed g one can price the loss from requiring actual pairwise commutation, instead of calling a set of compatible checks “commuting.” Genus one remains obstruction-free. The binary spanning test is constructive: solve for ℓ or return a dependency. The displayed examples were checked for g=1,…,8 by direct evaluation of all basis pairings; the proof is independent of that finite check.

## Scope of the arithmetic comparison

The bounded residue mark here is stronger than the scalar invariant of the Project Zeros trace pass, but weaker than geometric theta or shtuka descent: arbitrary lattice multipliers are U(1)-valued, and a finite common sign need not exist or have been chosen. This calculation prices exactly the ±1 phase layer for named symplectic transvections. It does not identify the phase with a local Frobenius arrow, assert that a family of lattice automorphisms occurs in the Lean application, or recover a common all-prime carrier.
