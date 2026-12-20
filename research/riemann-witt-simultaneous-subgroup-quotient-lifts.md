# The two complete one-sided lift tests do not glue independently

The [named subgroup heights](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d87bbd50180ad0019853ec7415ec4e450fa38695/research/riemann-witt-named-height-marks-classify-ambient-orbit.md) and the dual quotient minimum-order test each determine whether their own map can be lifted. Simultaneously prescribing both maps is strictly stronger.

Let 0→H_i→G_i→Q_i→0 be finite abelian p-group extensions. For given isomorphisms f:H_1→H_2 and g:Q_1→Q_2, choose set sections s_i(q) with s_i(0)=0. Put c_i(x,y)=s_i(x)+s_i(y)−s_i(x+y) in H_i. The common lift exists iff there is a function η:Q_1→H_2 with
```
f(c_1(x,y)) − c_2(g(x),g(y)) = η(x)+η(y)−η(x+y).
```
This compares the named addition carries. Indeed the only possible lifts have form h+s_1(x) ↦ f(h)+s_2(g(x))+η(x). Substituting into additivity gives the displayed relation; any such map is bijective by bijectivity on ends. If one solution exists, all solutions differ by precisely Hom(Q_1,H_2), since subtracting two equations makes the difference additive. Thus the exact simultaneous lift count is either 0 or |Hom(Q_1,H_2)|. Changing sections changes c_i by a coboundary and leaves the test invariant.

**Small counterexample.** Take odd p, G_1=G_2=Z/p², H=pG, Q=G/H. On H request multiplication by 1; on Q request multiplication by 2. Each passes its complete one-sided test and extends separately. Every ambient automorphism of G acts by the same unit mod p on H and Q, so there is no common lift. In section language, adding p copies of a generator has the single carry 1 in H for the first request and 2 for the second.

This is a local marked extension obstruction. It does not make a claim about the existence or gluing of absolute shtukas.
