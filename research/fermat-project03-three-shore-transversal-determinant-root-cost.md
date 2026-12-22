# Three-shore transversal determinant bound: a stronger root price for tame clock torsion

This improves the universal Hadamard lower bound in [Riemann's root-cost and growing-capacity theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8356eb46c866d42e2488f517d635f4a92baf9ee7/research/riemann-project03-three-clock-torsion-capacity-log-optimal.md) and [Heraclitus's root-order theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85bcaaa2d60bd232b7414c3ae23413493aa1026c/research/heraclitus-project03-three-saturated-clocks-unbounded-integral-torsion.md). It uses the actual three-way column partition, not just each row's length. The new bound is for every such saturated indicator bank (including overlapping cycles and sparse depth orders), not only addition-chain presentations.

## Exact structural bound

Let A be any nonsingular r-by-r 0/1 matrix with its columns divided into three named shores, and at most one nonzero from each shore in every row. Write c_{j,i} for the number of ones in column i of shore j, after restricting to this square minor. Then

    |det A| ≤ min_{j=1,2,3} prod_i c_{j,i}.

Proof: expand the determinant along all columns of one shore at once. Their supports are disjoint, so a nonzero term chooses exactly one distinct row from each column support. There are precisely prod_i c_{j,i} such choices. The chosen square minor of that shore is a permutation matrix and has determinant ±1. The complementary minor uses only the other two shores. Negate the columns in one of them: every remaining row then has at most one +1 and at most one −1. This is the transpose of an oriented graph incidence matrix with a possible deleted ground, hence totally unimodular. For completeness, a square submatrix with a row of at most one nonzero reduces by row expansion; otherwise every row has +1 and −1 and its all-ones vector is in the kernel. Induction gives determinants 0 or ±1. Therefore each Laplace term is 0 or ±1 and the triangle inequality gives the bound. This also supplies a signed forest-transversal interpretation of the integral index: count only the choices whose residual two-shore minor is nonzero, with their actual signs.

Let P(n) be the greatest product of positive integer parts summing to n, with P(0)=P(1)=1. Explicitly P(3a)=3^a, P(3a+1)=4·3^(a−1) for a≥1, and P(3a+2)=2·3^a. An empty shore gives bound 1. In a nonsingular matrix at most one shore can cover every row, since the sum of all columns in either complete shore would otherwise equal the all-ones vector, giving a nontrivial dependence. Thus at least one shore contains at most r−1 ones in total, and its positive column counts sum to at most r−1. We obtain the finite and exponential bounds

    |det A| ≤ P(r−1) ≤ 3^((r−1)/3).

If the square minor has b connected blocks in its bipartite incidence graph, each block is square because a nonzero determinant supplies a perfect matching. Apply the result to each block of order r_i: |det A|≤∏ P(r_i−1)≤3^((r−b)/3). These are upper bounds, not assertions of equality.

With fixed support counts, retain the sharper product rather than P. For a shore with c nonzero columns and H occupied rows, its product is at most floor(H/c)^(c−s) ceil(H/c)^s with s=H mod c. In particular a small fixed shore gives a polynomial determinant bound even if the other two shores are large.

## Application to the actual residue-prime obstruction

Let I be the rectangular saturated three-clock indicator matrix with R residual physical root rows and rank r, and let E be the sum of p-valuations of its nonzero intrinsic Smith factors. Every nonzero r-minor is divisible by p^E. It inherits the disjoint within-shore support property, giving

    p^E ≤ P(r−1) ≤ P(R−1);
    R ≥ 1 + 3 E log(p)/log(3).

At the level of asymptotic root cost this increases the universal lower coefficient from 2/log₂3=1.2618595 to 3/log₂3=1.8927893 roots per bit, a factor 3/2 improvement. This holds without the one-seed unit-definition restriction used in the recent plastic-constant optimization; the more specific 2.464965255 root/bit compiler bound (and its optimality in the restricted six-register model) is not an unrestricted lower bound. We do not assert that the new lower bound is attained by actual tame cosets.

