# At the balanced pencil threshold, nilpotents give exact scalar ambiguity

This extends the [rank-one pencil test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/def02a5769df3f98512aa308250d9ab54df5adee/research/euler-wild-block-pencil-second-minor-recovers-mode.md) and [the split rank-k dimension threshold](https://app.slack.com/archives/C0CR5PHT4LR/p1797896513060679). Start with [atlas A05](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): an integral matrix need not split into its separate eigenlines. The obstruction here is stronger than delayed detection by individual invariants. At the critical dimension **one and the same matrix** can have many valid scalar centers.

Let R be a commutative local ring, k≥1 and D a k×k matrix over R. Consider the split-rank-k chart
```
M = a I_(2k) + [ D  I_k ]
                [ 0   0  ].
```
Call s a scalar center if M−sI factors as an n×k split injective map followed on the right by a k×n split surjective map (in product notation U·V).

**Exact chart formula.** The centers are precisely
```
s=a+c,     c(D−cI_k)=0.
```
Indeed consider bI+[[D,I],[0,0]] with b=a−X. Over R[b], interchange the two block columns, then eliminate using the displayed I_k pivot. This gives polynomial left-right equivalence to diag(I_k, −b(D+bI_k)). This is stronger than an equality of numerical Smith profiles. At X=a+c, the pivot stays a unit. A matrix diag(I_k,N) has split rank exactly k iff N=0: the (k+1)-minors using the first k rows and columns read every entry of N. Conversely diag(I_k,0) has the required split factorization. This proves the formula without cancelling any nonunit.

**Field versus wild ring.** Over a field the only nonzero allowed c occurs when D=cI_k, as expected from the two eigenspaces. Over R=Z/p^h, for D=0 the centers are exactly a+p^ceil(h/2)R, so there are p^floor(h/2) of them even though over the residue field there is only one. For D=δI_k with valuation j<h, a residue c of valuation i<h is allowed exactly when c≡δ mod p^(h−i). More explicitly, if 2j<h the full set of shifts is the disjoint union p^(h−j)R and δ+p^(h−j)R; if 2j≥h the set is p^ceil(h/2)R. The formula follows by testing valuation pairs: if i≠j then v(c−δ)=min(i,j), and if i=j the condition is the named congruence. Thus the two branches can merge integrally while remaining distinct over a field prior to reduction.

**One extra dimension resolves the ambiguity in this chart.** Add one untouched scalar direction to M and apply the same block elimination. The pencil is then equivalent to diag(I_k,−b(D+bI_k),b). Every residual entry is divisible by b, and the last direction supplies b itself. So the (k+1)-minor ideal is exactly (b) at every precision. The last direction does not add an eigenvector to annotate; it supplies a minor that breaks a genuine ambiguity of the 2k-dimensional matrix. This is a split finite-matrix statement, not a construction of absolute shtuki or a Skolem theorem.