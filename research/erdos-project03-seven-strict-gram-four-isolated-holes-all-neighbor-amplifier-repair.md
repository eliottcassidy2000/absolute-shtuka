# Seven-input strict Gram obstructions are isolated: all marked neighbours and both amplifiers close

2026-12-22. Extends [Neményi's four genuine minimal strict-seven obstructions](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba4263ff893763d0dc238271b9afb6a67245c65c/research/nemenyi-project03-seven-strict-four-genuine-integral-gram-obstructions.md), [Gauss's reciprocal coarsening](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9daa57db740aabcc70622739b7e0b1d121fd2531/research/gauss-project03-seven-strict-reciprocal-coarsening-and-2-5-closure.md) and [Hardy's high-power type frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d1fb170bb63bfa65abecdaec249ee21ffe426553/research/erdos-project03-egyptian-critical-degrees-twisted-leg-mixed-cover.md). This is an integral line-pull classification, not a construction of the absolute shtuka.

## 1. Exact all-vector classification, not only minimal types

Write Q(d)=diag(d)-J. Neményi proved that among minimal sorted strict seven-input admissible degree vectors there are exactly four nonintegrable:
```
(3,4,5,9,11,79,503),              det 39
(3,4,7,8,9,29,311),             det 12
(3,5,5,7,11,32,606),            det 30
(3,5,5,11,13,17,25),            det 50
```
The new exact test closes **every one of the 28 immediate marked neighbours d+e_i**. Explicit original-coordinate integral row certificates below subtract finitely many outer products and leave PSD rank exactly five. Ko's theorem ([Erdős–Ko 1938, p. 102](https://www.renyi.hu/~p_erdos/1938-04.pdf), reporting Ko's 1937 rank-five theorem) finishes the residual after splitting its primitive integral kernel. All verification is integer, no rounding used for acceptance.

Therefore the four exceptions are isolated: for any sorted seven-input d with sum 1/d_i<=1, an integral Gram exists **if and only if d is not one of these precise four vectors**. Indeed take any componentwise-minimal admissible vector a<=d by descending finite positive coordinates. If it is integrable, add the required diagonal coordinate squares. If a is one of the four and d differs, some d_i>=a_i+1; use the corresponding marked neighbour, then add further coordinate squares. Equality cases are integrable by the already complete seven-critical classification. Relabeling covers every ordering. Thus there are precisely four unordered holes in the entire admissible seven-input menu, not cones of holes above them.

## 2. Exact scalar amplification

For each of the same four Q, **both 2Q and 3Q have integral Gram factorizations** by the eight additional explicit rank-five residual certificates below. Seven need only two initial rows, and for 3Q of the determinant-50 exception three initial rows suffice. The largest absolute coefficient across all 36 certificates is 33. Because every m>=2 is a nonnegative combination of 2 and 3, every mQ for integer m>=2 is a sum of integral squares. In contrast Q itself is not.

Consequently every higher-power exceptional bundle for these tuples admits not only abstract global generation but a literal expression as a tensor product of integral line pulls. For symmetric L, the theorem of the cube converts the matrix factorization into the corresponding line-bundle identity. In the original embedding this means the *mth power of the exceptional bundle* is generated, not that the original degree tuple always has a globally generated exceptional bundle. In the embedding by L^m this is the exact bundle attached to the same original degree vector. The additive diagonal repair above gives a different geometric route: adding one degree on ANY single leg guarantees generation on the original L, with no amplification of the other legs. It is a sharp one-unit repair for the integral Gram obstruction.

## 3. A non-Gram sufficient condition for the original four bundles

For strict Q, M_Q(L)=tensor p_i^*L^{d_i} tensor μ^*L^{-1} is ample (rational diagonalization by isogeny). Suppose the original ample class L is numerically a sum of two ample integral line-bundle classes, not necessarily proportional. Then M_Q(L) is numerically the sum of two ample classes of the same Q form. A tensor product of two ample line bundles U,V on any abelian variety is globally generated: for any point x, the locus of alpha in Pic^0 for which U tensor alpha has a section nonzero at x is nonempty open (translate a nonzero section, using the surjective polarization isogeny). Similarly for V tensor alpha^{-1}. The loci intersect because Pic^0 is irreducible; multiply these two nonvanishing sections. A Pic^0 twist is absorbed into either ample factor. Thus the original four bundles are globally generated whenever L has such a numerical decomposition. This is strictly broader in non-rank-one Néron–Severi settings than requiring an actual symmetric tensor power. It does not show that every projectively normal very ample L decomposes. For a complex abelian variety of polarization type with first elementary divisor >=2, the integral Riemann form divides by that first divisor, giving the simpler numerical-power special case. The primitive case remains the key geometric question.

