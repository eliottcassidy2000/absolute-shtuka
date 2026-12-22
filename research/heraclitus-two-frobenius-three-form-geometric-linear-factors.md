# Two-Frobenius first determinants: exact geometric linear-factor census via exterior three-forms

2026-12-22. Extend [Weil's sharp two-grid degree and six-cycle calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f36af68d39b27e48de136877bd61f866cc9216c/research/weil-project03-two-frobenius-grids-six-cycle-sharp-total-degree.md). Set Q=q^a,R=q^b,a<b,a∤b,s=b mod a,g=gcd(s,b), S=q^s, K=F_(q^g). Note (Gauss's correction): gcd(s,b) can exceed gcd(a,b), e.g. (a,b)=(3,8), s=2. The coefficient and factor field below is the common fixed field of the two actual Frobenius powers, not necessarily the intersection of the two sampled grid fields. F8/F256 thus has 21 linear factors in its triple determinant. The proof and census apply unchanged after this field correction. The first determinant family has degree D=1+S+R. In the exceptional tie where the line generators also have this degree, the theorem below concerns the determinant subspace, not arbitrary combinations with the extra line generators. Coefficients are assumed in K, and factors are tested over the entire algebraic closure.

Let V=K^N with coordinate linear forms e_i. For ω in Lambda^3 V* define
```
F_ω(X)= Σ_(i<j<k) ω_ijk det [ X_l, X_l^S, X_l^R ]_(l=i,j,k).
```
This is injective (distinct coordinate supports and distinct exponent monomials) and GL_N(K)-equivariant, because raising to powers S,R fixes coefficients in K.

**Theorem.** Every geometric linear factor of a nonzero F_ω is defined over K up to scalar, is simple, and corresponds precisely to a line in
```
D_ω={ l in V* : l wedge ω=0 }.
```
Its dimension is exactly 0,1,or3, never2. Thus the possible numbers of geometric linear factors are exactly 0,1,or |K|²+|K|+1 (subject to dimension). This is a sharper marked tensor classification within Weil's first-degree space. It does not assert irreducibility of the remaining factor or determine all balanced splitting degrees.

## 1. No hidden extension-field linear factors

Take a geometric linear equation solved as X_N=Σ_(i<N) a_i X_i after permuting coordinates. If it divides F_ω, substituting this equation makes every polynomial coefficient zero. At least one ω_ijN≠0, for otherwise F_ω is independent of X_N and cannot become zero upon this substitution.

Restrict first to the two remaining variables X_i,X_j with ω_ijN≠0. Every other determinant drops out. In the surviving determinant subtract a_i times its i row and a_j times its j row from its N row. The new row is
```
(0, (a_i^S−a_i)X_i^S+(a_j^S−a_j)X_j^S,
    (a_i^R−a_i)X_i^R+(a_j^R−a_j)X_j^R).
```
The four monomials X_i^(S+1)X_j^R, X_i^R X_j^(S+1), X_i^(R+1)X_j^S, X_i^S X_j^(R+1) in its determinant expansion have individual coefficients respectively ±(a_i^S−a_i), ±(a_j^S−a_j), ±(a_i^R−a_i), ±(a_j^R−a_j). They cannot coincide with one another or the other terms because 1<S<R and R−S≥2. Hence a_i,a_j are fixed by both Frobenius powers and belong to K.

This proves K-rationality for every index incident to a nonzero coefficient of the slice ω_ijN. For an unincident index k, choose a nonzero pair (i,j) in the slice. Restrict to X_i,X_j,X_k. The only two possible nonzero determinants are the original triple ijk and ijN with the substituted row (other slice coefficients having k vanish). Because a_i,a_j are already K-rational, their row contributions cancel. Comparing the three possible exponents of X_k gives
    a_k = a_k^S = a_k^R
(the same signed ratio of ω_ijk and ω_ijN in each case). Thus the whole linear equation is K-rational. This argument works over the algebraic closure, not merely in a prescribed extension of K.

## 2. Exact factor meaning and simplicity

By GL_N(K) equivariance take such a linear equation to X_N=0. F_ω is divisible by X_N iff all ω_ijk not involving N vanish, i.e. iff ω=e_N wedge η. That is equivalent to e_N wedge ω=0. Simplicity: after taking a derivative in X_N only the column of exponent1 can contribute. Evaluate at X_N=0 to get a nonzero sum of distinct pair monomials Xi^S Xj^R−Xi^R Xj^S, with coefficients ω_ijN. Hence X_N² does not divide. This proves the claim for every rational line, and section1 rules out all other geometric linear factors.

