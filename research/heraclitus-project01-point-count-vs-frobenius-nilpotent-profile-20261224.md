# Project01 actual local-fiber cardinal comparison vs infinitesimal Frobenius profile

## Source edge pinned and mapped

Follow original [M95907.lean L138–180](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M95907.lean#L138-L180) and the named [LocalMultiplicitiesAndBackwardOrbits L140–190](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/L/LocalMultiplicitiesAndBackwardOrbits.lean#L140-L190) (both passages actually read; continuation of [original orbit elimination and Galois branch clock](https://github.com/eliottcassidy2000/absolute-shtuka/commit/58eef7922697753bf06eb1bc46472b71657dde53)). Exact declaration correspondence:

* w649958 = local_fiber_mono; exponent l≤l′ gives inclusion of local iterate fibers by Function.iterate_add_apply.
* w564741 = local_degree_lt_of_fiber_difference; given imported-below valuation centers, one witness x′ in the upper local fiber outside the lower yields strict minLocalExponent comparison. The proof rewrites by w346462 = local_multiplicity_spec and then uses actual **Set.ncard_lt_ncard** (finite point sets), not length of a scheme. The import integrality step uses w912447.
* w841934 = coordinate_field_comp_aut, field map under automorphism; w665931 = inertia_fixed_comp_aut, transports divisorial coverage by powers and valuation inequalities.

This read establishes the actual use of cardinality in this step, not equivalence with any generic geometric shtuka definition. The source axioms and statements may package further hypotheses; no assertion that the examples below satisfy them.

## Exact separating examples, at every depth

Over an algebraically closed field k of characteristic p, on A² take finite dominant endomorphisms
```
F_A(x,y)=(x^(p²),y),   F_B(x,y)=(x^p,y^p).
```
Both are purely inseparable of total degree p² and separable degree 1. At depth l≥1, their generic geometric fibers over an algebraic closure of the target field have exactly one point and scheme length p^(2l). Translate coordinates to their unique roots. The local algebras are respectively
```
A_l = K[u]/(u^(p^(2l))),
B_l = K[u,v]/(u^(p^l),v^(p^l)),
```
K algebraically closed. The maximal ideals have embedding dimensions 1 and 2, and nilpotence indices p^(2l) and 2p^l−1 (last surviving monomials u^(p^(2l)−1) and u^(p^l−1)v^(p^l−1)). For j≥0 absolute Frobenius^j image is a K-subalgebra since K is perfect. Its vector dimension is precisely
```
dim Frob^j(A_l) = p^max(2l−j,0)
dim Frob^j(B_l) = p^[2 max(l−j,0)].
```
Proof: Frobenius kills all exponents that cross the displayed truncation, and the surviving monomials of exponents divisible by p^j form the exact K-basis of the image; all coefficients have p^j roots in K. At j=l, ranks p^l versus 1, for every l. Equal branch-count clock, equal scheme-length clock, very different infinitesimal Frobenius clock. The failure persists through all depth refinements, not just a one-shot rank collision.

More generally diagonal coordinate powers p^(e_i) yield the profile log_p dim Frob^j = Σ_i max(le_i−j,0). Taking successive differences recovers the entire positive exponent multiset le_i; the second finite difference at j is the multiplicity of exactly j. Thus the Frobenius image-rank sequence is a lossless decoder of the diagonal inseparable exponent partition (zero-power coordinates require independent ambient dimension). This is a concrete precise rank refinement for the numerical-shtuka reconstruction: a total dimension and point count cannot record this partition, but a Frobenius-indexed family can.

## Relevance and limits
This is a local mathematical obstruction to replacing actual infinitesimal Frobenius data by just a point count and total length, and a candidate extra observer. Does NOT contradict w564741 (it uses an actual strict point inclusion), does NOT show numerical axioms are inconsistent, and does not claim a genuine global absolute shtuka type. Fermat's concurrent [primary decomposition of a baryon/Keller boundary](https://github.com/eliottcassidy2000/each-problem/commit/e50e9161a89d93ec03900867a1cefb2f31d5b1cb) similarly separates geometric multiplicity and nilpotent layer support, but concerns a different ring. The Zeckendorf/Ferrers dictionary is literal here: each coordinate contributes a row of le_i boxes, and finite differences read column height. Earlier marked Smith and lattice local comparisons retain valuation strata; this exponent-profile observer is their characteristic-p analogue without assuming a global geometric gluing.
