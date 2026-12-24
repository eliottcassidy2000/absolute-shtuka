# Project01: exact ordinary scheme fibre at the full special origin, all r,N

Independent source-led pass. Original Deicyde/alpoge-dec14@0cb509cce46cf3c52b5514417d83a031936988ce Arithmetic/project-01/src/P/M33801.lean L54–100 and named reading edition main 4519bc8ca7e223b48dbb5d26e9d5467464bdf840 Edition/P/AdditionalResults/L/LocalMultiplicitiesAndBackwardOrbits.lean L1–65 re-read. Loc is near-point cardinality, not ordinary scheme length. The original and edition are not rebuilt. Extend previous origin-count result b8254d22e3e4b0d7d24ef2c1fe341b7aad05ec5a, log-Jacobian identity 0866263829c10b0a9bd5fa2faea6133ea7e775cf, and graded torus-fibre result a3a52b4f70570f59ece65c85cc3d00248b392279.

Use same normalized symmetric base A=k[W,S_1,...,S_r], S_i=e_i(u)/W^(i−1) (also S_0=W), alternating cover B=A[H]/(H²−δ), δ=V(u)²/W^(2a), a=(r−1)(r−2)/2. Tame characteristic as in model, r>=3, N=d^l>=2. Let F_N be powering, G=F_N(H)/H∈A; F_N(W)=W^N,F_N(S_r)=S_r^N, det J_A=N^(r+1)(W S_r)^(N−1)G by prior proof. At origin all W,S_i,H zero, previous actual Loc=N^(r+1). We compute **ordinary scheme length**:
 
 length = 2 N^(r+1)
          − [2 binom(N+r−1,r+1)+binom(N+r−1,r)]
          − [2 binom(N,r+1)+binom(N,r)] ,
 
with binom=0 above range. In particular N=2,r>=3 gives 2^(r+2)−r−3, not the torus formula 2Loc−1. At r=3,N=2, Loc=16, scheme length=26; N=3 length141 versus actual81. These are exact all-index model boundary results.

## 1. Two multiplication ranks
The base power map A→A is finite and flat: its homogeneous degree-N coordinate polynomials have only the origin as common zero, regular sequence. The special base fibre C=A/(F_N(S_i):0<=i<=r) is Artin graded Gorenstein dimension N^(r+1), socle degree (r+1)(N−1), Jacobian generator. Actual B scheme fibre as C-module is
  (C/(δG)) ⊕ H(C/(G)).
Indeed H²=δ and imposed target H'=HG=0 generate the ideal δG C ⊕ H G C. Thus length =2 dim C−rank(mul_G)−rank(mul_δG). We calculate both ranks via graded duality instead of expanding the discriminant over boundary strata.

