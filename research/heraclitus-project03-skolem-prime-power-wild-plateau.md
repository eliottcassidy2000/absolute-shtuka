# Prime-power wild blocks can keep the same modular recurrence order for arbitrarily many lifts

Extend the [constant/wild collision test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/95f33b4f77e52375314b5801b6378b382c1593f1/research/heraclitus-project03-skolem-frozen-binary-wild-constant-collision.md). The source map is unchanged: [M10217 lines 48–65](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M10217.lean#L48-L65) groups roots with equal powers before discarding identically zero coefficient polynomials; [M28172 lines 49–59](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M28172.lean#L49-L59) instead tests values at a specified integer. [Reading edition f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Guides/SkolemProblem.md) is unchanged. No new Lean build is claimed.

Let p be odd and B=p^j, j≥1. Model a single merged block by the B-periodic sequence c+a·1_[n=0 mod B] over the p-integral rationals, with c=(1−a)/2. This is a prime-power generalization of the single-wild-prime toy tape, not an assertion that the released source uses these extra gates. Put v=ord_p(a). For precision p^k, its exact minimum monic recurrence order is
```
1      if k≤v,
B−1    if k>v>0 and k≤v+ord_p(a+Bc),
B      otherwise.
```
When a=0 the first case is understood at every precision. When a+Bc=0 the inequality in the second case has no upper endpoint.

To prove this, take R=ℤ/p^k, S=1+X+⋯+X^(B−1), and use the cyclic module R[X]/(X^B−1). The recurrence condition is aP+cP(1)S=0. Reduction to degree less than B preserves the equation; comparing coefficients there makes them all equal mod p^(k−v) if a survives. A monic polynomial of degree below B−1 cannot have that property, since one coefficient is zero and another one. In degree B−1 write P=S+p^(k−v)Q, deg Q<B−1. The only remaining condition is a+Bc+c p^(k−v)Q(1)=0 mod p^k. If v>0, c is a unit and this is soluble precisely as stated. If v=0, a+Bc is a unit, so it fails. At degree B use X^B−1. If a does not survive, c is a unit constant and order one is exact.

## A controlled lifting plateau

Set a*=B/(B−2), c*=−1/(B−2); then a*+Bc*=0. For any R>j and p-adic unit b, set a=a*+p^R b. We have v=j and ord_p(a+Bc)=R, since 1−B/2 is a unit. Thus the orders are 1 through k=j, then B−1 for j<k≤j+R, and B afterward. Over characteristic zero the unperturbed a* has exact order B−1 and the perturbed a has exact order B: the nontrivial roots have nonzero Fourier coefficients, while the constant coefficient is (a+Bc)/B.

There are two precision thresholds here. The two raw tapes are different modulo p^(R+1), since each affine coefficient changes by a unit times p^R. But **their recurrence orders still agree through p^(R+j)**. Conversely a finite run of unchanged recurrence orders does not certify that the constant block vanished identically. As a tiny exact control, p=3,j=2,R=4 gives order 1 at k=1,2; 8 at k=3,4,5,6; then 9 at k≥7, although the two tapes already differ at k=5.

This gives a finite source-led comparison of identically zero block, pointwise equality, and order-only evidence. It does not recover the announced definition or prove general Skolem statements.
