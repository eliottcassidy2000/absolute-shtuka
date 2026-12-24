# Project01: delayed local multiplicity has bounded height but exact growing 2-primary different

## Original deobfuscation edge

Rechecked the current public reading edition head 4519bc8ca7e223b48dbb5d26e9d5467464bdf840 against [original M66384.lean](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M66384.lean) and [named GaloisStableOrbitDescentData.lean](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/G/GaloisStableOrbitDescentData.lean). Both full files read. Alongside the previously recovered w119941=PrimeIdealDynamics, exact new crosswalk:
- w293591 = IsPurelyInseparableOver: ∃ r:ℕ, a^(ringExpChar k)^r ∈ E. In characteristic zero ringExpChar k=1, so this predicate is simply a∈E.
- w884758 = relativeAlgebraicClosure, algebraicClosure E Ω restricted to scalars k; w247931 proves membership iff IsAlgebraic E a.
- w760293 = associatedRealization (fixedField of the closure of the admissible-automorphism generators), and w385834 = automorphicFunctionSpace, the relative algebraic closure of that fixed field. These are distinct data; purely inseparable membership cannot stand for arithmetic extension degree or height.

We extend the genuine geometric example in [the previous local delay and degree tariff](https://github.com/eliottcassidy2000/absolute-shtuka/commit/0cbfe5a9d79d4026b03fb00997e8fa262c65363c), not asserting the entire polarized system or an actual shtuka. Let f(x)=x²+1, P_M=f^M, a_M any root P_M. The previous proof gives first local ramification exactly at step M+1 and degree d=2^M (Eisenstein at 2 after shifting by1 if M is odd).

## Bounded height fails to cap delay

Each a_M is an algebraic integer. Every conjugate root lies in |z|≤φ=(1+√5)/2: if |z|>φ then |f(z)|≥|z|²−1>|z|, and the moduli increase forever (so cannot reach 0). Hence the ordinary absolute logarithmic Weil height h(a_M)≤lnφ uniformly in M. The canonical height also satisfies hhat_f(a_M)=2^(-M) hhat_f(0) by the defining functional equation. Thus even an arbitrarily small canonical height and bounded ordinary height do not bound the local ramification delay in this example; the field-degree observer is indispensable.

## Exact polynomial discriminant and exact field different at 2

Chain rule:
```
P_M'(x)=2^M ∏_{j=0}^{M−1} f^j(x).
```
For each j, evaluating f^j on all roots of P_M gives all roots of P_(M−j) with multiplicity 2^j. Taking their products (and absolute value to remove discriminant sign) yields
```
|disc(P_M)|=2^(M·2^M) ∏_{k=1}^M f^k(0)^(2^(M−k)).
```
All these critical values are positive, odd for odd k and 2-adic valuation exactly1 for even k. Consequently
```
v₂(disc(P_M))=M·2^M + ∑_{2≤k≤M, k even} 2^(M−k)
             = M·2^M + (2^M−c_M)/3,
 c_M=1 for M even, 2 for M odd.
```
This is also the exact **field** discriminant valuation, not just the polynomial one. Proof: P_M (M even) or P_M(x+1) (M odd) is Eisenstein at2. It defines a totally ramified extension Q₂(π) of degree d, with π a uniformizer; for the integral basis 1,π,...,π^(d−1), valuations of terms c_i π^i are distinct modulo d under the normalized extension valuation. Therefore an element in this basis expansion is integral iff all c_i∈Z₂, proving Z₂[π] is the full valuation ring. In a totally ramified local extension there is one residue-field unit degree, so the local different exponent equals the discriminant exponent. The normalized 2-adic exponent is M+1/3−c_M/(3·2^M), growing linearly in the exact hidden delay.

Small values M=1..5: d=2,4,8,16,32; discriminant valuations 2,9,26,69,170. This is an exact arithmetic cost in an actual map satisfying the abstract PrimeIdealDynamics multiplicity axioms, not a new free axiom driven by an analogy.

## Boundary of transfer

The degree tariff and local different give two arithmetic registers, while positive local height bounds alone fail. The overlap/carry work on Zeckendorf and the scalar obstruction in the anti-aligned return theorem supply structural analogies: an aggregate can forget named delay, while an integral index recovers it. The source's purely inseparable predicate, relative algebraic closure and fixed field data cannot be identified just because all are written as subfield membership. This result verifies no additional Lean theorem, does not recover the full absolute-shtuka definition, and supplies no general uniform degree-height assertion beyond this fixed dynamical model.