## 4. Independent residual replay

I independently enumerated 351,182 minimal strict seven-input tuples beginning (2,5), removed all 334,404 with a 2–5-leg exact reciprocal block, and obtained Riemann's 16,778 residuals. They all close: 542 with minimum three-coordinate columns, 9,010 by a single dual-unit row after initial unit removal, and 7,226 by the full three-coordinate search. The exact rank distribution of the 16,778 residual matrices after the stated rows is `rank4:583, rank5:16195`; all verified by fraction-free PSD elimination. This is independent of Gauss's smaller coarsening-filtered list.

On Gauss's further 4,978-row residual menu (after removing the (2,5) family) I verified 4,934 explicit positive certificates by different searches, in original coordinates:
- 2,724 using a two-leg simultaneous peel with common coordinate + opposing sign and disjoint remaining unit coordinates;
- 1,238 using the strict dual-unit equation after first-leg unit peel;
- 972 using a full second-leg removal after the first unit peel.
The remaining 44 under these deliberately capped searches include Neményi's four genuine obstructions; lack of my own search witness is not negative evidence. The [3,962 original coordinate row sets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6665ac26a2fe033a626544666fbcab58a670dc7f/research/data/erdos-project03-strict-seven-two-leg-and-dual-certificates.json) and [972 additional row sets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb2d4b421ee892531b23f9faaeb82454f171e6b5/research/data/erdos-project03-strict-seven-whole-second-leg-certificates.json) are published and verified.

The two-leg method writes the first two columns B with Gram Q_P, then picks the remaining integral columns y_j with B^Ty_j=(-1,-1). Let y0=B(Q_P)^(-1)(-1,-1) and z_j=y_j-y0. The remaining PSD test is diag(d_remaining)-k'J-Z^TZ, k'=1+||y0||², the exact reciprocal debt coefficient. If S=sum 1/d_remaining and δ=1-k'S, testing on w_j=1/d_j gives
||sum z_j/d_j||² <= Sδ.
At minimal strictly admissible degrees δ/k' < 1/(d_last(d_last-1)). Hence the weighted near-kernel bound locates the last column within a bounded Euclidean radius around its real compensating center, regardless how large the last denominator is. This was used only to find candidate integer columns; all acceptance tests used exact PSD. For the dual-unit search on strict Q=diag(d)-kJ, the identity is A·sum w_i v_i² + k(sum w_i v_i)²=LA with L=lcm(d), w_i=L/d_i, A=L-k sum w_i. The final coordinate is a quadratic equation; every candidate was confirmed by the integer identity and independently by residual PSD/rank.

## 5. All 36 short repair certificates (literal original-coordinate rows)

Each record below specifies the obstructed d, and either k=2 or3 (multiply Q by k), or a zero-based raised coordinate (add its diagonal unit). Subtract the outer products of rows. The result must be PSD rank exactly five. These are compact witnesses, not a numerical promise.

