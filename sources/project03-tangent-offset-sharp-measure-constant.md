# Exact offset mass at the decreasing order-six tangent window

The [category–measure split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f50be3e3129e670e6b03d4381349f06a754ff4c8/sources/hardy-project03-shifted-tangent-category-measure.md) bounds the measure at the sharp scale by O(1/L). Here the constant is explicit, and it changes formula exactly when the binding comparison moves from the last term to an interior term.

Fix an irrational rotation α, sign σ, and a width h(n)>0 with n h(n)→τ>0. Use a fixed tail on which h(n)<1/4. Accept n when the signed principal representative of σ(nα−β) belongs to (0,h(n)). Take steps d→∞ with nearest numerator p coprime to d, signed step σ(dα−p)=−e<0, and c=d e→0. For fixed 0<a<2√τ let L=⌊a/√c⌋. Let E_d be the offsets β on the unit circle admitting a length-L accepted progression with step d in this tail. Then
```
measure(E_d) = (M(a,τ)+o(1))√c,
M(a,τ) = τ/a             for 0<a≤√τ,
         2√τ−a           for √τ≤a<2√τ.
```

## Reduction to one interval per residue

Write n=r+kd, 0≤r<d. Use a signed offset coordinate based at (r+(L−1)d)α, divided by √c/d; call it Y. If a progression is accepted, its signed endpoint, in these same units, is Y−k√c. The orientation and h<1/4 make the slope exactly −e without wrap. Thus, choosing the branch near the residue's basepoint,
```
k√c < Y < k√c + min_{0≤j<L} [(d/√c)h(r+(k+j)d) − (L−1−j)√c].
```
Any fixed set of initial starts can be discarded for the upper estimate: each can yield at most a circle arc of length h(n+(L−1)d)=O(√c/d). Work afterward with h(m)≤T/m for any fixed T>τ close to τ. Comparing the first and last phase bounds gives (L−1)e < T/n, so x=n√c/d satisfies x≤T/a_d, with a_d=(L−1)√c→a.

The upper endpoint in Y is at most
```
min_{0≤j<L} [T/(x+j√c)+(x+j√c)−a_d] − r√c/d.
```
Replacing the grid by the interval [x,x+a_d] costs O(√c), uniformly in x in this test. Indeed, the minimum of T/w+w is at the clamp of √T to the interval. A nearest grid point is within √c of it, and the clamp is bounded away from zero because a_d is bounded away from zero. With x=0 interpret T/0 as +∞.

## The scalar envelope and the matching lower bound

For 0<A<2√T, maximize min_{w∈[x,x+A]} (T/w+w−A) over 0≤x≤T/A. If A≥√T, every such interval contains √T, so the answer is 2√T−A. If A<√T, the envelope decreases from T/A in the region x+A≤√T because there it is T/(x+A)+x. It is constant 2√T−A in the middle, then increases as T/x+x−A for x≥√T, reaching T/A at x=T/A. This gives M(A,T) and hence the upper estimate by summing over d residues and taking T↓τ.

Conversely take k=1 in every residue. Now x=(1+r/d)√c→0 uniformly, and all comparison indices go to infinity. Lower bound h(m)≥U/m for U<τ close to τ and evaluate the same minimum at x→0. The accepted interval has length at least (M(a,U)−o(1))√c/d in each residue. These arcs are disjoint for large d: their basepoints differ by rα, and each such center differs, up to a common translation, from the distinct gridpoint rp/d by at most e=c/d. All arcs have radius O(√c/d)=o(1/d). Summing and taking U↑τ gives the asserted asymptotic.

For example, if τ=1, half-scale length a=1/2 gives coefficient 2, while a=3/2 gives coefficient 1/2. Neither the general O(1/L) bound nor the sharp maximum length recovers this change. The calculation concerns a moving strict target and a primitive decreasing step. The [rational-offset rigidity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d5b800bb22bb9f88aa9b22c0197d2cf59680b284/sources/project03-tangent-rational-mark-rigidity-and-sharp-run-constant.md) is consistent: fixed rational offsets eventually miss these shrinking sets at this scale. No claim follows for the particular Lean offset or for global shtuka descent.
