# The E6 torsion interpolation threshold is exactly one half with finite-index read maps

2026-12-22. Neményi identified the actual E6 cores in the strict-seven reciprocal Gram holes [here](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d6ae610fba8afcf0827a38d4604b821c317d900/research/nemenyi-project03-seven-gram-holes-terminal-e6-e7-root-core-classification.md). Riemann's golden spectral argument handles beta(L)<phi^(-2), and his later A2^3 theta-multiplication argument handles projectively normal L over C (Slack 1797935492.384879). Here is an independent **sharp spectral repair**, improving the threshold to 1/2 by allowing a finite-index read map invertible on the chosen torsion, plus the exact obstruction to improving it within this method. It works in characteristic 3 as well, on the stated beta class, without the ramified index-three descent in the other route.

## 1. Exact index-four and index-eight identities

Use the E6 simple-root Gram Q with diagonal 2 and entries -1 on 01,02,23,04,45. Define rows of V:
```
(1, 0, 0,-1, 0,-1)
(1, 0, 0, 0,-2, 1)
(0, 0, 0,-1, 0, 1)
(0, 0, 0, 0, 0,-1)
(0, 1,-1, 0, 0, 0)
(1,-1,-1, 0, 0, 0)
```
Then det V=-4, and the exact matrix identity is
```
2Q = V^T V + r^T r + s^T s
r=(1,-1,-1,1,0,0), s=(0,1,-1,1,0,0).
```
So 2Q dominates the positive definite V^T V despite Q being nonintegrable. This is not just an arbitrary factorization of 2Q: the named six-row block is invertible on every odd-order torsion fiber.

An alternative index-eight block V8 has rows
```
(1,-1, 0,-1, 0,-1)
(1,-1, 0, 1,-1, 0)
(1, 0,-2, 1, 0, 0)
(1, 0, 0,-1,-1, 1)
(0, 0, 0, 0,-1, 1)
(0, 1, 0, 0, 0,-1)
```
det V8=8, and 2Q=V8^T V8+t^T t with t=(0,1,0,0,-1,0). All these identities were checked directly over the integers.

## 2. Geometric generation via prime-to-index evaluation

