# Four-input multihomogeneous laws: complete reciprocal degree menu and exact cover frontier

2026-12-22. Continuing [Heraclitus's complete graph bundle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eec8e7e67acd37d916763896e5f4a7e86e9642a5/research/heraclitus-project03-multihomogeneous-group-law-mixed-degree-graph-cover-frontier.md) and the subsequent ternary / Hall extension. This is a mathematical model for Project03 M10272/M38224's local homogeneous subtraction-law witness, not a Lean source recompilation or a proof of absolute shtuka.

## Main theorem

Let A be a g-dimensional abelian variety over an algebraically closed field, L a complete symmetric very ample line bundle giving a projectively normal embedding. For the four-input sum map (or any fixed signed sum by inversion on inputs), a multihomogeneous polynomial addition law of positive integer degree vector d exists **if and only if** sum 1/d_i <= 1. Every admissible exceptional bundle is globally generated, and its numerical rank is three on equality, four on strict inequality.

For any proposed finite bank of admissible degree vectors, with independent choice of section per chart, a geometrically complete bank exists iff:
* at least 3g+1 charts of one identical marked critical degree vector, or
* at least 4g+1 charts total.

At g=2 this is the next **7 -> 9** transition. Unlike arity three, some minimal admissible vectors already have positive definite polarization: 6 of 20 sorted minimal degree vectors. The other 14 are critical. With marked inputs the counts are 108 ample minimal vectors and 215 critical vectors.

## From laws to integer Gram

Write mu=sum p_i. As in the local law/section correspondence, exceptional bundle M_d=(tensor p_i^* L^{d_i}) tensor mu^*L^{-1}. Write Q_d=diag(d)-J. The theorem of the cube expresses pullbacks of symmetric L under integral linear forms as quadratic functions in the coefficients, exactly in Pic, not only numerically: if Q_d=sum_v vv^T with integer v, then M_d is isomorphic to tensor_v (sum_i v_i p_i)^*L. Indeed expand each pullback into the singleton factors and the pairwise Poincare factors; the singleton exponents are Q_ii and each pair exponent is Q_ij. This proves global generation if an integer Gram certificate exists.

Conversely if Q_d is not PSD, some integer vector z has z^T Q_d z<0. If a section were nonzero at point x, pull it back along y↦x+(z_1 y,...,z_r y). The pulled-back bundle is numerically L^{z^T Q_d z}, antiample, while the section is nonzero at y=0. Impossible. By scaling diag(d), PSD is equivalent to sum 1/d_i<=1, with one-dimensional kernel spanned by (1/d_i) on equality. On strict inequality Q is positive definite. Projective normality and the global-section correspondence produce actual multihomogeneous polynomial tuples from each section.

The remaining issue for arity four is whether integer Gram representations always exist. They do; note that a REAL square root alone would not prove the claim.

## Exhaustive minimal degree table

Sort d. It suffices to construct the entrywise minimal admissible degree vectors, since any larger degree adds singleton pullbacks. With a remaining reciprocal budget a/b>0 and k denominators left, the next denominator must be at most ceil(k*b/a) for minimality: if it were larger, decreasing the final denominator by one would leave every remaining denominator at least ceil(k*b/a), hence the reciprocal sum still within budget. With one denominator left it is exactly ceil(b/a). Recurse with reduced budget, nondecreasing denominators and strict positive budget until the last term. This gives the following complete table. Each row lists d, rank type, and the actual integer row vectors v whose outer products sum to diag(d)-J; repeated vectors are separate factors.

```
2,3,7,42 | critical | (1,-1,-1,-1) (0,1,-2,-2) (0,0,1,-6)
2,3,8,24 | critical | (1,-1,-1,-1) (0,1,-2,-2) (0,0,1,-3) (0,0,1,-3)
2,3,9,18 | critical | (1,-1,-1,-1) (0,1,-2,-2) (0,0,1,-2) (0,0,1,-2) (0,0,1,-2)
2,3,10,15 | critical | (1,-1,-1,-1) (0,1,-2,-2) (0,0,2,-3)
2,3,11,14 | ample | (1,-1,-1,-1) (0,1,-2,-2) (0,0,2,-2) (0,0,1,-2)
2,3,12,12 | critical | (1,-1,-1,-1) (0,1,-2,-2) (0,0,2,-2) (0,0,1,-1) (0,0,1,-1)
2,4,5,20 | critical | (1,-1,-1,-1) (0,1,-1,-1) (0,1,-1,-1) (0,0,1,-4)
2,4,6,12 | critical | (1,-1,-1,-1) (0,1,-2,1) (0,1,0,-3)
2,4,7,10 | ample | (1,-1,-1,-1) (0,1,-2,0) (0,1,0,-2) (0,0,1,-2)
2,4,8,8 | critical | (1,-1,-1,-1) (0,1,-2,0) (0,1,0,-2) (0,0,1,-1) (0,0,1,-1)
2,5,5,10 | critical | (1,-1,-1,-1) (0,1,-1,0) (0,1,-1,0) (0,1,0,-2) (0,0,1,-2)
2,5,6,8 | ample | (1,-1,-1,-1) (0,1,-2,1) (0,1,0,-2) (0,1,0,-1)
2,5,7,7 | ample | (1,-1,-1,-1) (0,1,-1,-1) (0,1,-1,0) (0,1,0,-1) (0,0,1,-1) (0,0,1,-1) (0,0,1,-1)
2,6,6,6 | critical | (1,-1,-1,-1) (0,2,-1,-1) (0,0,1,-1) (0,0,1,-1) (0,0,1,-1)
3,3,4,12 | critical | (1,-1,0,0) (1,0,-1,-1) (0,1,-1,-1) (0,0,1,-3)
3,3,5,8 | ample | (1,-1,0,0) (1,0,-1,-1) (0,1,-1,-1) (0,0,1,-2) (0,0,1,-1)
3,3,6,6 | critical | (1,-1,-1,1) (1,0,0,-2) (0,1,-2,0)
3,4,4,6 | critical | (1,-1,-1,1) (1,0,0,-2) (0,1,-1,0) (0,1,-1,0)
3,4,5,5 | ample | (1,-1,0,0) (1,0,-1,-1) (0,1,-1,0) (0,1,0,-1) (0,0,1,-1) (0,0,1,-1)
4,4,4,4 | critical | (1,-1,-1,1) (1,-1,1,-1) (1,1,-1,-1)
```

All 320 entries in these Gram certificates were independently checked by exact integer arithmetic. Counts of distinct ordered permutations: 215 rank-three and 108 rank-four minimal types. For example, (2,3,7,42) splits into just three forms x1−x2−x3−x4, x2−2x3−2x4, x3−6x4, whereas its nearby minimal ample neighbor (2,3,11,14) requires four listed forms. The ordinary uniform critical (4,4,4,4) uses the three balanced Hadamard sign rows, so the same diagonal kernel is obtained by three signed tetrahedral cuts rather than the six simple pair differences.

## Joint rank and cover

For a family of bundles factored into integer line pulls, let V_i be the set of their integer row vectors. A subfamily S has joint image dimension g*rank_Q(union V_i). The mixed-bank criterion is exactly existence of S with |S| greater than this dimension. Here is a proof specialized to integral-line bundles that also extends the graph Hall law to arbitrary integral rows.

If such a subset exists, choose generic hyperplane sections on the joint image in the product of the target projective spaces. Each chart is basepoint-free on that image, so successive generic sections cut dimension at least one until the intersection is empty. Pullback is empty as well.

For the converse assume all subsets satisfy |S|<=g rank(union V_i). Take the direct sum of g copies of Q^r, and for each i allow every v in V_i in each of the g copies. The dimension of the span of the union is precisely g times the row rank. There are independent representatives, one per chart: prove by induction on the family size, splitting at a proper nonempty tight subset if present. Choose its independent representatives first; in the quotient the rank conditions for remaining families follow from the original condition on their union with the tight subset. If no proper subset is tight, choose any nonzero representative from the final family; quotient by it decreases rank by at most one, leaving all other rank inequalities true. This is a direct linear proof of the transversal test.

Put N=rg and D_i=c1(M_i). Append N−k copies of the product polarization (Q=I), where k is chart count. The volume polynomial for symmetric integer matrices is proportional to det(Q)^g: diagonalize a rational positive definite Q by a rational basis change, clear denominators to an integer matrix S, pull back by the isogeny S of degree det(S)^{2g}, then use the product formula on diagonal Q. Polynomial continuation gives the identity for all combinations. By Cauchy–Binet the coefficient of t_1...t_k z^{N−k} in det(zI+sum t_i Q_i)^g is positive: assign each independent representative to its chosen copy, and complete those vectors to a basis using standard unit vectors. All other terms are nonnegative squares. Thus D_1...D_k times the extra ample class has strictly positive top intersection number.

For any actual sections, empty common intersection would force that product to vanish (each divisor class has support in its zero locus, or use the top Chern class of their direct sum and its nowhere-zero combined section). Therefore no bank without a violating subfamily is complete. This argument holds in all characteristics.

For our exceptional four-input bundles, all critical Q have rank 3 and distinct critical marked degrees have distinct rational kernel rays (normalization sum 1/d_i=1 fixes proportionality). Any sum of two distinct critical Q, or a sum involving any ample Q, has rank 4. Thus the only possible rank violations are too many copies of a single critical type or too many total charts, proving the claimed frontier. Repeated copies of a given bundle have independently chosen sections.

## Replay for exact menu

```js
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
function menu(k,a=1n,b=1n,lo=2n,pre=[],out=[]){
 if(k===1){let m=(b+a-1n)/a;if(m>=lo&&m>=2n)out.push([...pre,Number(m)]);return out}
 let max=(BigInt(k)*b+a-1n)/a;
 for(let d=lo;d<=max;d++){
  let aa=a*d-b,bb=b*d;if(aa<=0n)continue;
  let g=gcd(aa,bb);menu(k-1,aa/g,bb/g,d,[...pre,Number(d)],out)
 }
 return out
}
const cert=[[[2,3,7,42],[[1,-1,-1,-1],[0,1,-2,-2],[0,0,1,-6]]],[[2,3,8,24],[[1,-1,-1,-1],[0,1,-2,-2],[0,0,1,-3],[0,0,1,-3]]],[[2,3,9,18],[[1,-1,-1,-1],[0,1,-2,-2],[0,0,1,-2],[0,0,1,-2],[0,0,1,-2]]],[[2,3,10,15],[[1,-1,-1,-1],[0,1,-2,-2],[0,0,2,-3]]],[[2,3,11,14],[[1,-1,-1,-1],[0,1,-2,-2],[0,0,2,-2],[0,0,1,-2]]],[[2,3,12,12],[[1,-1,-1,-1],[0,1,-2,-2],[0,0,2,-2],[0,0,1,-1],[0,0,1,-1]]],[[2,4,5,20],[[1,-1,-1,-1],[0,1,-1,-1],[0,1,-1,-1],[0,0,1,-4]]],[[2,4,6,12],[[1,-1,-1,-1],[0,1,-2,1],[0,1,0,-3]]],[[2,4,7,10],[[1,-1,-1,-1],[0,1,-2,0],[0,1,0,-2],[0,0,1,-2]]],[[2,4,8,8],[[1,-1,-1,-1],[0,1,-2,0],[0,1,0,-2],[0,0,1,-1],[0,0,1,-1]]],[[2,5,5,10],[[1,-1,-1,-1],[0,1,-1,0],[0,1,-1,0],[0,1,0,-2],[0,0,1,-2]]],[[2,5,6,8],[[1,-1,-1,-1],[0,1,-2,1],[0,1,0,-2],[0,1,0,-1]]],[[2,5,7,7],[[1,-1,-1,-1],[0,1,-1,-1],[0,1,-1,0],[0,1,0,-1],[0,0,1,-1],[0,0,1,-1],[0,0,1,-1]]],[[2,6,6,6],[[1,-1,-1,-1],[0,2,-1,-1],[0,0,1,-1],[0,0,1,-1],[0,0,1,-1]]],[[3,3,4,12],[[1,-1,0,0],[1,0,-1,-1],[0,1,-1,-1],[0,0,1,-3]]],[[3,3,5,8],[[1,-1,0,0],[1,0,-1,-1],[0,1,-1,-1],[0,0,1,-2],[0,0,1,-1]]],[[3,3,6,6],[[1,-1,-1,1],[1,0,0,-2],[0,1,-2,0]]],[[3,4,4,6],[[1,-1,-1,1],[1,0,0,-2],[0,1,-1,0],[0,1,-1,0]]],[[3,4,5,5],[[1,-1,0,0],[1,0,-1,-1],[0,1,-1,0],[0,1,0,-1],[0,0,1,-1],[0,0,1,-1]]],[[4,4,4,4],[[1,-1,-1,1],[1,-1,1,-1],[1,1,-1,-1]]]];
const key=x=>x.join(",");
if(menu(4).map(key).join("|")!==cert.map(x=>key(x[0])).join("|"))throw Error("menu");
let counts=[0,0],marked=[0,0],checks=0;
for(let [d,V] of cert){
 let a=1n,b=1n;for(let u of d){a=a*BigInt(u)-b;b*=BigInt(u)}
 let t=Number(a!==0n);counts[t]++;
 let mult=24;for(let u of new Set(d))for(let j=2;j<=d.filter(v=>v===u).length;j++)mult/=j;
 marked[t]+=mult;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  if(V.reduce((s,v)=>s+v[i]*v[j],0)!==(i===j?d[i]-1:-1))throw Error("gram");checks++;
 }
}
console.log({counts,marked,checks}); // [14,6], [215,108], 320
```

## Three archive connections

* [March Sylvester/Phi6 lossless reciprocal product](https://github.com/eliottcassidy2000/math/commit/b1beaba755dbad891e2ad28e1a9e372257635a0e): the exact remainder 1/42 after 1/2+1/3+1/7 becomes the final critical degree 42. Going to arity five the same branch has (2,3,7,43,1806), but a general integer Gram certificate there is not established here.
* [March 24-cell/permutohedron trinity](https://github.com/eliottcassidy2000/math/commit/206f582e4573991d52b9715dc11f008d4309837e): the three balanced Hadamard rows at d=(4,4,4,4) are orthogonal opposite-pair cuts on four inputs. S4 permutes these axes up to signs, exactly its action on the three pair partitions; the orientation signs are lost by outer products. This is a literal alternative polarization factorization, not identification of the polytopes.
* [March Walsh sine quadratic decomposition](https://github.com/eliottcassidy2000/math/commit/a905075c54a72dd9fe5634a59099967fedb3515c): its rank-one quadratic observations motivate distinguishing realizable integer linear-form pulls from an arbitrary real PSD shadow. In the present model the 320 exact Gram entries give section constructions, not merely a numerical spectral criterion.

Open next step: arity five has 342 sorted minimal reciprocal types by the same finite recursion (147 critical,195 ample), but a general integer-Gram factorization or a substitute algebro-geometric proof is needed; PSD alone must not be called global generation in higher arity.
