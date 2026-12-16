# A quotient-genus staircase for the marked Project 04 curve test

Extend the [top-three-degree exception list](project04-marked-curve-high-degree-exception-dictionary.md). Let X be smooth projective of genus g over an algebraically closed characteristic-zero field. Fix an integer s≥1 with g>2s. At residual degree 2g−s, the proper subfields realized by complete marked linear series are **exactly the fields of degree-two quotients X→Y with genus(Y)≤⌊s/2⌋**. This is a classification of possible proper ratio fields, not of every line bundle producing each field.

In this range every such quotient of genus h can first appear at deficit s=2h (h≥1). The rational double quotient already appears at deficit zero by the prior exception list. This constrains the high-degree regime without contradicting the [arbitrary active masks in cyclic covers](project04-marked-cyclic-covers-any-character-mask-one-step-lag.md), where the line bundle need not be close to the top residual degrees.

## Necessity

Take L of degree d=2g−s. Riemann–Roch gives h⁰(X,L)≥g+1−s. Remove its base divisor and factor the complete series through the normalization Y of its image. If M is the pullback of the hyperplane bundle to Y, δ=deg M and e=deg(X→Y), then eδ≤d and h⁰(Y,M)=h⁰(X,L). The coordinate sections establish ≥, while pullback gives ≤. Since h⁰(Y,M)≤δ+1, one has δ≥g−s. If e≥3, then 3(g−s)≤2g−s, contrary to g>2s. So any proper field has e=2 and δ≤g−⌈s/2⌉.

Moreover M cannot be special. Indeed the [Clifford bound](https://www-users.cse.umn.edu/~reiner/REU/REU2019notes/2005_Book_TheGeometryOfSyzygies.pdf#page=188) would imply
```
g+1−s ≤ δ/2+1 ≤ (g−⌈s/2⌉)/2+1,
```
incompatible with g>2s. Riemann–Roch on Y now gives
```
genus(Y)=δ+1−h⁰(Y,M) ≤ s−⌈s/2⌉ = ⌊s/2⌋.
```

## Sufficiency, including odd degrees

Let π:X→Y be any degree-two quotient of genus h≤⌊s/2⌋. Its eigensheaves satisfy π_*O_X=O_Y⊕η⁻¹ with deg η=g−2h+1 by Euler characteristics. Choose a general line bundle M on Y of degree δ=g−⌈s/2⌉. It is very ample since δ≥2h+1.

- For s=2r, use L=π*M. The odd summand of π_*L has degree 2h−r−1≤h−1 and is generically sectionless.
- For s=2r+1, use L=π*M(P) for a ramification point P over Q. Such a point exists by Riemann–Hurwitz in this range. Near Q write the cover in a uniformizer as t=u²: allowing a simple pole at P replaces the local odd generator u by u/t, while the even summand does not change. Globally π_*O_X(P)=O_Y⊕η⁻¹(Q). The odd summand of π_*L again has degree 2h−r−1≤h−1 and is generically sectionless.

A general line bundle of degree ≤h−1 has no sections: for nonnegative degree its effective locus lies in the image of the symmetric power, of dimension at most that degree, inside a Picard variety of dimension h; negative degree is automatic. This argument includes h=0, where the odd degrees above are negative. Thus all sections come from M, whose ratios give exactly k(Y). In the odd case the extra P is a fixed point of this series.

As in the [actual marked curve exception list](project04-marked-curve-high-degree-exception-dictionary.md), choosing m with complementary degree deg(ω_X^m⊗L⁻¹)≥2g realizes this L by the genuine pole divisor of one function. The ramification point in the odd case is the geometric place where a mark can spend one degree without releasing a sign. This is an exact statement in the geometric Project 04 model, not a claim about the arithmetic height or the remaining absolute shtuka gluing problem.
