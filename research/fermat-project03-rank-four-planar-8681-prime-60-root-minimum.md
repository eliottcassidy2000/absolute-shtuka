# Rank-four planar three-clock torsion: exact p=8681 and 60-root simultaneous minimum

Euclid's [planar dual three-cycle minimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e3d56f03dade82b53a53f17a2014a0b7c4041a2/research/euclid-project03-tetrahedral-planar-dual-exact-prime-and-root-minimum.md) is p=102121, 224 roots at rank 3. One additional cycle buys a much smaller simultaneous minimum within the rank-four planar even-path, nonblind first-two-shore, pairwise-coprime-clock model. Use the triangular prism as primal and triangular bipyramid as dual.

**Theorem.** In that model with q≥2 and cycle rank 4, the smallest residue prime supporting intrinsic positive p-torsion is p=8681, and the smallest physical nonpivot root count is 60. They are attained together by a weighted triangular bipyramid. This improves the arithmetic prime in Lagrange's [compressed 45-root construction at p=8737](https://github.com/eliottcassidy2000/absolute-shtuka/blob/716619b4af13a3dbfdbb9deb4085c6206b910009/research/lagrange-project03-small-tame-three-clock-residue-torsion-addition-chain.md), but does **not** improve its root count or imply unrestricted minimality.

## Geometric and arithmetic gates

