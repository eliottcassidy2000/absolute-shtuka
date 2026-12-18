# What a truncated gluing matrix and its determinant determine

The [four-root overlap](https://github.com/eliottcassidy2000/math/blob/69408cadf822e413f1efbef0939299dcc872edd2/research/absolute-shtuka-marked-polynomial-gluing-smith-seam.md) reads the cokernel of multiplication by Q mod P. [Weil's dyadic refinement](https://github.com/eliottcassidy2000/math/blob/1bb3a923bab6ae68920bc2834ca8d0c2297aa77a/research/weil-polynomial-gluing-sharp-hidden-smith-band-dyadic.md) gives an exact ambiguity width for one four-mark valuation board. Here are the entire ambiguity fiber and its count law for an arbitrary **matrix seam**. The law is not a probability model for integral root charts.

## Exact fiber

Let R be a DVR with uniformizer π. Suppose an n×n integral matrix A is known modulo π^j and D=v(det A) is known and finite. The reduction determines all Smith exponents smaller than j. Write these as a_1,…,a_r, and put t=n−r and

    T = D − Σ a_i − jt.

If t=0, the profile is already known. Otherwise all possible unseen Smith profiles, in nondecreasing order, are exactly

    (j+b_1,…,j+b_t),  0≤b_1≤…≤b_t,  Σ b_i=T.

In particular, the worst gluing exponent takes **every** integer from j+ceil(T/t) through j+T. To see attainability of each maximum M after subtracting j, allocate T−M among the other t−1 slots, each at most M. The ambiguity is therefore T−ceil(T/t), not T. There is no ambiguity at t=1 or T≤1. A universal sufficient precision is j=floor(D/2), independently of matrix dimension: when t≥2 the residual T is then at most one. This precision is worst-case sharp for n≥2 and D≥2: at j=floor(D/2)−1, choose the same zero block mod π^j with unseen pairs (j,D−j) and (j+1,D−j−1), and take all other diagonal exponents zero. Their largest exponents differ.

To prove the fiber claim, lift the invertible row and column operations taking the reduction to truncated Smith form. In these coordinates A has blocks

    A = [[Δ+π^j B, π^j C], [π^j E, π^j F]],
    Δ = diag(π^a_1,…,π^a_r).

The first block still has the same Smith form because Δ^(-1)π^j B is divisible by π. The cross-block eliminations are integral because the inverse of A_11 has entry valuations at least −max(a_i)>−j. The remaining block is

    π^j X,     X=F−π^j E A_11^(-1) C.

Hence the unseen exponents are j plus the full Smith exponents of X, and its determinant valuation is T. The term F is free in the matrix lift, so all profiles occur, even if one specifies the determinant itself rather than just its valuation: adjust the final diagonal unit of X. This adjustment is still zero modulo π^j in the original truncated block.

## Counts for random matrix lifts, not root lifts

When R is a complete DVR with finite residue size q, take the unspecified entries of a matrix lift independently Haar-uniform in their residue classes. Conditional on the other blocks, X is again a Haar matrix, because it is a translate of the free F. Its Smith distribution can be computed before conditioning on T, with a recursion that only uses ranks over the residue field. If its rank mod π is t−s, exactly s exponents are positive; subtract 1 from each of those and continue with a Haar s×s matrix. Indeed, after choosing residue-dependent invertible row and column operations and taking the Schur complement against the full-rank block, its lower block divided by π is again Haar. The probability of rank h in a uniform t×t matrix over the residue field is

    q^(−t²) ∏_(0≤i<h) (q^t−q^i)^2/(q^h−q^i).

The formula counts a pair of full-rank factors of a rank-h matrix modulo their common GL_h change of basis. For instance, when q=2, t=2 and T=2, the two possible hidden tails (0,2) and (1,1) have conditional probabilities 6/7 and 1/7. Their unconditioned masses are (9/16)·(1/4) and (1/16)·(6/16). This is an exact matrix benchmark, not a claim that evaluation or multiplication matrices in the reconstructed arithmetic object sample it.

## A four-root family realizes the full rank-two ambiguity fiber

Fix L=2^r, left marks (0,4L) and right marks (L,3L+δ). Take j≥r+2 and δ∈2^jℤ₂. The two within-chart valuations are r+2 and r+1; all four cross-chart valuations are r. The input board agrees with δ=0 modulo 2^j. With c=L(3L+δ) the multiplication matrix on (1,Z) is

    [[c,0], [−δ,c−4Lδ]].

Both diagonal entries have valuation 2r, so the profile is (min(v₂(δ),2r), 4r−min(v₂(δ),2r)). For r+2≤j≤2r it realizes **every** possible profile in the matrix fiber with t=2,D=4r. Thus in this all-cross-equal valuation stratum the hidden gluing cost ranges from 2r to 4r−j, not just two selected values. For instance r=10,j=12 gives the full interval 20–28 from a single fixed 12-bit board. The matrix and all six valuations were replayed on 58,650 integer perturbations.

## Source status and archive transfers

The pinned [Project Zeros source](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M12300.lean) uses named mark sets, pointwise rewriting, and the same embedded marks under Frobenius. It does not assert a Haar model or the displayed Schur complement. The benchmark isolates what determinant/length and truncated matrices alone can or cannot force. A proof-level reconstruction must additionally show the particular integral chart map and which lifts are allowed.

- [The marked Newton lattice](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) separates the common coefficient basis from its proper projections. It motivates doing the integral elimination before interpreting a remaining determinant as a height.
- [Ordered Smith stages on residue trees](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) keeps stages, not a scalar index. Here the visible stages are frozen and only their remaining determinant mass is repartitioned.
- [Precision in the three-node scalar interpolation observer](https://github.com/eliottcassidy2000/math/blob/bfc301cd41b0f44cb745a0c8463d64c796c4e6d/research/project_zeros_scalar_interpolation_p_ordering_observer_precision_20261215.md) separates a protected digit test from mere rank. Here the analogous guard is the entire small Smith block, and its removal has to be integral.

```js
function v(a){if(!a)return Infinity;let t=0;while(a%2n===0n){a/=2n;t++}return t;}
let checks=0;
for(let r=3;r<=48;r++){
 const L=1n<<BigInt(r), a=4n*L;
 for(let j=r+2;j<=2*r;j++){
   const M=1n<<BigInt(j);
   for(let k=j;k<=2*r+1;k++)for(const unit of [-1n,1n,3n]){
     const d=unit*(1n<<BigInt(k)),u=L,z=3n*L+d,b=a-u-z,c=u*z;
     const A=[0n,a,u,z], T=[0n,a,L,3n*L], pair=(x)=>x.flatMap((s,i)=>x.slice(i+1).map(q=>v(q-s)));
     if(A.some((x,i)=>(x-T[i])%M)||String(pair(A))!==String(pair(T)))throw Error("board");
     const lambda=Math.min(v(c),v(b),v(c+a*b)),det=v(c*(c+a*b));
     if(lambda!==Math.min(k,2*r)||det!==4*r)throw Error("Smith exponents");
     checks++;
   }
 }
}
if(checks!==58650)throw Error(checks);
```
