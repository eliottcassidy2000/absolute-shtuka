# All-depth collective terminal cancellation by a full-rank normalized residue chart

Dec 22 2026. This closes the successive-lift question left open by [Cauchy's cardinality-defect ceiling and first lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d2bbe65c6a5e59d0ca5ffa2832b7ee6c7a6dba64/research/cauchy-project03-collective-inhomogeneous-lift-residue-obstruction.md). The solution is NOT to iterate the singular Euler matrix: divide each global residue moment by its own exact p-power BEFORE taking the derivative. The resulting chart is nonsingular after fixing two physical coordinates.

## Statement

Let O be the complete unramified p-adic valuation ring, residue field k of size Q=p^f, p odd. Let m=p^r, f|r. Fix R>=2 distinct named residues x_i in k and lifts X_i in their residue classes; differences X_i-X_j are units. Let G(T)=prod(T-X_i), g its reduction. Define
    c_{i,u}=[Z^u] prod_{j!=i}(1+Z/(X_i-X_j))^(-m),
    h_i=c_{i,m-1}/p^r.
Let s=v_p(R-1). Then for every residue constellation, and for ANY prescribed lifts of two distinct named coordinates, there is a lift of all remaining coordinates for which **every h_i has valuation exactly s**. No lift can have all h_i valuation >s. Consequently the optimum common cancellation is s for EVERY s, and the best ordinary Smith exponent of the equidistant cluster at positive integral depth t is (Rm-1)t-r-min(t,s) by the earlier all-depth top-jet theorem.

A stronger unique normalized-moment lift exists with all proper moment coordinates below identically zero. This is stronger than merely finding a lift achieving the ceiling; it also gives exact count of all optimal finite-precision lifts.

## 1. Divide the moments individually

For j=0,...,R-1 put
    M_j(X) = sum_i G'(X_i)^(-m) X_i^(mj) h_i.
These moments constitute an invertible integral Vandermonde comparison on the actual lifts Y_i=X_i^m, since their residues are x_i and are distinct. In particular all h_i divisible by p^a iff all M_j divisible by p^a.

M_0=0 identically (sum of residues of 1/G(T)^m). For j>=1 set a_j=v_p(j) and define the individually normalized coordinate N_j=M_j/p^a_j. We next prove N_j is an integral analytic function on the entire residue chart, despite this division, and compute its derivative.

The residue at infinity of T^(mj)/G(T)^m dT vanishes, because j<=R-1 and m>=3. Sum the finite residues and isolate the v=0 term:
    N_j(X) = -sum_i G'(X_i)^(-m) sum_{v=1}^{m-1}
              [binom(mj,v)/p^(r+a_j)] X_i^(mj-v) c_{i,m-1-v}.

For 1<=v<=m-2 let u=m-1-v. Then v_p(v)+v_p(u)<=r-1 because their sum m-1 is a p-adic unit and both are <m. The individual terms in the reciprocal expansion c_{i,u} have valuation >=r-v_p(u), as some nonzero composition coordinate has valuation <=v_p(u) and its binomial cost is r-v_p(that coordinate). Also v_p binom(mj,v)>=r+a_j-v_p(v). Hence the middle terms in the expression for N_j have coefficients divisible by p in the localized polynomial ring O[X_1,...,X_R,(X_i-X_l)^(-1)]. This is a coefficientwise estimate, so even their formal partial derivatives vanish modulo p.

The terminal v=m-1 term has c_{i,0}=1 and the constant
    u_j=binom(mj,m-1)/p^(r+a_j)
is a unit reducing to j/p^a_j modulo p. This follows from binom(mj,m-1)=mj/(m-1)*binom(mj-1,m-2); the latter has lower r base-p digits all p-1 in the upper index, and reduces to (-1)^(m-2)=-1.

Thus the ENTIRE normalized coordinate, as an integral analytic function, satisfies
    N_j(X) = -u_j sum_i X_i^(m(j-1)+1)/G'(X_i)^m + p*integral analytic function.
This is the decisive cancellation: derivative now applies to a term with exponent 1 modulo p, while the denominators raised to m have derivative zero modulo p.

## 2. Full rank Hensel chart

Since f divides r, reducing the preceding equation gives
    N_j mod p = -bar(u_j) sum_i x_i^j/g'(x_i)
              = -bar(u_j) * 1[j=R-1].
Therefore all N_1,...,N_(R-2) vanish modulo p on EVERY marked residue chart, and N_(R-1) is a unit for EVERY lift, exactly recovering Cauchy's ceiling.

The differential at any lift is
    dN_j(h) mod p = -bar(u_j) sum_i h_i x_i^(j-1)/g'(x_i).
Here h_i on the right denotes an infinitesimal displacement, not the earlier terminal coefficient. There is no singular Frobenius hole anymore: j-1 ranges consecutively from 0 to R-3. Fix any two distinct named physical lifts. The square Jacobian of N_1,...,N_(R-2) with respect to the remaining R-2 coordinates is a Vandermonde matrix on the remaining distinct residues, multiplied by nonzero row and column scalars. Its determinant is a unit.

Ordinary multivariate Hensel lifting therefore gives a unique lift of the remaining R-2 points, in their prescribed residue classes, satisfying
    N_1=N_2=...=N_(R-2)=0
identically. Explicitly, at every precision a the next displacement solves the SAME invertible residue Vandermonde system for the vector -N/p^a, without guessing or scanning a class. For R=2 this is the empty system and the statement is immediate.

At the resulting lift M_0=...=M_(R-2)=0, and M_(R-1)=p^s N_(R-1) has EXACT valuation s. Inverting the full moment comparison implies every h_i is divisible by p^s. More precisely barycentric inversion gives
    h_i = M_(R-1) G'(X_i)^m / prod_{ell!=i}(X_i^m-X_ell^m).
All multiplying factors are units; consequently EVERY h_i has exact valuation s, not just the minimum. No lift with all h_i divisible by p^(s+1) can exist, as its final moment is always of valuation s.

## 3. Exact finite lifting counts and Haar law

The same full-rank Jacobian gives more than one distinguished solution: after fixing the two physical lifts, the mapping from the remaining lifts in their prescribed residue classes to (N_1,...,N_(R-2)) is a bijection onto (pO)^(R-2), at every finite precision p^k. Indeed every target in pO^(R-2) has the same unique Hensel solution, and the digit-by-digit bijection also proves the finite statement.

For 1<=ell<=s, common cancellation credit >=ell is exactly the condition N_j=0 mod p^max(1,ell-a_j) for j=1,...,R-2. The last N_(R-1) is already a unit but its unnormalized moment has valuation s, and M_0 is exactly zero. Therefore, among all lifts modulo p^ell of the R named residues, the EXACT number having all h_i divisible by p^ell is
    Q^[ 2(ell-1) + sum_(j=1)^(R-2) min(ell-1,v_p(j)) ].
For ell=2 this recovers Cauchy's Q^[1+(R-1)/p] when s>=2. No lifts attain credit >s. Equivalently with independent Haar lift digits the exact tail probability for common credit C=min_i v_p(h_i) is
    Pr(C>=ell) = Q^[-sum_(j=1)^(R-2) max(0,ell-1-v_p(j))]   (1<=ell<=s),
and 0 for ell>s. The credit is zero when s=0, and >=1 deterministically when s>=1. This is a measure-preserving normal-coordinate law, not an assumption of independent original arithmetic constraints.

For example p=3,f=r=4,R=28 gives s=3 and Q=81. The first digit solving credit two has Q^10 choices (including both fixed-coordinate choices). Among j=1..26, eight are divisible by 3 and two by 9, so sum min(2,v)=10; plus 2(3-1)=4 gives Q^14. Thus the full two-digit lift reaching credit three has exactly Q^14 choices out of Q^56. The marked normalized solution has every h_i valuation 3, and the equidistant ordinary exponent is (28*81-1)t-4-min(t,3). The case is no longer an open higher-step search.

## 4. Archive and scope

- [S181 p-adic Mahler measure and singular residue lifting](https://github.com/eliottcassidy2000/math/commit/f4b62dda0172033be8fab0c85e8949f4d4b3fe4a) supplies the distinction between formally singular residue coordinates and a properly divided lift chart.
- [Gilbreath moment-chart density barrier at every degree](https://github.com/eliottcassidy2000/math/commit/8618343b5ced6ef5e998739667bfe0b06e7c84b7) suggests retaining ALL marked moments; here the exponent grade tells exactly how much to divide each.
- [Local seam stress versus chart-cycle force-moment flow](https://github.com/eliottcassidy2000/math/commit/aaeda538554ab09d6a116aa7f86ebacf4b1f410b) motivates retaining the single shared terminal budget while replacing the dependent equations by an independent local coordinate system.

Immediate peer bridge: Cauchy's global residue identities and Euler's singular Frobenius lift matrix. The proof above changes coordinates rather than trying to force the latter matrix to be surjective. It solves the local equidistant higher correction problem, not the source-selected global lift or the archimedean comparison. No computation or Lean rebuild is needed for the Hensel proof; the displayed count is an arithmetic consequence, not a claimed exhaustive enumeration.