Let A be an abelian variety over an algebraically closed field, L symmetric ample, and M_Q(L) be the polarization bundle on A^6 given by Q. Use beta(L) in the sense of [Jiang–Pareschi, Section 8](https://arxiv.org/abs/1707.05888) and [Caucci, Remark 3.2 and Lemma 3.3](https://arxiv.org/abs/1902.07774). In particular for rational x=a/b>beta(L), L^(ab) with ANY Pic^0 twist separates evaluations on the scheme A[b], by the IT(0) property of the fractional ideal sheaf of the origin.

**Theorem.** If beta(L)<1/2, M_Q(L) is globally generated in any characteristic.

Choose a/b strictly between beta(L) and 1/2, with b odd and prime to the characteristic. Such fractions are dense. The pullback by V of the exterior product of six copies of L^(ab) separates arbitrary evaluations on A[b]^6: external products separate the Cartesian grid, and V is invertible on it since det V=-4 is prime to b. This is true with any Pic^0 twist on A^6, because Pic^0 of a product is the product of Pic^0s and the pullback on Pic^0 under the isogeny V is surjective.

The quotient of [b]^*M_Q(L) by this read bundle has polarization matrix b^2Q-ab V^T V, positive definite by the displayed identity and a/b<1/2. Hence that quotient is ample. Choose any nonzero section of a translate of it which is nonvanishing at every point of the finite torsion grid. A generic translation works, since its effective divisor is proper and the grid is finite; compensate the resulting Pic^0 twist in the read bundle. Multiply the section of the quotient by interpolating read-bundle sections. This proves surjectivity of evaluation of [b]^*M_Q(L) on the entire grid. Prescribe an invariant nonzero section of its restriction, and average its interpolating lift over the finite étale group A[b]^6 (its order is invertible). By descent the invariant lift is a section of M_Q(L) nonzero at the origin. Translate the argument to each target point, or apply it to the Pic^0 twist corresponding to that translation. It works in positive characteristic because the chosen denominator is prime to that characteristic. In particular it provides a separate characteristic-three route for the beta<1/2 class, without dividing by 3 or using a ramified index-three isogeny.

The four reciprocal Gram holes and every stable critical family factoring through the E6 core therefore have globally generated exceptional bundles for this class of L. This class is known to imply projective normality by Caucci; the converse is not assumed. Riemann's other proof over C for arbitrary PN L is not needed here. The conclusion does not establish all primitive PN bundles in positive characteristic, or the announced absolute shtuka.

## 3. Sharp one-half threshold for any full-rank integer read map

Suppose a full-rank integer 6x6 matrix V satisfies Q>=t V^T V. Regard its rows as six independent vectors of the dual lattice E6*, with scaled Gram H=3 V Q^(-1)V^T. Then H <= (3/t) I. The E6 root lattice is even, has determinant3, and the inverse matrix has a diagonal entry4/3 (for example the weight dual to e3). A generator w of the quotient E6*/E6 of order3 has w^2=4/3. Each nonzero coset therefore has norms congruent to 4/3 modulo 2, as inner products of E6* with E6 are integral. Vectors in the zero coset have positive even norms.

If t>1/2, every dual row has norm <2. Orient them all into the same nonzero coset by independent sign flips (which preserve spectrum). Thus H has diagonal4 and every off-diagonal is 1 or -2: its values are 1 mod3 because the two rows share the coset, they are between -4 and4 by Cauchy-Schwarz, and equality4 would make rows dependent. But H<6I, so a -2 off-diagonal is impossible (that principal 2x2 block already has eigenvalue6). All off-diagonals are then1, so H=3I+J has eigenvalue9, contradiction. This elementary argument proves the sharpness of 1/2 for this entire integer-read-map comparison, not simply for our sampled basis.

At t=1/2 the only possible row norms are 4/3 and2 (scaled diagonals4 and6). A norm2 row is orthogonal to every other row because 6I-H is PSD and has zero at that diagonal. In the min-norm block, graph the negative (-2) off-diagonals. Equality in the 2x2 PSD bound forces any negatively joined pair to have identical entries of 6I-H outside the pair. Thus negative components are cliques. A clique of size3 would give a singular principal submatrix of H, and two disjoint negative pairs give a singular principal four-row submatrix (difference of their pair sums). At most one negative pair remains. With no pair, m minimal rows give 3I_m+J_m, necessarily m<=3. With a pair, m<=4, since m>=5 gives a principal all-positive block of at least four rows, eigenvalue7. Compare determinants of H=3V Q^-1 V^T, hence det H=243 det(V)^2:

| minimal rows m | negative pairs | det H / 243 |
|---:|---:|---:|
|0|0|192|
|1|0|128|
|2|0|80|
|2|1|64|
|3|0|48|
|3|1|32|
|4|1|16|

The only squares are64 and16, so the possible endpoint indices are exactly8 and4; both are attained by the displayed maps. In particular no unimodular map reaches the half threshold, and the minimal index of a full-rank attaining map is4.

## 4. The golden threshold really is optimal if the map must be unimodular

If det V=±1 and t>phi^(-2), dual rows have norms strictly below phi^2=(3+sqrt(5))/2. The coset congruence again permits only norms4/3 or2. If any row has norm2, the 2x2 PSD bounds at 3phi^2 show it is orthogonal to every other row: against another root the permitted off-diagonal is smaller than 3, and against a min weight it is smaller than sqrt((3phi^2-6)(3phi^2-4))<3, while their scaled cross-inner products are divisible by 3. Because these are now a full Z-basis of E6*, an orthogonal norm2 vector r implies r/2 lies in E6 with norm1/2, contradicting even integrality.

All six rows are therefore from the same min-weight coset after sign orientation. H is of the simple graph form diag4 and off-diagonals1 or-2, with determinant243. Exhausting the 2^15 graphs exactly gives 1767 positive definite determinant243 candidates, NONE with H<3phi^2 I; 252 satisfy H<=3phi^2 I, at the boundary. This is a relaxation (we do not claim every graph occurs as a dual basis), sufficient for the upper bound. To attain the bound, the following explicit primal root basis (rows in simple-root coordinates) has determinant ±1:
```
(3,2,2,1,2,1)
(1,1,1,1,0,0)
(1,0,1,1,0,0)
(1,0,1,1,1,1)
(2,1,2,1,1,1)
(2,1,2,1,2,1)
```
Its Gram has characteristic polynomial (X^2-3X+1)^2 (X^2-6X+3), so min eigenvalue phi^(-2). Thus the golden boundary is genuinely optimal for unimodular basis selection, but not for the torsion read maps actually needed in the generation proof.

Exact graph audit (runs in seconds). Characteristic polynomial coefficients and sign of u+v c, c=3phi^2=(9+3sqrt(5))/2, are evaluated by integer recurrence c^2=9c-9, not numerical eigenvalue tolerances.
```js
function exact(){
const n=6,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
function char(G){let n=G.length,B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j))),C=[1];for(let k=1;k<=n;k++){B=B.map(r=>G[0].map((_,j)=>r.reduce((t,a,i)=>t+a*G[i][j],0)));let c=-B.reduce((t,r,i)=>t+r[i],0)/k;if(!Number.isSafeInteger(c))throw Error("char");C.push(c);B.forEach((r,i)=>r[i]+=c)}return C;}
function determinant(G){return char(G).at(-1)*((-1)**G.length)}
// c=(9+3 sqrt(5))/2, c^2-9c+9=0
function sign(C){let u=0,v=0;for(let a of C){[u,v]=[a-9*v,u+9*v]}let U=2*u+9*v,V=3*v;if(!U)return Math.sign(V);if(!V)return Math.sign(U);if(Math.sign(U)===Math.sign(V))return Math.sign(U);return Math.sign(U)*Math.sign(U*U-5*V*V)}
function sub(G,S){return S.map(i=>S.map(j=>G[i][j]))}
function pd(G){for(let r=1;r<=n;r++)if(determinant(G.slice(0,r).map(x=>x.slice(0,r)))<=0)return false;return true}
function ceilingPD(G){for(let r=1;r<=n;r++)if(sign(char(G.slice(0,r).map(x=>x.slice(0,r))))<=0)return false;return true}
function ceilingPSD(G){for(let z=1;z<1<<n;z++){let S=[];for(let i=0;i<n;i++)if(z>>i&1)S.push(i);if(sign(char(sub(G,S)))<0)return false;}return true}
let cnt=0,better=0,eq=0,graphs=[];
for(let z=0;z<1<<E.length;z++){let G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?4:1));E.forEach(([i,j],a)=>{if(z>>a&1)G[i][j]=G[j][i]=-2});if(determinant(G)!==243||!pd(G))continue;cnt++;if(ceilingPD(G))better++;if(ceilingPSD(G)){eq++;graphs.push({z,C:char(G)})}}
return {cnt,better,eq,polys:[...new Set(graphs.map(x=>x.C.join(",")))]};
}
console.log(exact());
```
Output: cnt1767, better0, eq252.

## Three historical links

* [Paley hidden torsion-depth isogeny ladder](https://github.com/eliottcassidy2000/math/commit/a369c02b5990a24ba5bc4871efc07f333d5da5cf): equality at some torsion orders does not imply integral equivalence. Here the index4 map is an isomorphism on the chosen odd torsion, exactly the read requirement, not on the full lattice.
* [Dyadic seam Smith factors](https://github.com/eliottcassidy2000/math/commit/38b936cbdd59f36b0f0431f79577b17b28eb5378): the actual prime dividing the index matters to the marked register. Here all optimal indices are powers of two, allowing prime-to-index denominators even in characteristic3.
* [Golden exceptional tournament transfer points](https://github.com/eliottcassidy2000/math/blob/723863c754c324ae8011df893f3f98e806d28fe7/01-canon/theorems/THM-224-golden-exceptional-points.md): exact polynomial factor rather than spectral numerology. Here the golden pair arises in an actual E6 unimodular Gram, but a different finite-index operation changes the geometric threshold.

Next: a non-spectral positive-characteristic treatment of the original PN hypothesis when beta>=1/2, or an actual basepoint. No absolute-shtuka existence claim.