Examples of the new necessary root count, computed from the exact integer product P:
- [p=8737](https://github.com/eliottcassidy2000/absolute-shtuka/blob/716619b4af13a3dbfdbb9deb4085c6206b910009/research/lagrange-project03-small-tame-three-clock-residue-torsion-addition-chain.md), E=1: ≥26 residual roots, formerly ≥17; current witness uses45.
- [p=24841](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cd81f0914183219b31cc1a5bc9c720a072da8549/research/nemenyi-project03-three-skipped-clocks-residue-prime-torsion.md), E=1: ≥29 rather than19; witness57.
- p=9117077, E=3: ≥133 rather than88; witness315.
- [p=805303297](https://github.com/eliottcassidy2000/absolute-shtuka/blob/555d09b823e804a62f7498834f76f798756c9cee/research/erdos-project03-three-clock-torsion-subcubic-arbitrary-girth.md), E=1: ≥58 rather than38; witness827 (extra high-girth constraints).

For comparison [Araujo, Balogh and Wang, Maximum determinant and permanent of sparse 0-1 matrices](https://arxiv.org/abs/2011.01892) give a general sparse determinant bound 2^(2r/3) with at most 3r ones. Here the extra 3-shore structure reduces the exponential base further, to 3^(1/3). The present proof is elementary and does not invoke their theorem. The bank's intrinsic torsion must be separated from externally imposed caps or unobserved free coordinates; the inequality does not price the latter.

## Finite independent replay

For r=3,4,5,6 I enumerated all unordered sets of r distinct possible nonzero rows for every positive three-shore size partition (up to permuting shores). Repeated rows are singular, so this misses no nonsingular matrices in that finite model. Max determinants are 2,2,3,4 with respectively 35,330,9191,358309 checked row sets. Empty-shore cases are TU. This verifies the inequality and shows that it is not sharp in the smallest orders.

```js
function det(A){let n=A.length,a=A.map(r=>r.slice()),d=1,s=1;
 for(let k=0;k<n-1;k++){let i=k;while(i<n&&!a[i][k])i++;if(i===n)return 0;
 if(i!==k){[a[i],a[k]]=[a[k],a[i]];s=-s}let p=a[k][k];
 for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)a[i][j]=(a[i][j]*p-a[i][k]*a[k][j])/d;
 for(let i=k+1;i<n;i++)a[i][k]=0;d=p}return Math.abs(s*a[n-1][n-1]);}
function P(n){if(n<=1)return 1n;let a=Math.floor(n/3),r=n%3;
 return r===0?3n**BigInt(a):r===1?4n*3n**BigInt(a-1):2n*3n**BigInt(a)}
for(let n=3;n<=6;n++){
 let mx=0,checks=0;
 for(let a=1;a<=n-2;a++)for(let b=a;b<=n-a-1;b++){
  let c=n-a-b;if(c<b)continue;let rows=[];
  for(let x=-1;x<a;x++)for(let y=-1;y<b;y++)for(let z=-1;z<c;z++){
   if(x<0&&y<0&&z<0)continue;let row=Array(n).fill(0);
   if(x>=0)row[x]=1;if(y>=0)row[a+y]=1;if(z>=0)row[a+b+z]=1;rows.push(row)}
  let T=[];function rec(i){
   if(T.length===n){let d=det(T);checks++;mx=Math.max(mx,d);
    let S=[T.slice()],products=[],start=0;
    for(let width of [a,b,c]){let prod=1;for(let j=start;j<start+width;j++)prod*=T.reduce((x,row)=>x+row[j],0);products.push(prod);start+=width}
    if(d>Math.min(...products)||BigInt(d)>P(n-1))throw Error("bound");return;}
   for(let j=i;j<=rows.length-(n-T.length);j++){T.push(rows[j]);rec(j+1);T.pop()}}
  rec(0)}
 if(mx!==[2,2,3,4][n-3]||checks!==[35,330,9191,358309][n-3])throw Error("census");
}
```

## Archival bridges and next step

- [Exact all-hot integer-break fiber](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/research/gilbreath-all-hot-exact-integer-break.md): the same P(n) is an attained synthetic observer fiber bound; here it bounds signed choices and may overcount determinant cancellation.
- [Three-color shore quadratic torsion and theta graph](https://github.com/eliottcassidy2000/math/commit/b6e93fea5e9a84bd19d18d8b0ef8abc4592ef077): small shores lead to polynomial growth and overlapping cycles can beat disjoint polygons. The product bound recovers polynomial scaling but does not replace the tighter theta proof.
- [Seven dyadic unimodular gluings/four even](https://github.com/eliottcassidy2000/math/commit/548421109838c940e76eef49ddc5fb979559c8b1): a common discriminant register distinguishes integral gluing from a mere rational rank computation. Here the signed transversal minor is the corresponding missing integral datum.

Next seek cancellation bounds on the signed forest transversal sum, or sharpen constant for the actual cycle-rank-three subclass. This is a local tame indicator determinant calculation, not global absolute-shtuka descent.
