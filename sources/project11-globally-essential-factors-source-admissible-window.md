# Every factor can be globally necessary even when each prime reads one

[Ramanujan's local factor bound](https://github.com/eliottcassidy2000/math/blob/9438f31bcad6903aec23138905b43fb45225b85e/research/ramanujan_project11_factor_cut_helly_number_dual_lattice.md) proves that few cuts suffice at a fixed prime on a fixed menu. Its one-coordinate example varies the essential cut with the prime in an abstract lattice. The same obstruction occurs in the **actual relation-free rational first-stage statement of Project 11**, with its height and pairwise coprimality hypotheses satisfied.

Fix m≥3, k≥max(5,m), and m distinct primes p_f>k. Use one variable, no relation polynomials, exponents g_f=1, τ=1/4 and γ=1/2. Given any fixed Q and threshold J₀, there are m monic linear integer factors u_f=X+c_f and a positive integer point z satisfying the original first-stage arithmetic hypotheses, such that at each p_f:

- the full fresh space is nonzero and its scalar evaluation vanishes;
- factor f alone gives vanishing;
- any subfamily not containing f gives a nonzero scalar evaluation on an allowed fresh polynomial.

Consequently no common proper subfamily certifies the listed prime window, even though one named cut is sufficient locally. This does not say a proper subfamily satisfies the original height-sum hypothesis after cuts are dropped; it says the *local scalar tests* change when it is dropped.

## Choose small types first, then a large marked point

Let S be the product of all primes ≤m and P the product of the p_f. By CRT choose positive, pairwise distinct c_f such that c_f≡0 mod S, c_f≡0 mod p_f, and c_f≡1 mod every p_j with j≠f. Addition of a multiple of SP gives distinct positive representatives without changing the fixed residues.

Choose a progression for z as follows. At each marked prime p_f use z≡0. At each small prime ℓ≤m use z≡1. At any other prime ℓ dividing a nonzero difference c_i−c_j, avoid the at most m residues −c_f mod ℓ. This is possible because ℓ>m. All the listed conditions involve only finitely many distinct primes, so CRT gives an unbounded progression. A common divisor of z+c_i and z+c_j would divide c_i−c_j. The construction prevents this at all primes: at p_f only one value vanishes, at a small prime none vanishes, and every other relevant prime was explicitly excluded. Thus the values are positive and pairwise coprime.

Take z arbitrarily far along the progression and put J=4 log(z+max c_f). Then the point height is at most τJ and all factor-value heights are at most J/4. Their total normalized height tends to m/4>1/2+1/k; the original lower margin therefore holds eventually. Each fixed coefficient height meets Q log(max(1,|c_f|))≤J, and J≥J₀ eventually. The factors have degree 1, and the avoidance integer can be 1. These are the premises of [the rational PrimeSelectionBound statement](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Integration/Vanishing.lean#L129-L151) for one stage, not an extrapolation from arbitrary residue classes.

## The scalar proof at every Witt depth

At p_f the f-th ordinary factor becomes X and all others become X+1. By [Erdős's LCM test](https://github.com/eliottcassidy2000/translations/blob/075bffe51c07aaebc3581633a1f7c7f3c268ee9b/sources/project11_relation_free_first_stage_exact_evaluation.md), the full stage contains its lifted LCM X(X+1), interpreted by head powers at higher depths. It fits the upper cuts, with ordinary degree 2 and τ-degree 1/2, and evaluating it at z=0 gives zero, hence so does the entire fresh space. Factor f alone also forces a zero. Omitting f makes all remaining factors X+1, or the LCM 1 when the subfamily is empty; either yields an admitted polynomial with scalar 1. All integer witness considerations for bounded factor membership are already accounted for by the exact relation-free LCM criterion.

This isolates a real global factor-selection obstruction, distinct from the question of the first carry's dual-generator count in a chart with nonzero relations.


## Fully numeric window

Take k=5, (p₁,p₂,p₃)=(7,11,13), (c₁,c₂,c₃)=(5292,2640,78), and z=13013. Then (u₁(z),u₂(z),u₃(z))=(18305,15653,13091). The three pairwise gcds are 1, and their modular value rows on the three marked primes are (0,1,1), (1,0,1), and (1,1,0) when each row represents one prime. Choose Q=4, J₀=0 and J=4 log(18305). The threshold γ+1/k=7/10 follows from the exact inequality (18305·15653·13091)^5>18305^14, and the other height bounds follow by monotonicity of log. This is a concrete first-stage example at each positive Witt depth.