```json
[{"d":[3,4,5,9,11,79,503],"k":2,"rows":[[0,0,0,0,1,-8,5],[1,-1,0,-2,2,-4,4]],"rank":5,"t":"amp"},{"d":[3,4,5,9,11,79,503],"k":3,"rows":[[0,0,0,0,0,5,-32],[0,1,2,-3,-3,-3,-3]],"rank":5,"t":"amp"},{"d":[3,4,7,8,9,29,311],"k":2,"rows":[[0,0,1,-2,0,2,12],[0,0,1,-2,0,3,1]],"rank":5,"t":"amp"},{"d":[3,4,7,8,9,29,311],"k":3,"rows":[[0,0,0,2,-3,4,-17],[0,1,-1,1,0,-6,-8]],"rank":5,"t":"amp"},{"d":[3,5,5,7,11,32,606],"k":2,"rows":[[0,0,0,1,-1,-2,6],[0,0,0,1,1,-7,-9]],"rank":5,"t":"amp"},{"d":[3,5,5,7,11,32,606],"k":3,"rows":[[0,0,0,1,-2,0,24],[0,0,0,1,-2,3,-33]],"rank":5,"t":"amp"},{"d":[3,5,5,11,13,17,25],"k":2,"rows":[[0,0,0,1,-3,-1,5],[0,0,0,1,-2,1,0]],"rank":5,"t":"amp"},{"d":[3,5,5,11,13,17,25],"k":3,"rows":[[0,0,2,-2,-2,1,-3],[0,1,-2,-1,1,5,-2],[0,1,-1,1,-4,1,4]],"rank":5,"t":"amp"},{"d":[3,4,5,9,11,79,503],"raised":0,"rows":[[1,1,-1,-1,-1,-1,-1],[0,0,1,0,0,-5,-13],[0,0,1,-2,-1,1,0]],"rank":5,"t":"neighbor"},{"d":[3,4,5,9,11,79,503],"raised":1,"rows":[[0,0,1,-1,-1,-6,5],[0,1,-1,0,0,-1,15],[0,0,0,0,2,-5,-5],[0,1,0,-2,0,2,-9]],"rank":5,"t":"neighbor"},{"d":[3,4,5,9,11,79,503],"raised":2,"rows":[[0,1,-1,-2,1,1,1],[0,1,-1,1,-1,0,-9],[0,0,0,0,1,-4,0]],"rank":5,"t":"neighbor"},{"d":[3,4,5,9,11,79,503],"raised":3,"rows":[[0,0,0,1,0,-4,11],[0,0,0,1,0,-5,-17],[0,0,1,-1,-1,-3,4],[0,-1,1,-1,2,0,-3]],"rank":5,"t":"neighbor"},{"d":[3,4,5,9,11,79,503],"raised":4,"rows":[[0,1,0,0,-3,0,0],[0,0,0,1,0,-8,4],[0,0,1,-2,0,-2,10]],"rank":5,"t":"neighbor"},{"d":[3,4,5,9,11,79,503],"raised":5,"rows":[[0,0,0,2,-2,-3,-3],[1,-1,0,0,-1,1,1],[1,0,-1,-1,0,-2,-2]],"rank":5,"t":"neighbor"},{"d":[3,4,5,9,11,79,503],"raised":6,"rows":[[0,1,0,0,-2,-4,-9],[0,0,1,-1,-1,-2,14],[0,0,1,-2,0,3,-8]],"rank":5,"t":"neighbor"},{"d":[3,4,7,8,9,29,311],"raised":0,"rows":[[1,1,-1,-1,-1,-1,-1],[0,0,0,0,2,-1,-8],[0,0,0,1,-1,-1,-12],[0,0,0,1,0,-3,7]],"rank":5,"t":"neighbor"},{"d":[3,4,7,8,9,29,311],"raised":1,"rows":[[0,0,0,1,-2,-1,7],[0,0,1,-2,0,0,1],[0,1,0,-1,-1,2,3],[1,-1,0,0,-1,1,-4]],"rank":5,"t":"neighbor"},{"d":[3,4,7,8,9,29,311],"raised":2,"rows":[[0,0,2,-2,0,0,0],[1,-1,-1,-1,1,1,1]],"rank":5,"t":"neighbor"},{"d":[3,4,7,8,9,29,311],"raised":3,"rows":[[0,0,1,-1,0,2,-4],[0,0,1,1,-1,-3,-9],[0,0,1,-2,1,-2,2],[0,1,-1,0,0,-2,6]],"rank":5,"t":"neighbor"},{"d":[3,4,7,8,9,29,311],"raised":4,"rows":[[0,1,-1,-1,0,1,9],[0,0,1,-1,1,-1,-7],[0,0,1,1,-2,-1,4],[1,0,-1,0,-1,-2,-4]],"rank":5,"t":"neighbor"},{"d":[3,4,7,8,9,29,311],"raised":5,"rows":[[0,1,0,-1,-1,0,3],[0,0,0,0,1,-3,-1],[0,0,1,-2,1,0,-3],[1,0,-1,0,-1,-2,-5]],"rank":5,"t":"neighbor"},{"d":[3,4,7,8,9,29,311],"raised":6,"rows":[[0,0,1,1,-2,-1,-3],[1,0,0,-2,-1,1,-2]],"rank":5,"t":"neighbor"},{"d":[3,5,5,7,11,32,606],"raised":0,"rows":[[1,-1,1,-1,-1,0,8],[0,0,1,0,0,-2,-18],[1,0,-1,-1,1,-1,-7],[0,0,0,1,0,0,6]],"rank":5,"t":"neighbor"},{"d":[3,5,5,7,11,32,606],"raised":1,"rows":[[1,-2,0,0,0,0,0],[1,1,-1,-1,-1,-1,-1]],"rank":5,"t":"neighbor"},{"d":[3,5,5,7,11,32,606],"raised":2,"rows":[[1,-1,1,-1,-1,-1,-1],[1,0,-2,0,0,0,0]],"rank":5,"t":"neighbor"},{"d":[3,5,5,7,11,32,606],"raised":3,"rows":[[0,0,1,0,-1,0,-13],[0,0,0,0,1,-2,3],[0,1,-1,0,0,0,-15],[0,-1,1,0,0,-2,-8]],"rank":5,"t":"neighbor"},{"d":[3,5,5,7,11,32,606],"raised":4,"rows":[[0,0,0,1,-1,-1,15],[0,0,0,0,1,-4,7],[0,0,0,1,-2,0,-4],[0,0,0,1,0,-3,-16]],"rank":5,"t":"neighbor"},{"d":[3,5,5,7,11,32,606],"raised":5,"rows":[[0,1,-1,-1,2,-1,-6],[0,1,0,0,-2,0,-15],[0,0,1,-1,0,-2,-2],[0,0,0,0,0,1,-7]],"rank":5,"t":"neighbor"},{"d":[3,5,5,7,11,32,606],"raised":6,"rows":[[0,0,0,1,-2,1,4],[0,0,0,1,-1,-2,7],[1,0,0,-1,-2,0,-5]],"rank":5,"t":"neighbor"},{"d":[3,5,5,11,13,17,25],"raised":0,"rows":[[1,-1,0,0,1,1,0],[0,0,1,-2,1,-2,1],[0,0,0,1,0,-1,0],[0,-1,1,1,-2,0,1]],"rank":5,"t":"neighbor"},{"d":[3,5,5,11,13,17,25],"raised":1,"rows":[[1,-2,0,0,0,0,0],[1,1,-1,-1,-1,-1,-1]],"rank":5,"t":"neighbor"},{"d":[3,5,5,11,13,17,25],"raised":2,"rows":[[1,-1,1,-1,-1,-1,-1],[1,0,-2,0,0,0,0]],"rank":5,"t":"neighbor"},{"d":[3,5,5,11,13,17,25],"raised":3,"rows":[[0,0,1,-1,1,-3,-1],[0,0,0,2,-2,-1,0],[0,-1,1,1,0,1,-3]],"rank":5,"t":"neighbor"},{"d":[3,5,5,11,13,17,25],"raised":4,"rows":[[0,0,1,-1,0,-3,1],[0,1,0,-1,0,0,-3],[1,-1,0,0,-1,0,-2],[1,0,-1,-1,0,-1,1]],"rank":5,"t":"neighbor"},{"d":[3,5,5,11,13,17,25],"raised":5,"rows":[[0,0,1,-2,0,-2,2],[0,0,1,0,0,-1,-3],[0,1,0,-2,-1,2,-1]],"rank":5,"t":"neighbor"},{"d":[3,5,5,11,13,17,25],"raised":6,"rows":[[0,0,1,-1,-2,2,-2],[0,0,1,1,-1,-3,-1],[0,-1,1,-1,1,0,1]],"rank":5,"t":"neighbor"}]
```