## 2. Residue functional is an exact balanced incidence coefficient
A relative global CI finite flat map has dualizing generator f↦Tr(f/J) on the generic fibre, regular over the entire target ([Stacks Project Lemma 49.12.4](https://stacks.math.columbia.edu/tag/0BWB), which identifies the trace element as the Jacobian times a dualizing generator). The specialization to the origin gives the socle pairing of C. For f a homogeneous monomial in S_i of degree 2(N−1), evaluate the scalar residue of Gf by substituting the log-Jacobian:
  Tr(Gf/J)=N^(-(r+1)) Tr(f/(W S_r)^(N−1)).
Generic base fibres are N^(r+1) independent phase choices for ordered roots and W, deduplicated after fixing the ordering of their distinct power images. Express f/(W S_r)^(N−1) as a Laurent polynomial in W,u_i. The exponent of each u_i lies between −(N−1) and +(N−1), since f has 2(N−1) elementary factors. Averaging independent Nth-root phases kills every nonzero such exponent; if all are zero, W exponent is also zero by total weighted index. Thus
  Res_C(G f) = [u_1^(N−1)...u_r^(N−1)] f(1,e_1(u),...,e_r(u)).
This is a literal coefficient of balanced binary-column incidence matrices for a monomial f; no finite field counting surrogate. The identity on generic fibres is a constant independent of target, so specialization at origin is valid. For δG and f degree 2(N−r), apply the same calculation to δ f and use δ(1,e)=V².

## 3. Two compressed Gorenstein quotients, exact Hilbert functions
Let R=k[u_1,...,u_r]/(u_1^N,...,u_r^N), with top-coefficient perfect pairing. It is invariant under permutations, so the pairing restricts nondegenerately both to symmetric and to alternating subspaces (Reynolds projections, tame char). Denote S all symmetric elements. The substitutions of degree-j polynomials in S_0,...,S_r (S_0→1) span exactly S_j, the symmetric monomials whose maximal variable exponent is <=min(j,N−1). Inclusion follows since each elementary factor is squarefree. Conversely for a partition λ with at most r parts and λ_1<=j, products of elementary functions indexed by conjugate λ give a unitriangular monomial-symmetric expansion in dominance order; pad with S_0 to degree j. This remains a basis after truncation since all those monomials have individual degrees<=j. Thus dim S_j=binom(r+min(j,N−1),r), and S_j=S for j>=N−1.

C/Ann(G) is Gorenstein of socle degree 2(N−1); its degree-j dimension equals rank of the pairing (f,g)↦Res_C(Gfg) for complementary degrees. By the coefficient identity this is the top pairing on S_j×S_(2(N−1)−j). For j<=N−1 the second is full S, so rank exactly dim S_j. By symmetry,
 Hilb_j(C/Ann G)=binom(r+min(j,2(N−1)−j),r)
for 0<=j<=2(N−1), zero elsewhere. Sum via hockey-stick gives 2 binom(N+r−1,r+1)+binom(N+r−1,r). This is the exact rank of G multiplication.

For δG, if N<r its homogeneous degree exceeds socle of C and it vanishes. Otherwise use the alternating image V S_j. The alternant basis indexed by strictly distinct exponents 0<=a_r<...<a_1<N arises from V s_λ (Schur alternant), λ length<=r. Products of <=j elementary factors span Schur polynomials λ_1<=j by the dual Jacobi–Trudi determinant (or preceding triangular basis). Therefore V S_j spans precisely the alternants of max exponent <=min(r−1+j,N−1), with dimension binom(min(r+j,N),r); once j>=N−r it spans the entire alternating subspace. The coefficient pairing for δG is the alternating pairing on V S_j × V S_(2(N−r)−j). By the same duality argument
 Hilb_j(C/Ann(δG))=binom(r+min(j,2(N−r)−j),r)
through socle degree 2(N−r). Its sum is 2 binom(N,r+1)+binom(N,r). At N=r it is the single Vandermonde square top coefficient (signed r!, a unit in tame char). Hence the announced length is exact. The two ranks are *compressed polynomial coefficient* registers, not generic phase counts.

## 4. Checks, scope
Independently represented elementary symmetric products and Vandermonde times products as vectors in truncated-box R over F65537. For r=3,4,5, N=2,3,4,5, enumerate every nondecreasing sequence of j factor indices; multiply by literal subset sums, discarding exponents>=N; row reduce those vectors. All 52 rank checks for rising halves of both Hilbert functions matched binom(r+j,r). Example lengths:
r=3: 26,141,456,1125.
r=4: 57,459,1970,6061.
r=5: 120,1423,8080,30955.
This replay tests the pairing-image rank, not a Lean build or full scheme elimination. Algebraic trace and coefficient pairing supply the proof. The all-origin point is singular and nonflat; do not generalize length to all W-zero strata without computing the corresponding local pairings.

Fresh bridges: historical S20bi Hodge double-icosahedron shows the two orientation sectors exactly and not a numeric 24-cell match; Kaczynski's named Frobenius coset closure requires actual retained ranks rather than aggregate lifetimes; the proper-divisor Ferrers board and Gauss's monomial conormal dictionary motivate the truncated symmetric coefficient space. This recovers a concrete hidden definition register and its failure as naive scheme multiplicity in one model. It is not the absolute shtuka over Spec Z or proof of any central conjecture.