Littlewood's independent [sharp planar rank-four and rank-five capacity theorem](https://github.com/eliottcassidy2000/math/blob/fde711bb64cd6858a87f9edd057127202b7af0d2/research/littlewood-project03-planar-dual-capacity-rank-four-five-exact.md) and Riemann's [orbit-averaged proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c08449a21ddd69b5d6d0cb3793e46f587af773f1/research/riemann-project03-planar-dual-rank-four-five-sharp-capacity.md) give rank-four capacity τ≤3B^4/256 for total half-length B. For completeness, a simple planar graph on five vertices is a subgraph of K5 minus one edge (the triangular bipyramid); loops do not help and parallel weights aggregate. Average the weight assignment by its S3×S2 symmetry using concavity of log det of the reduced positive-definite Laplacian. Put a on its three base edges, b on its six spokes, B=3a+6b. The positive spectrum is 3a+2b twice, 3b,5b, and the matrix-tree factor is 1/5. Thus τ=3b²(B−4b)², maximized at b=B/8, a=B/12. The cotree upper bound for arbitrary third labels on a planar even-path core is also valid by [Parmenides' Cauchy–Binet observation](https://github.com/eliottcassidy2000/abstract-structures/blob/a351ab2320e0b3720bc324f4f38ffdbcc6e5695f/abstract-concepts/project03-connected-even-path-rank-three-sharp-prime-root-minimum.md); the construction here is explicitly facial.

Euler's identity on the connected rank-four primal counts its left and right nonblind labels B−3 and B. Therefore m≥B−2, n≥B+1, h≥5. The common period requires p−1 divisible by q m n h, q≥2 and m,n,h pairwise coprime. Hence

    10(B−2)(B+1)+1 ≤ p ≤ 3B^4/256.

For B=4,…,28 these inequalities are incompatible (B<4 already impossible for a rank-four even-path connected core). At B=29 they allow p∈[8101,8288]. Since qh≥10 and any qh>10 is at least12, only q=2,h=5 and multiplier1 can fit. The first pair m=27,n=30 is not coprime, while the next possible pair is already too large. B≥31 forces p≥9281. At B=30 the smallest arithmetic candidate is m=28,n=31,h=5,q=2, p=8681, which is prime by trial division. Thus simultaneous p and B minima occur if this determinant is occupied.

## Literal witness

Dual edges, in order 01,02,12,03,13,23,04,14,24, have half-lengths

    (1,2,4,3,6,4,4,3,3).

They sum to B=30 and grounded Laplacian (ground vertex4) is

    [ 10  -1  -2  -3 ]
    [ -1  14  -4  -6 ]
    [ -2  -4  13  -4 ]
    [ -3  -6  -4  13 ].

Its determinant is 8681: one intrinsic p-channel, others units. Use oriented triangular faces of the dual (013),(123),(203),(104),(214),(024), so its plane dual is a triangular prism. Subdivide each primal edge into an even path of the corresponding half-length. In the left/right incidence chart each consecutive pair carries respectively the two incident face labels. There are 27 left labels, 30 right labels and four visible plus one blind face label. The CRT address period Q=4340 splits into 28·31·5. All 60 literal root triples have distinct nonzero addresses, largest4339. Generator 15 has order8680 with factors2,5,7,31; its Teichmüller lift modulo p² is 15104955. All 180 marked clock evaluations agree. Further, the full 60×60 indicator minor obtained by deleting the redundant first left column has determinant +8681, independently verifying the physical Smith conclusion rather than relying solely on the face calculation.

## Rank-five next arithmetic gate

For rank 5 Littlewood and Riemann give τ≤B^5/648, attained continuously by the equal-weight octahedral dual, whereas the other maximal planar graph K2 joined to P4 has capacity 9B^5/6250. For a length-two p-primary channel, q≥2,h≥6, hence p≥12(B−3)(B+1)+1. The two inequalities τ≥p² yield B≥93,308, i.e. ≥186,616 physical nonpivot roots and p≥104,474,354,941. The prime gate sharpens this continuous lower bound. The first prime passing the capacity and pairwise-coprime clock fences is 104,492,270,653, at B=93,315 and B=93,316, with m=93,313, n=93,317, q=2,h=6. For p at most this threshold, Q=(p−1)/(mn) must equal 12, because the next possible qh multiplier is ≥14 and its price at B=93,308 already exceeds the threshold. The only smaller coprime pairs passing the exact tree ceiling are:
- B=93,310: p=104,478,833,725 divisible by 5;
- B=93,312: p=104,485,552,117 divisible by 29;
- B=93,314: p=104,490,031,045 divisible by 5.
Trial division verifies the first surviving prime. Also the capacity at B=93,314 is smaller than that prime squared. Consequently **p≥104,492,270,653 and R≥186,630** are exact arithmetic-gate lower bounds for the rank-five even-path model, not a determinant-occupation or cyclic p² witness. [Riemann's independent universal label-capacity theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b2a1db71fe662a87342e607bfab49c079d82ee78/research/riemann-project03-rank-five-universal-label-capacity-octahedral.md) extends the tree ceiling to nonplanar cores, so these necessary inequalities apply there as well. Euclid's [weighted asymmetry theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/00dbf829320df06824c2d6fb96b8b79bafb1ba76/research/euclid-project03-rank-optimal-planar-torsion-forces-complete-asymmetry.md) excludes the exactly symmetric optimizer at rank5, so the remaining question is an asymmetric arithmetic construction.

## Replay

```js
const p=8681,m=28,n=31,h=5,Q=(p-1)/2;
const dualedges=[[0,1],[0,2],[1,2],[0,3],[1,3],[2,3],[0,4],[1,4],[2,4]],w=[1,2,4,3,6,4,4,3,3],faces=[[0,1,3],[1,2,3],[2,0,3],[1,0,4],[2,1,4],[0,2,4]];
let rows=[],left=7,right=1,R=Array.from({length:5},()=>Array(5).fill(0n));
for(let e=0;e<dualedges.length;e++){
 let [u,v]=dualedges[e],a=faces.findIndex(f=>f.some((x,i)=>x===u&&f[(i+1)%3]===v)),b=faces.findIndex(f=>f.some((x,i)=>x===v&&f[(i+1)%3]===u));
 if(a<0||b<0)throw Error("face");
 let path=[a+1,...Array.from({length:w[e]-1},()=>left++),b+1];
 for(let j=0;j<w[e];j++){rows.push([path[j],right,v],[path[j+1],right,u]);right++}
 let l=BigInt(w[e]);R[u][u]+=l;R[v][v]+=l;R[u][v]-=l;R[v][u]-=l;
}
const pow=(a,b,m)=>{a=BigInt(a);b=BigInt(b);m=BigInt(m);let x=1n;for(;b;b>>=1n,a=a*a%m)if(b&1n)x=x*a%m;return x};
for(let d=2;d*d<=p;d++)if(p%d===0)throw Error("prime");
if(pow(15,p-1,p)!==1n||[2,5,7,31].some(f=>pow(15,(p-1)/f,p)===1n))throw Error("order");
const z=pow(15,p,BigInt(p)**2n),inv=(a,b)=>{for(let i=1;i<b;i++)if(a*i%b===1)return i;throw Error("inv")},ms=[m,n,h],A=rows.map(r=>r.reduce((s,v,i)=>s+v*(Q/ms[i])*inv(Q/ms[i]%ms[i],ms[i]),0)%Q);
if(rows.length!==60||left!==28||right!==31||new Set(A).size!==60||A.includes(0)||z!==15104955n||Math.max(...A)!==4339)throw Error("physical");
for(let j=0;j<rows.length;j++)for(let i=0;i<3;i++){let H=(p-1)/ms[i],x=pow(z,A[j],BigInt(p)**2n);if(pow(x,H,BigInt(p)**2n)!==pow(z,H*rows[j][i],BigInt(p)**2n))throw Error("labels")}
const I=rows.map(([a,b,c])=>[...Array.from({length:left-2},(_,i)=>BigInt(a===i+2)),...Array.from({length:right-1},(_,i)=>BigInt(b===i+1)),...Array.from({length:h-1},(_,i)=>BigInt(c===i+1))]);
function det(A){let n=A.length,a=A.map(r=>r.slice()),d=1n,s=1n;
 for(let k=0;k<n-1;k++){let i=k;while(i<n&&!a[i][k])i++;if(i===n)return 0n;
 if(i!==k){[a[i],a[k]]=[a[k],a[i]];s=-s}let p=a[k][k];
 for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let num=a[i][j]*p-a[i][k]*a[k][j];if(num%d)throw Error("bareiss");a[i][j]=num/d}
 for(let i=k+1;i<n;i++)a[i][k]=0n;d=p}return s*a[n-1][n-1]}
if(det(I)!==8681n||det(R.slice(0,4).map(x=>x.slice(0,4)))!==8681n)throw Error("Smith");
for(let B=4;B<=28;B++)if(3*B**4>=256*(10*(B-2)*(B+1)+1))throw Error("early");
if(3*29**4>=256*10*27*31+256||3*29**4>=256*12*27*30+256)throw Error("B29 exclusion");
if(10*29*32+1<=8681||3*29**4>=256*8681)throw Error("min");
for(let B=5n;B<93308n;B++){let p=12n*(B-3n)*(B+1n)+1n;if(B**5n>=648n*p*p)throw Error("rank5 early")}
const lim=104492270653n,gcd=(a,b)=>b?gcd(b,a%b):a;
if(14n*(93308n-3n)*(93308n+1n)+1n<=lim||93314n**5n>=648n*lim*lim)throw Error("rank5 price");
let pass=[];
for(let B=93308n;12n*(B-3n)*(B+1n)+1n<=lim;B++)
 for(let m=B-3n;12n*m*(B+1n)+1n<=lim;m++)
 for(let n=B+1n;12n*m*n+1n<=lim;n++){
  if(gcd(m,n)>1n||gcd(m,6n)>1n||gcd(n,6n)>1n)continue;
  let p=12n*m*n+1n;if(B**5n<648n*p*p)continue;
  let f=2n;while(f*f<=p&&p%f)f++;
  if(f*f>p)pass.push([B,p].join(","));
 }
if(pass.join(";")!=="93315,104492270653;93316,104492270653")throw Error("rank5 gate");
```

## Archive routes

- [Ternary prism gain codes](https://github.com/eliottcassidy2000/math/commit/37bf966c29d8b9bdaff4aec6b396d631a40e42dc): dual odd-face syndrome and primal gauge demonstrate why the triangular prism carries five marked face labels rather than a mere six-vertex graph.
- [June LRC zonotope, matroid and Foster conductance](https://github.com/eliottcassidy2000/math/commit/328a59b4dc4608e8e4ae54f934791f238786743e): suggests joint allocation rather than optimizing separate cells; here the tree-volume logarithm has a single shared weight budget. Its LRC conjecture is not used as a theorem.
- [Seven-label pentagonal bipyramid](https://github.com/eliottcassidy2000/math/commit/5035640dc9a031aa068b756f46611615e71d81d7): the same rim/spoke split with a different vertex count need not favor uniform edge weights. Continuous optimization is only the first gate; actual p and CRT labels are the second.

This is an exact local rank-four facial/planar even-path torsion result, not a global shtuka construction or claim about arbitrary nonplanar rank four. The lower bound applies to signed third-label variants on planar cores by the cotree upper bound, but no claim about nonplanar K3,3 cores or odd paths.
