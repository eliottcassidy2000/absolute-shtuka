# M85859 valuation scaling: simultaneous normalization has a finite scalar obstruction

2026-12-24. Actual downstream Veronese consumer identified in [reading edition ValuationModelsAndSchemeIterates L1–190](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/V/ValuationModelsAndSchemeIterates.lean#L1-L190) and verified against [original M85859 L1–190](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M85859.lean#L1-L190). The edition index AdditionalResults.tsv confirms M85859.

Exact dependency crosswalk:
- original w249185 = exists_homogeneous_section_generators, wrapper of M03006/w831843;
- w529616 = comap_valuation_le_iff8, field ratio and valuation subring comap;
- w903672 = exists_simultaneous_valuation_max;
- w033384 = normalized_image_mem_section_space, and w205579 = valuation_sup_normalized_image;
- w390718 = exists_scheme_of_valuation_scaling. Given an actual scaling identity for every valuation subring over the characteristic-zero algebraically closed k, it constructs degree-d homogeneous F_i after choosing Veronese generators q by w249185, normalizing φ(q_i)/g^r, and choosing homogeneous representatives. Evaluation commutes with φ and homogeneous scaling, hence the vanishing ideal is preserved. The proof does not construct φ or a global simultaneous family of such maps.
The original then begins iteration at w530658 (iterated bind), w539407 (evaluation of iterate), w677276 (homogeneous degree multiply) through w856801 (ideal preservation). These have been read at lines 191–235; the next pass follows the actual iterated scheme construction.

## 1. Several commuting maps: exact scalar defect of the normalized graded actions
Let a be a finite nonzero tuple over Ω, k algebraically closed of characteristic zero as in source. For each k-algebra field endomorphism φ_i, d_i≥2 and nonzero g_i, assume precisely the source scaling law:
    max_v φ_i(a) = max_v(a)^d_i · v(g_i)
for every valuation subring over k (multiplicative valuation convention). Suppose the φ_i commute. Pullback of a valuation under φ_i compares maxima faithfully (w529616,w903672), so the composite φ_i φ_j has degree d_i d_j and scaling factor g_i^(d_j) φ_i(g_j).

Commutativity therefore gives c_ij=g_i^(d_j)φ_i(g_j)/(g_j^(d_i)φ_j(g_i)) of value 1 at **every** such valuation ring. It belongs to k×: both it and its inverse lie in all valuation subrings over k, and the source's degree-zero integrality argument in Veronese generation puts this element in the algebraically closed base field. This uses the same valuation intersection, not an assumption that any prescribed residue action glues.

For fixed Veronese degree r and element x in graded degree j define the actual normalized image
    Φ_i,j(x)=φ_i(x)/g_i^(rj).
Its grade is d_i j. Direct substitution proves
    Φ_i,d_j j Φ_j,j = c_ij^(−rj) Φ_j,d_i j Φ_i,j.
Thus commuting original field endomorphisms may produce normalized graded morphisms that commute only up to a scalar degree character. It is essential to distinguish projective agreement from actual equality of the chosen graded maps.

## 2. Exact finite obstruction to simultaneous normalization
Put u_i=d_i−1. In additive notation for the abelian multiplicative group Ω×, let δ_i=φ_i−d_i. The δ_i commute. The constants are c_ij=δ_i g_j−δ_j g_i. Their triple identity is therefore
    c_ij^(u_k) c_jk^(u_i) c_ki^(u_j)=1
because δ_k acts on constants as −u_k. Changing the nonzero g_i by a_i∈k× modifies c_ij by a_i^(u_j)/a_j^(u_i). These are exactly closed alternating degree-two arrays modulo the coboundary obtained by wedging the integer vector u with a scalar degree-one array (sign convention immaterial).

Let g=gcd(u_i), m=#maps. Integer Smith reduction sends u to (g,0,...,0), using a unimodular change of cochain coordinates (multiplicative coordinates mean taking integer products and powers). In the resulting coordinates the triple condition says c'_ij is a g-th root of unity for all i,j≥2; c'_(1,j) unrestricted. Changing the scalar factors can kill every c'_(1,j) because k is algebraically closed and has all gth roots. The remaining c'_ij cannot be changed. Hence the exact abstract obstruction group is
    μ_g^(binom(m−1,2)).
This is a classification of the normalization obstruction, not a claim that every class is realized by every arithmetic family. In particular with two maps or gcd(d_i−1)=1, simultaneous rescaling is always possible. On a common Veronese multiple r the obstruction is raised to r-th powers; taking a multiple of g annihilates it. The least such multiple for a specific array is the lcm of its residual torsion orders. There is no need to pretend that individual valuations or local trace pairings already force the scalars to agree.

## 3. The obstruction occurs in an actual characteristic-zero source-type model
Take Ω=k(t), a=(1,t), d odd≥3, and three commuting k-algebra endomorphisms specified by
    φ_1(t)=t^(−d), φ_2(t)=−t^d, φ_3(t)=t^d.
Direct substitution verifies that all commute (oddness matters). Every valuation over k has v(−1)=1 and multiplicativity; the scaling laws hold with
    g_1=t^(−d), g_2=g_3=1,
because max(1,v(t)^(-d))=max(1,v(t))^d v(t)^(-d). The field is generated by ratios of a and satisfies finite-dimensionality over that field. Compute c_12=−1,c_13=c_23=1. For equal degrees, product c_12 c_23 c_31=−1 is invariant under every allowed scalar adjustment, so no simultaneous normalization in degree r=1 is possible. At r=2 it disappears, illustrating the finite Veronese repair. This is a genuine scaling example over the source's algebraic ambient, not merely a formal impossible cocycle.

The preceding [normalized subgroup trace comparison](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5880748f6f32c90ca3eca878265b83f0c2321875) concerns a different obstruction at residue primes. Here the exact problem is scalar coherence even in characteristic zero; both must be kept separate from the unrecovered global shtuka and height inequality.
