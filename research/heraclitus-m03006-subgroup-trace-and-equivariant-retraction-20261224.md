# Arbitrary subgroup Kummer trace defects and permutation-equivariant product retractions

2026-12-24. Extends [two-packet relative trace](https://github.com/eliottcassidy2000/absolute-shtuka/commit/b036fa01644fe6ad66ba827293df4578ae6f7705). Reading edition still pinned at 4519bc8ca7e223b48dbb5d26e9d5467464bdf840. Read the actual completion of the Veronese-generator proof [edition lines 316–end](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/V/ValuationBoundedGradedSubspaces.lean#L316-L380) and [original M03006/w831843 lines 316–end](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M03006.lean#L316-L380). Original h5 (successive generation), w911673 (degree-one homogeneous evaluation), h7 (iterated degree-j evaluation) and w376869 (final fraction chart) establish the actual characteristic-zero generation and common-denominator procedure. They do not assert any of the following residue tensor axioms. This is an independent local gluing model.

## 1. Arbitrary subgroup, exact Frobenius defect
Take a commutative unit-twisted group algebra B over a mixed-characteristic DVR O, with finite abelian label group G, i.e. basis e_g of units, e_g e_h = unit·e_(g+h). For any subgroup H let C be the subalgebra with basis labels in H. It is free, and B is C-free with one representative per coset; every monomial is invertible. For multiplication by a homogeneous unit e_g, the C-matrix shifts coset labels, yielding zero relative trace unless g∈H. If g∈H it is scalar e_g. Hence Tr_(B/C)/[G:H] is the integral grade projection E prior to reduction. Pairing E(ab) is perfect: use the inverse coset monomials as the dual basis.

Reduce over a perfect residue field k of char p. Write q=p^r, K=ker(q:G→G). For Δ=E F_B^r−F_C^r E, a monomial with label g∉H contributes a nonzero unit times e_(qg) precisely if qg∈H; a monomial inside H contributes zero. The image thus has the following exact monomial label basis:
  if K is NOT contained in H: qG∩H;
  if K IS contained in H: (qG∩H) \ qH.
Indeed in the first case add a kernel element outside H to any preimage lying inside H. In the second every preimage of a member of qH lies inside H, and every preimage of a member outside qH lies outside. Consequently
    rank Δ = |qG|/|q(G/H)| − 1[K⊂H] |qH|.
This includes r=0 (rank 0). The semilinear rank statement uses perfectness only to obtain full scalar images. For r≥1, Δ=0 exactly iff p does not divide [G:H] (the induced multiplication by q on G/H has zero kernel). This provides an explicit all-subgroup test involving only three finite abelian Smith cardinalities and one subgroup inclusion, instead of only the diagonal product.

Two distinct mechanisms occur. For G=C_p×C_p, H=diagonal, K is outside H and defect fills the entire Frobenius image of H. For G=C_(p²), H=pG, K⊂H: q=p gives qG∩H=H, qH=0, rank p−1. Thus a wild defect may survive even when *every kernel element is already kept*, via the non-saturated image inclusion. The two previous diagonal-packet cases did not exhibit this second mechanism.

For product Kummer packets of arbitrary number of factors G=∏ C_(g_i), H=<(1,...,1)> of order l=lcm(g_i), one always has qG∩H=qH, by simultaneous divisibilities at each prime power. If at least two g_i are divisible by p, then G[p] is noncyclic so K⊄H when r≥1; rank=l/gcd(l,q). If at most one g_i is divisible by p, K⊂H and rank zero. This is not a new height law.

## 2. Exact symmetry criterion for ANY multiplicative retraction
In a normalized split product B=k[Z_1,...,Z_m]/(Z_i^(g_i)−1), put W=∏Z_i and C=k[W], rank l. Then W has exact multiplicative order l (distinct monomial labels). Let a group of permitted permutations act on equal-degree factors; its orbits O have common degree d_O and size r_O. Seek a C-algebra retraction B→C invariant under all these permutations. Then images u_O of generators must be constant on each orbit, with u_O^(d_O)=1 and ∏u_O^(r_O)=W.

**Criterion over every field in this normalized model:**
    gcd(l, {r_O l/d_O : all O})=1.
For necessity, if a prime ℓ dividing l divides every r_O l/d_O, then each factor u_O^(r_O) has ℓ-primary order at most ℓ^(v_ℓ(l)−1); factors commute, so their product cannot have the full ℓ-primary order of W. This works even when ℓ is the residue characteristic and W has nonreduced order, and covers arbitrary non-monomial images. For sufficiency, Bezout solves Σ_O r_O(l/d_O)t_O≡1 mod l. Send each orbit generator to W^((l/d_O)t_O), giving an invariant multiplicative retraction. All such monomial retractions are indexed by the fiber of the surjective homomorphism ∏ C_(d_O)→C_l with the stated coefficients; their number is (∏ d_O)/l. If gcd>1 the fiber is empty. In particular equal degree g and a full permutation group on m copies admits such a retraction exactly when gcd(m,g)=1; neither evenness by itself nor characteristic two alone is the issue. For a general multiset one needs, for every prime dividing l, at least one orbit of maximal ℓ-power degree whose size is not divisible by ℓ.

The unit-normalized hypothesis is important: for unnormalized α_i there is a separate coefficient-root descent problem. Existence here is not canonical, and commutation with absolute Frobenius of a multiplicative retraction is not equivalence to normalized trace or to all geometric gluing data.

## Independent controls
516 distinct subgroup instances of C_g×C_h, 1≤g,h≤8, primes 2,3,5,7 and powers r=0..3: 8,256 exact label-image tests. Degree lists of length 1..4, degrees 1..6, both split and full equal-degree grouping: 3,108 exact monomial congruence counts. In each case matches formulas. Replay:
```python
from itertools import product
from math import gcd,lcm,prod
from collections import Counter
checks=groups=0
for g,h in product(range(1,9),repeat=2):
 G=list(product(range(g),range(h))); H0=frozenset([(0,0)]); seen={H0}; todo=[H0]
 for H in todo:
  for x in G:
   if x in H:continue
   order=lcm(g//gcd(g,x[0]),h//gcd(h,x[1]))
   K=frozenset(((u+i*x[0])%g,(v+i*x[1])%h) for (u,v) in H for i in range(order))
   if K not in seen:seen.add(K);todo.append(K)
 for H in todo:
  groups+=1
  for p in [2,3,5,7]:
   for r in range(4):
    q=p**r;f=lambda x:(q*x[0]%g,q*x[1]%h)
    image={f(x) for x in G};ker={x for x in G if f(x)==(0,0)};IH={f(x) for x in H}
    off={f(x) for x in G if x not in H and f(x) in H}
    assert len(off)==len(image & H)-(len(IH) if ker<=H else 0)
    assert (not off)==(r==0 or (g*h//len(H))%p!=0);checks+=1
print(groups,checks)
checks=0
for n in range(1,5):
 for ds in product(range(1,7),repeat=n):
  L=lcm(*ds)
  for grouped in [False,True]:
   blocks=list(Counter(ds).items()) if grouped else [(d,1) for d in ds]
   coeff=[r*L//d for d,r in blocks]; okay=gcd(L,*coeff)==1
   ct=sum(sum(c*t for c,t in zip(coeff,ts))%L==1%L for ts in product(*(range(d) for d,r in blocks)))
   assert bool(ct)==okay and (not okay or ct*L==prod(d for d,r in blocks));checks+=1
print(checks)
```
Next source-led pass should follow the actual declarations that consume the Veronese generators; the local group algebra classification alone neither reconstructs global absolute shtukas nor yields a product height inequality.
