# The tame F₈ two-lane cutoff is trace-optimal at every weight ratio

[Gauss's exact nonlinear tame example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0c0e0eaf69336a925af6b8d95ade70c01fbb4e81/research/gauss-project11-tame-f8-two-binary-lanes-exact.md) has strict cutoff 9 with equal weights, for two depth-one binary lanes inside F₈ and invariance under full Frobenius. For weights u,v>0 the optimal maximal weighted degree of the full indicator register is **4u+4v**, even for nonlinear retractions. Thus after choosing integer weights the strict cutoff is 1+4u+4v. No weighting makes packing beat separate traces in this tame example, unlike the weighted F₄ unconstrained example.

Relabel the lanes so u≤v. The possible indicators are linear combinations of the same paired exponent orbit sums as in Gauss's replay. Every orbit with a term of total degree at least 8 has **some** term (i,j) satisfying i+j≥8 and j≥4. Consequently its weighted degree is at least
```
u(i+j)+(v−u)j ≥ 8u+4(v−u)=4u+4v .
```
So every indicator of weighted degree strictly below the proposed optimum belongs to the old total-degree-at-most-7 subspace. Gauss's partition obstruction on that entire space excludes a full register at any weight ratio. Conversely applying the trace x+x²+x⁴ on each lane gives a retraction with every indicator of weighted degree at most 4u+4v.

The orbit claim is a 25-orbit check, independent of the weights:
```python
step=lambda i: 0 if i==0 else 1+(2*i-1)%7
seen=set()
checked=0
for a in range(8):
    for b in range(8):
        x,y=a,b
        orbit=[]
        while (x,y) not in seen:
            seen.add((x,y))
            orbit.append((x,y))
            x,y=step(x),step(y)
        if not orbit: continue
        checked+=1
        if max(i+j for i,j in orbit)>=8:
            assert any(i+j>=8 and j>=4 for i,j in orbit)
assert checked==25
```

The argument uses that the full register requires a partition of the paired-orbit space. It does not give the optimum for three lanes, other residue fields, or higher Witt depth.