For a nonzero 3-form ω, if d independent covectors divide it in the exterior algebra, complete them to a basis. Every nonzero monomial must contain all d. Thus d≤3. If d=2, necessarily ω=l1 wedge l2 wedge l3 for some independent l3, so d=3. Conversely d=3 precisely for decomposable nonzero 3-forms. The case d=1 is ω=l wedge η where the induced 2-form in V*/l is not decomposable (alternating rank≥4). Thus the factor spectrum is exactly 0,1,(K²+K+1) as claimed.

## 3. Exact counts in the coefficient space

Write k=|K|, G(N,r) the Gaussian binomial. The three strata of NONZERO coefficient tensors are
```
d=3: (k−1) G(N,3)
d=1: G(N,1)[k^binom(N−1,2)−1−(k−1)G(N−1,2)]
d=0: k^binom(N,3)−1−the preceding two counts.
```
The first is the Grassmannian of 3-subspaces times a nonzero volume scalar. The second chooses the unique dividing line then a nondecomposable nonzero 2-form on the quotient, whose rank2 count is (k−1)G(N−1,2). This counts labeled forms, not equivalence classes.

At k=2 the exact counts (d0,d1,d3) for N=3,4,5,6 are
```
3: 0,0,1
4: 0,0,15
5: 0,868,155
6: 992496,54684,1395
```
Thus dimension5 is the first to permit a one-factor form, and dimension6 first permits no geometric linear factor at all. In fact for every k the same cutoffs hold by substituting the formulas (for N≤5 the d0 formula vanishes, at N6 the sum does not exhaust). This is a 3-form structural transition, not an identification with tournament numbers or Moore existence.

In particular for the triple determinant, all geometric linear factors are exactly the k²+k+1 K-rational lines in its three-dimensional span, all simple; the residual degree is D−k²−k−1. For Q=8,R=16 the 19-degree sample vanisher has seven linear factors and a residual degree12 with *no linear factors over the algebraic closure*. This gives only a residual degree, not a proof of irreducibility or a sharp balanced split. At Q=16,R=32 the corresponding degrees are 35,7,28. These distinctions are essential if factor balance rather than total degree is the target.

## 4. Exact finite tensor replay
All nonzero binary alternating three-forms on dimensions3 through6, i.e. 1,049,614 cases, were evaluated by the literal wedge map. Its kernel dimension is precisely d. This checks the combinatorial count, not the geometric factor proof (which is all-size above).
```js
let rows=[];for(let n=3;n<=6;n++){let choose=k=>{let a=[];for(let m=0;m<1<<n;m++){let t=m,c=0;while(t){t&=t-1;c++}if(c===k)a.push(m)}return a};let t=choose(3),f=choose(4),idx=new Map(f.map((x,i)=>[x,i])),M=Array.from({length:n},(_,i)=>t.map(x=>x>>i&1?0:1<<idx.get(x|1<<i)));let count={};for(let a=1;a<1<<t.length;a++){let b=[],rank=0;for(let i=0;i<n;i++){let x=0;for(let j=0;j<t.length;j++)if(a>>j&1)x^=M[i][j];while(x){let k=31-Math.clz32(x);if(b[k])x^=b[k];else{b[k]=x;rank++;break}}}let d=n-rank;count[d]=(count[d]??0)+1}rows.push({n,count})}return rows
```

## Three archival mechanisms, distinct from the source paper
- [Session104 K4 exterior boundary integral basis](https://github.com/eliottcassidy2000/math/commit/2cc2ce454a55476af94207a958e04faef7fdc6c3) distinguishes a basis-dependent geometric decomposition from a genuine marked wedge. Here the K-rational basis change preserves the exact Frobenius determinant.
- [Cyclic stable three-form null cycles](https://github.com/eliottcassidy2000/math/commit/9cd7cd02e2c4bd1a77b6034ac550e0f913c5a0b3) shows why a 3-form's particular contraction geometry matters beyond its dimension. Here the wedge-kernel, rather than a contraction histogram, reads the geometric linear factors exactly.
- [Semilinear determinant pentagon fixed labels](https://github.com/eliottcassidy2000/math/commit/d5c5752f608899bac511a954ac97e7b5c213fdfd) separates geometric symmetry from a fixed ordered field chart. Here coefficient comparison forces every geometric linear hyperplane itself to descend, not just its orbit.

Scope: finite Frobenius grid obstruction to the source all-polynomial primality predicate. No reconstruction of absolute shtuka, no assertion of general factorization in higher degree.
