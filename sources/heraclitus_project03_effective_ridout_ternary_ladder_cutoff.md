# Project 03 effective Ridout, instantiated on the 7–21–63 square-edge problem

This is a direct test of the **stated source theorem**, not an assertion about the missing absolute-shtuka definition. [Ramanujan used classical Ridout](https://github.com/eliottcassidy2000/math/blob/3d8da212775c0d1127e86c20bc397433caa2d6e8/research/ramanujan-ternary-reciprocity-ladder-square-sum-quadratic-gap.md#the-whole-infinite-ladder-has-only-finitely-many-square-sum-edges) to prove finiteness, but no last rung. The released effective statement yields a concrete (enormous) last-rung bound. The endpoint i=0 has an elementary exact solution, and t=1 is the smallest admissible parameter that this direct approximation can exploit at i>0.

## Source call ledger

The reading edition was checked at [42c14b6](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/42c14b6b850563f3ebbe22978c8aaa9965999cd9/Guides/EffectiveRidout.md); the guide is only a map. In the original MIT archive mirror at pin 0cb509cce46cf3c52b5514417d83a031936988ce:

- [Statements/EffectiveRidout.lean lines 16, 28–36, 44–51](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/Statements/EffectiveRidout.lean#L28-L51) gives the coefficient 1-norm L, prime log sum, coprime integer numerator and positive denominator requirement, strict weighted inequality, and the right-associated natural powers of the explicit constant.
- [Statements/EffectiveRidoutProved.lean lines 4–17](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/Statements/EffectiveRidoutProved.lean#L4-L17) identifies the original definitions and uses w079463. [P.M59793 lines 58–82](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M59793.lean#L58-L82) compares the working cutoff and selects the Ridout component. [P.M41319 lines 155–165](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M41319.lean#L155-L165) builds it from the split prime bound. [P.M29870 at lines 106–125 and 225–251](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M29870.lean#L225-L251) converts the squarefree augmented binary form to the weighted approximation statement. The two extra factors X,Y in XYF are precisely what leave the S-part of the denominator in the bound.
- This note checks the instance against those declarations as source text; it does **not** independently build the archived Lean or verify the underlying arithmetic estimate.

## The full ladder specialization

As in [the square-edge fence](https://github.com/eliottcassidy2000/math/blob/a0fdcc7e35281d107cb71660125ffdc318abcc0e/research/heraclitus_7_21_63_ladder_quadratic_square_edge_fence.md), an edge of the actual distinguished ladder has two upper labels at even rungs i<j, so it gives
\[
 r^2=1+\frac72(3^i+3^j),\qquad r>0.
\]
At i=0 and j>=2 even this says 2r²=7·3^j+9. For j>=4, write r=3u; then 2u²=7·3^{j−2}+1≡1 mod 3, impossible. At j=2 it gives r=6, hence 4–32 is the **only** edge incident to the starting rung, without any effective theorem or search.

For i>0 the square is 1 mod 3; hence 3 does not divide r and q=3^{j/2} is the **exact reduced denominator** of r/q. Take f=2X²−7 (Eisenstein at 7, degree two, coefficient norm 9), theta=sqrt(7/2), S={3}, t=1 and epsilon=1/2. The S-weight is exactly 1/q. The source statement specializes to
\[
 \log q \ge C(1+\log27)\quad\Longrightarrow\quad |r/q-\theta|> q^{-3/2},
 \qquad C=2^{(5^{8^{98}}+2)^{16000}} .
\]
In the original natural-number powers the exponent 98 is 24(t+1)^2+2 and the base 8 is 2d+4. The two extra linear factors in the binary form do not change the input norm 9.

When j>=96, the previous upper-rung quadratic fence implies j>=4i+2 if i>=24; for the remaining even i<=22 this inequality holds anyway. Therefore
\[
 0<r/q-\theta
 =\frac{(7/2)3^i+1}{3^j(r/q+\theta)}
 <\frac{9}{2\sqrt{42}}\,3^{-3j/4}
 <q^{-3/2}.
\]
The strictness is elementary: theta>0, r/q>theta, 3^i<=3^{j/4-1/2}, and 81<168. This contradicts the source conclusion once the cutoff holds. Since 1+log27<4 log3, this excludes every even j>=8C; every ladder edge has j<8C under the stated theorem. This is an explicit bound, not a practicable exhaustive proof that no unexplored edge exists. Dependence on the archived estimate is essential for the quantitative claim.

**Why t=0 cannot replace t=1 here.** The source at t=0 would give a lower threshold exponent −2 for the real error (after the one power of the denominator from the S-weight). But for i>0 any candidate edge has q²(r/q−theta)=((7/2)3^i+1)/(r/q+theta)>1: the numerator is at least 23/2, while r/q<sqrt(8), theta<2, so the denominator is below five. The direct upper estimate is on the wrong side of the t=0 target even for actual candidate edges. Thus t=1 is the smallest natural parameter that can contradict this family by the direct approximation. Using t=3 just to reproduce a classical q^{-5/4} proof unnecessarily explodes the source cutoff.

## Calibration

The bridge uses the same individual integer edge at the two places, not independent archimedean and 3-adic examples. If the S-factor were silently dropped, the source would require real error below q^{-5/2}; the available near-square identity only supplies roughly q^{-2} at best. Keeping the marked prime set is the load-bearing part of the conversion. This is an application of exact released source definitions, not a global arithmetic-shtuka gluing law.
