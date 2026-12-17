# The hole chart can keep every occupied site at fixed budget residue

Use the [antiderivative chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/238a0d6f021c3064739e59275ea70f74818739dc/sources/project11-hole-flow-antiderivative-and-root-budget.md). Fix arbitrary holes H of size k and occupied complement U in F_p^*. Write B=∏_(c∈H)(X−c), D=p−1−2k, and assume D≥4, equivalently |U|≥k+4 (the difference is even). Then **every choice of the common charge λ, packet budget W modulo p, and top mark g is realizable with exactly that support**. In particular λ=0, g≠0 gives a genuine no-spare split collision for every such support, not just a vector that might silently create more holes.

Proof. The three marks prescribe G(0)=0, G′(0)=−W, the common value λ with G′ zero on H, and [X^(p−1)]G=g. The cited chart supplies a particular G. All homogeneous freedom is
```
ΔG = X² B² Q,    deg Q≤D−3.
```
For u∈U, put F=X²B². Then ΔG′(u)=F′(u) Q(u)+F(u) Q′(u), with F(u)≠0. Constants and linear polynomials are available; for example Q=X−u changes the occupied population there by a nonzero amount. Thus the vanishing population condition at u excludes exactly one affine hyperplane of the free coefficient space. There are |U|<p such hyperplanes. Their union cannot cover that space. More quantitatively, at least (p−|U|)p^(D−3) choices retain the full support.

The same mechanism keeps joint measurements: at any r named occupied sites, if 2r≤D−2, Hermite interpolation of Q independently prescribes its value and first derivative at each site. Hence the r population reads are jointly uniform for a uniform point in the affine coefficient space. This joint law is before conditioning on the populations all being nonzero. It gives genuine, finite joint information, rather than multiplying single-site probabilities.

Finally lift nonzero populations by their least positive residues and use the two-digit split lifting theorem. The theorem fixes the *budget residue*, not the small integer budget: imposing the exact sum of the positive reps is still a separate cost. The linked antiderivative chart gives the adjacent D=2 case directly, with no free coefficient and hence no guarantee that every declared occupied site stays occupied. Nothing here claims the terminal weighted witness.
