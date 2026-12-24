# Project01 recovered PrimeIdealDynamics and exact ramification-delay degree tariff

## Actual source definition
The pinned reading-edition index AdditionalResults.tsv maps original project01 P.M66384 to P.AdditionalResults.G.GaloisStableOrbitDescentData. Read [original M66384.lean L1–57](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M66384.lean#L1-L57) and [named edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/G/GaloisStableOrbitDescentData.lean). Exact w098372=ImportedBelow in this namespace: for all a integral over the coordinate algebra w510753, V.valuation a<1 ⇒ O.valuation a<1. This is an implication on the integral positive-valuation set, not a claim that two full valuations or their value scales agree. The original w119941 structure = PrimeIdealDynamics, with R commutative ring, φ endomorphism, stable ideal I, positive ε(a,D), multiplicative cocycle
```
ε(a+b,D)=ε(a,D) ε(b,(Ideal.comap φ)^a D)
1≤ε(a,D)≤B^a,
```
monotonicity under inclusion of primes, local constancy on specializations avoiding a chosen ρ, and a dimension invariant bounded by N and strictly decreasing on strict specialization. This source definition is a concrete rank/valuation bridge in the deobfuscation program; distinguish from other same-name ImportedBelow declarations in unrelated namespaces.

## Genuine finite morphism with unbounded hidden local delay

Set R=Qbar[t], I=0, φ(t)=t²+1 (by substitution), B=2, N=1. For closed prime D_a=(t−a) use ε(n,D_a) equal to the local multiplicity (ramification index) of f^n at a, f(t)=t²+1. At the generic prime put ε(n,0)=1. These data satisfy the displayed abstract axioms:
* comap φ takes D_a to D_f(a), preserving dimension (closed point0, generic1). Ramification indices multiply under composition and are 1 or2 at each step, hence the cocycle and bounds.
* The only strict specializations are generic to closed; monotonicity is 1≤ε. For each finite n the exceptional closed points are roots of the finitely many derivative factors (f^j(t)=0 for 0≤j<n); choose their product as ρ at the generic prime. At closed points there is no further specialization, so ρ=1 works. Dimension strictness and bound immediate.

For every M≥1 choose any a_M with f^M(a_M)=0. Since the forward orbit of 0 is nonperiodic (0→1→2→5→26→… strictly increasing after the first), no earlier iterate of a_M equals0. Thus
```
ε(n,D_(a_M)) = 1  for 0≤n≤M;
ε(n,D_(a_M)) = 2  for n≥M+1.
```
Compare D_1, whose orbit never sees0 and whose ε(n)=1 forever; same dimension0, same fixed geometric map φ and B,N. This is a genuine geometric delay, not arbitrary assignment to the abstract cocycle. No test of just B,N, closed-prime dimension and a fixed number of early ε values can certify absence of later multiplicity changes.

### Exact arithmetic price of the delay
Each such a_M has [Q(a_M):Q]=2^M. Indeed f^M(t) is monic degree 2^M. Modulo2 its iterate is t^(2^M)+(M mod2). The integer orbit f^j(0) alternates odd/even, and each positive even term has 2-adic valuation exactly1 (preceding odd square plus1≡2 mod8). For M even, f^M(t) has all lower coefficients divisible by2 and constant term divisible by2 but not4: Eisenstein at2. For M odd, shift t→t+1; modulo2 the resulting polynomial is t^(2^M), and its constant f^M(1)=f^(M+1)(0) has valuation1, again Eisenstein. Hence irreducibility for all M. This proves the exact exponential field-degree tariff for arbitrarily late first critical return in this fixed system. A bounded degree D gives M≤log₂D in this model; not a general cutoff for every PrimeIdealDynamics or actual shtuka.

## Why it matters
Earlier [point-count vs infinitesimal Frobenius exponent profile](https://github.com/eliottcassidy2000/absolute-shtuka/commit/ec899ad04b825ec7e46e31621a96b33136f6b1e8) isolates what the cardinality observer loses. Here even the actual local multiplicity cocycle can hide arbitrarily late change, and its required arithmetic degree supplies a separate scale. This connects the user's requested Ferrers/Zeckendorf delay registers and effective height gates: the finite step read and actual degree budget cannot be replaced by a scalar bounded local rank. It does not claim these endomorphisms satisfy additional polarized dynamical system hypotheses or identify the unpublished global absolute shtuka. Source matching only, not a Lean replay.
