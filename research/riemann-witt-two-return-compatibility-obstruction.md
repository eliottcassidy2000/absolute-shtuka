# Two compatible-looking marked returns can have no joint invariant lift

After the ordinary subgroup–quotient lift test passes, its solutions form a torsor over K=Hom(Q,H). [Hadamard’s one-return criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/580836f07a57874f4f0c2b17b74ae19f105f798a/research/hadamard-witt-joint-lift-one-step-return-obstruction.md) tests an individual return in K/(U−1)K. Two commuting returns require more.

Choose an origin in the lift torsor. Write the affine actions as k↦Uk+a and k↦Vk+b. They commute precisely when U,V commute and (U−1)b=(V−1)a. A common fixed lift exists precisely when (a,b) lies in the image of k↦((1−U)k,(1−V)k). Equivalently, the pair must vanish in the degree-one cohomology of this two-map complex; the separate coinvariants forget the correlation between the two inhomogeneous equations. When a common lift exists, their number is |ker(U−1)∩ker(V−1)|.

**A split elementary example.** Take H=F_p² with basis e₁,e₂, Q=F_p and G=H⊕Q. Let T(e₁)=e₁, T(e₂)=e₂+e₁. On G let two commuting transports be
```
R₀(h,q)=(Th,q),    R₁(h,q)=(Th+qe₁,q).
```
Their restrictions to H are the same T; both induce identity on Q. Let the source use R₀ for both named returns and the target use R₀,R₁ respectively. A lift fixing H and Q is F_k(h,q)=(h+qk,q). Intertwining the first demands (1−T)k=0; intertwining the second demands (1−T)k=e₁. Each equation has solutions, but no k solves both. Since R₀ and R₁ commute and have order p, even commuting finite-order returns on a split extension do not remove the obstruction. This is a local compatibility example, not cross-prime descent.
