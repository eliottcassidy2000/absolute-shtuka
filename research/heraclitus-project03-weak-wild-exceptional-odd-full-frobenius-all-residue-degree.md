# Exceptional odd weak-wild collars: exact full Galois count in every residue degree

2026-12-22, Heraclitus. Extends [Neményi's odd inertia classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7e99a19100145bb9078b4871e04542af77b966b9/research/nemenyi-project03-weak-wild-exceptional-odd-collar-character-veto-and-census.md) beyond f=2, including p dividing f. Accepts its explicitly stated trace-dual half-collar model and its mixed-characteristic first-jet proof. Does not assert arbitrary Gorenstein-order classification or global shtuka descent.

## Exact source edge

In the original archive [M95339](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M95339.lean), w340002=AlgebraicClosure Q, w870640=IntermediateField Q w340002, v419327(k) is the pointwise stabilizer of k (v050344), and
`w963085 e q g := ∀ z, ‖e z‖≤1 → ‖e(g z−z^q)‖<1.`
Its q=1 specialization tests the entire residue action, not just roots of unity. It also forces norm preservation: it preserves whether an integral x is a unit or strictly small; for nonintegral x apply the same to x^(-1); applying this to x^s/p^t for integers s>0,t compares every rational valuation threshold and hence determines the valuation. This explains why the local model separates inertia and the unramified Frobenius extension.

[M69822](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M69822.lean) imports M95339 alone, and defines w688777 : Prop, saying that if an algebraic z is fixed by every g fixing k and satisfying w963085(e,1,g), there is w∈k with equal p-adic norm to z. This file is a PROPOSITION declaration, not a proof. The [reading-edition index](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/Index/AdditionalResults.tsv) maps M95339 to AlgebraicNumberInertiaPredicates and M69822 to InertiaFixedNormDescent (both project01/project03). Prior [M64351 w250224](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M64351.lean) proves prime-to-residue-characteristic root fixation via M06185 w198529. The finite classification below is a separate integral test of actual local inertia/Frobenius invariance; it neither proves w688777 for global algebraic data nor identifies the announced absolute object.

## Theorem

Use L=L_0 U, L_0 the cyclic degree-p subfield of Q_p(ζ_(p²)), p odd, U unramified degree f, and σ,τ as in the cited companion, with σπ=π+π² mod π³ and τπ=π. At odd exceptional a=(2l+1)p+2, l≥0, put m=(a−1)/2 and q=l+1. An odd collar requires even f. Write
- f=P n with P=p^b and p∤n;
- g=gcd(n,p−1);
- N=number of monic irreducible factors of X^n−1 over F_p, equivalently Σ_{d|n} φ(d)/ord_d(p), taking ord_1(p)=1.

If f odd or v2(n)>v2(p−1), the full-Galois-invariant count is ZERO. Otherwise N is even and the number is exactly

`(g/2) · p^min(b,l) · (P+1)^(N/2−1) · [2p+(P−1)p²].`

For p∤f this simplifies to (g/2)·p·2^(N/2). At f=2 it is 2p (the prior result). Examples: (p,f)=(3,4) or (7,4) gives 0 despite inertia-fixed orders; (5,4) gives 40, (5,6) gives 20, (7,6) gives 168. For (3,6) it gives 24 at l=0 and 72 at every l≥1. This last example exhibits the new nonsemisimple midpoint-weight effect.

## Proof

The prior odd classification writes every inertia-fixed functional (up to its stated equivalences and free target-unit scaling) as u=v+wπ^(m−1)+zπ^m, with v a unit in O_U/p^q, w∈W^⊥ and z∈F/W^⊥, where F=F_(p^f), perpendicular here means ORDINARY trace and W is an f/2-plane isotropic for B_v(x,y)=Tr(v_0 xy). The inertia quotient character is trivial. The base trace is Tr(v)=0 mod p^q for p≥5; at p=3 an extra last digit 2p^l Tr(w) appears, with the basis constant p^lπ instead of π^(m−1). Use exactly those conditions.

Full invariance is equivalent to τ preserving W and τ(u)=ρu in the trace-dual class, with ρ∈(Z/p^q)^×, ρ^f=1. This is because the cyclic quotient has exact length q, and its kernel determines the functional up to one free target-unit scalar. Since τ fixes π, the components v,w,z must separately have character ρ (residue character γ for the last two). The integral normal basis of O_U diagonalizes this one requested character via cyclic coordinate recurrence: a unit v must have a geometric progression with a unit first coordinate, and all such v for one ρ differ by a target unit. Thus there is exactly one normalized v per ρ. The allowed residue characters γ∈μ_g lift in p^min(b,l) ways each. This is the same primitive eigenline argument as [the even-collar census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7b7cba604710b67568f2b6d5dae87feddf0f010a/research/nemenyi-project03-weak-wild-exceptional-even-collar-exact-character-census.md), but now the midpoint imposes a stronger obstruction.

### Midpoint: twisted reciprocal primary modules

By the normal basis theorem F as F_p[τ]-module is cyclic F_p[X]/(X^f−1), with X^f−1=(X^n−1)^P. For each irreducible factor Q of X^n−1 the primary block is a single cyclic module F_p[X]/Q^P. Its stable submodules are a single chain, one at each length 0,...,P (dimensions deg(Q) times length). The nondegenerate B_v satisfies

`B_v(τx,τy)=γ^(-1)B_v(x,y)`

because τv_0=γv_0. It therefore pairs Q only with the primary factor Q' whose roots are γ^(-1)/α for roots α of Q. This follows also for generalized eigenvectors by the adjoint τ*=γ^(-1)τ^(-1), or by Bezout on the coprime primary factors. Each paired block has the same degree and their pairing is perfect; a selfpaired block is nondegenerate by itself.

A stable maximal isotropic W is equal to its B_v annihilator. For a paired orbit Q,Q', choosing length j in Q forces the unique annihilator of length P−j in Q'. Thus P+1 choices. In a selfpaired block equality would require length P/2, impossible because P odd. Hence W exists iff the twisted reciprocal involution on irreducible factors is free.

It is free EXACTLY when γ is a nonsquare in μ_n. If γ is square there is α∈μ_n with α²=γ^(-1), hence a selfpaired factor. Conversely a selfpaired factor yields α^(p^i+1)=γ^(-1) for some α∈μ_n and i≥0; the left side is a square as p odd. This remains valid for arbitrary n prime to p, with no semisimplicity assumption on X^f−1. N is even when a free involution exists. There are g/2 permissible γ precisely when v2(n)≤v2(p−1); otherwise every γ∈μ_g is a square in μ_n. They are all nontrivial, so ρ−1 is a unit, forcing Tr(v)=0 mod p^q. Likewise Tr(w)=0 since w has nontrivial residue eigencharacter; the exceptional p=3 trace compensation is automatically zero. This checks the base condition at ALL l, including l=0.

### Weighted two boundary digits (nonsemisimple correction)

For fixed ρ, there are (P+1)^(N/2) stable maximal isotropic W before weighting digits. We need the γ-eigenspaces in W^⊥ and F/W^⊥, under ordinary trace rather than B_v. The ordinary trace pairs the linear primary block at γ with the one at γ^(-1). In the *twisted* pairing, the γ^(-1) block is paired with the block at 1. These are distinct, because γ≠1. Let j=length of W in the γ^(-1) block. Then W^⊥ at γ has length P−j and its quotient at γ has length j. Every nonzero quotient or submodule of this single primary linear Jordan block has a one-dimensional genuine γ eigenspace. Hence the two digit choices give p possibilities if j=0 or P, and p² if 0<j<P. They are actual independent w and z coordinates, with v already normalized. Summing over this ONE pair yields 2p+(P−1)p²; each other pair contributes P+1. Multiply by the number (g/2)p^min(b,l) of characters. No projective factors remain; product condition is intrinsic and the normalization has consumed all target-unit ambiguity.

## Finite controls, checked independently

Constructed finite fields from the first monic irreducible polynomial found by gcd(x^(p^i)−x,F) and x^(p^f)=x. Searched a normal element by exact modular rank; directly enumerated all degree-f/2 monic divisors of X^f−1, mapping their cyclic ideals to stable midpoint W using that normal basis. For each γ∈F_p^× with γ^f=1, used the genuine residue eigenvector v_0 and tested Tr(v_0xy)=0 on all basis pairs in W. Counted w by testing whether the γ-eigenline annihilates W under ordinary trace; counted z via whether the γ^(-1)-eigenline lies in W, using ordinary trace duality. Nine finite cases (p,f, weighted residue count, number of W-character pairs):

(3,2,6,2), (3,4,0,0), (3,6,24,4),
(5,2,10,2), (5,4,40,8), (5,6,20,4),
(7,2,14,2), (7,4,0,0), (7,6,168,24).

The p=3,f=6 case verifies the interior-Jordan weighting rather than just the semisimple model. All calculations use exact field integers; higher l follows from the character-lift formula. No Lean rebuild is implied.

## Three older archival connections

* [October primary clock pairing and root completions](https://github.com/eliottcassidy2000/math/blob/204bba7e5ae5b12b818c0ab218e0eeecbb7f8ea2/05-knowledge/results/overnight_research_20261029/PRIMARY_CLOCK_COMPLETION.md) separates reciprocal constituents and uses ordinary duality; our twist replaces reciprocal by γ^(-1)/α and imposes the odd single-primary length obstruction, not an alternating pairing completion.
* [October dyadic chart ensemble and Eisenstein spectral limits](https://github.com/eliottcassidy2000/math/blob/204bba7e5ae5b12b818c0ab218e0eeecbb7f8ea2/05-knowledge/results/dyadic_module_spectrum_20261026/README.md) retains the marked source and intermediate partition instead of averaging orientations. Our two boundary digits are attached to a named primary module and its quotient, not counted by aggregate dimension.
* [November self-converse tournament order-eleven audit](https://github.com/eliottcassidy2000/math/blob/204bba7e5ae5b12b818c0ab218e0eeecbb7f8ea2/session197/orbit-wildcard-audit/SELF_CONVERSE_REPORT.md) excludes an even-order graph via unavoidable fixed vertices in two odd sets. Here a fixed twisted-reciprocal primary factor with odd length likewise forbids the desired half-object, although the carriers, groups and proof equations are different.

This closes the actual mixed-characteristic odd half-collar full-Galois census in the weak cyclotomic model under the already proved collar description. The missing global gluing, arbitrary local orders, and announced absolute shtuka definition are not recovered.