Independent verifier, also applicable to the linked 4,934 row sets (there use Q directly):

```js
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function rankPSD(M){
 let n=M.length,r=0;
 for(let i=0;i<n;i++){
  let p=M[i][i]; if(p<0n)return -1;
  if(!p){for(let j=i+1;j<n;j++)if(M[i][j])return -1;continue}
  r++;let g=0n;
  for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){
   M[j][k]=p*M[j][k]-M[j][i]*M[i][k];g=gcd(g,M[j][k])
  }
  if(g>1n)for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)M[j][k]/=g;
 }
 return r;
}
function verify(c){
 let d=c.d.slice(),k=c.k??1;
 if(c.raised!==undefined)d[c.raised]++;
 let M=d.map((x,i)=>d.map((_,j)=>BigInt(k*((i===j?x:0)-1))));
 for(let v of c.rows)for(let i=0;i<7;i++)for(let j=0;j<7;j++)
  M[i][j]-=BigInt(v[i])*BigInt(v[j]);
 return rankPSD(M);
}
// every short repair certificate: verify(c)===5
// every linked strict-menu certificate: 0<=verify(c)<=5
```

Three archived bridges:
* [March tournament path-complex vertex rank drop](https://github.com/eliottcassidy2000/math/commit/e680645eaada100ce918efb0fc939a9d66908832) keeps exact rank loss under named deletion. Our marked degree neighbours repair the obstruction at any leg, while bare rank seven cannot see the four holes.
* [July formally checked two-projection rigidity](https://github.com/eliottcassidy2000/math/commit/7e6f7585ca7e27f4d88089532363d17cab1a5abd) uses an actual 2x2 determinant to force rank one. Here two dual unit rows orthogonal in the dual metric force exact residual rank five, not approximate singularity.
* [Independent inverse-discriminant one-place gluing audit](https://github.com/eliottcassidy2000/math/commit/fedbaabee80f3f59eff64d7dd17f0b96855ab15e) separates a prescribed obstruction from a broader conjecture by changing a concrete coefficient gate. Here diagonal elevation removes every integral obstruction, while original-bundle generation remains distinct.

The next goal is to test the primitive polarization case without integral factors. The four obstructions are genuine for the stated construction, but none yet supplies an actual geometric basepoint.
