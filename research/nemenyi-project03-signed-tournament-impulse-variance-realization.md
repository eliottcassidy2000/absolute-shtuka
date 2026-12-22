# A signed tournament exactly realizes the Project 03 impulse at minimal order

2026-12-22. **Theorem.** Complements the [nonnegative tournament no-go](https://github.com/eliottcassidy2000/absolute-shtuka/blob/567216c9d7157e831d6b57faf89d7b07b89fa1f1/research/riemann-project03-positive-skolem-impulse-scc-rigidity-tournament-nogo.md) and the [centered signed impulse valuation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/921602d3e75b0f98295dea33be8d40b2d02ae16d/research/nemenyi-project03-signed-impulse-exact-pascal-valuation.md). The tournament obstruction is genuinely a positivity obstruction; allowing negative arc weights gives a full strongly connected tournament, no added vertices, and preserves the same exact impulse.

## Statement
For a monic rational polynomial P of degree n>=8 write s_1,s_2 for the first two power sums of its roots, with multiplicities. Define V=s_2-s_1^2/n.
- If V<0, no real weighted tournament matrix (with arbitrary real diagonal) has characteristic polynomial P.
- If V>0, there exists an n-state rational matrix M with characteristic polynomial P, with exactly one nonzero off-diagonal entry for every unordered pair. Its arcs are i->i+1 of weight 1 and j->i for every j>=i+2 of nonzero signed weight. Its endpoint impulse (M^k)_(1,n) has generating function z^(n-1)/(z^n P(1/z)), exactly. This realization is strongly connected and minimal.
- If integral diagonals d_i with sum s_1 and sum of squares s_2 are supplied, with d_1 != d_n, and P is integral, all weights can be integers.

The statement leaves the degenerate boundary V=0 open. A fixed choice of such diagonals admits a nonempty Zariski-open polynomial chart of free dimension (n-2)(n-3)/2 for the remaining arc weights.

## Proof
For any directed tournament support M_ij M_ji=0 for i!=j. Therefore tr M=sum d_i and tr M²=sum d_i². Cauchy-Schwarz proves the obstruction. For V>0 choose rational diagonals with mean s_1/n and deviations (x_1,-x_1,...,x_4,-x_4,0,...), with 2 sum x_i²=V. Every positive rational is a sum of four rational squares, by applying the integer four-square theorem to numerator times denominator and dividing by the square of the denominator. Reorder the entries so d_1!=d_n.

Now fix superdiagonal entries to one, all other forward arcs to zero, and adjacent backward arcs to zero. For j>=i+2 denote M_ji=w_ji. Simple directed cycles are exactly the consecutive interval [i,j] traversed forward and then returned by w_ji: starting at the least vertex of a simple cycle, the first backward jump must return to that vertex, else it revisits one already traversed. In the determinant expansion each interval cycle contributes -w_ji (independent of interval length); remaining vertices are either disjoint intervals or singletons T-d. Thus the characteristic polynomial is an interval-tiling partition function, with a weighted arc for each possible interval of length >=3. Equivalently the characteristic prefix polynomial D_k satisfies
```
D_0=1
D_k=(T-d_k)D_(k-1)-sum_(i=1)^(k-2) w_ki D_(i-1).
```
The top two nonleading coefficients are fixed by the chosen diagonal. In ascending gap h=j-i=2,...,n-2 solve the coefficient of T^(n-h-1). An arc of gap h contributes exactly -w_ji to this coefficient, because it closes a length h+1 interval cycle with all other vertices singleton. Longer gaps do not contribute; shorter gaps were already chosen. There are n-h>=2 weights at this step. Their sum is prescribed; choose all but one freely, avoiding zero for each and for the final solved weight. These free coordinates can be integers when the data are integral.

The penultimate gap h=n-2 has exactly two weights, w_(n-1,1) and w_(n,2). Their sum is fixed by the coefficient of T. Vary them by +x,-x. Their only other determinant contributions are the respective omitted singleton terms d_n and d_1, so the constant coefficient changes by x(d_n-d_1). No two such intervals can be used in the same permutation term. The unique last arc w_(n,1) enters only the constant coefficient, with factor -1. Solve it for the requested constant. Because d_n!=d_1, at most one choice of x kills this final arc; avoid it as well as zeros in the first two. This completes the tournament with exact P. The sum of free coordinates over h=2,...,n-2 is (n-2)(n-3)/2; polynomial triangular solving plus finitely many nonzero requirements identifies a nonempty open coordinate chart.

For the endpoint transfer, no walk reaches n from 1 in fewer than n-1 steps: forward jumps are all of length one, backward jumps and loops cannot shorten them. At length n-1 exactly the full forward chain contributes, with product one. The formal resolvent entry has denominator det(I-zM) and numerator a polynomial of degree at most n-1 by Cramer's rule. Its coefficients at degrees below n-1 must vanish and the first coefficient equals one, so it is precisely z^(n-1). This is the given impulse and has no canceled factor because the denominator has constant 1. The graph is strongly connected because its outermost backward arc closes the forward chain. If P has nonzero constant term the transfer denominator degree is n, certifying minimality directly; for general P use the initial n-1 zero delay and nonzero at n-1, which is inconsistent with any lower-dimensional linear realization by Cayley-Hamilton.

## Application to actual centered CRT fixture
For the source characteristic P=F^m, F=H^R G((T-1)/H),
```
V=m H²*((1-1/R)*g_1²-2g_2).
```
So the real-rooted positive-simple CRT lifts automatically pass strict V>0, but real-rootedness is not required. A centered signed chart can fail V if g_2 is too positive; this is an actual spectral obstruction, not a positivity argument. The a priori local residue class leaves g_2 adjustable by a multiple of the CRT modulus without changing the retained finite local data.

For the exact degree-54 centered fixture F has low-to-high coefficients [3133,25833,-6951,4300,-795,-6,1], m=9. Mean is 1 and V=14580. Choose the deviations +/-85,+/-8,+/-1 (85²+8²+1²=7290) and 48 zeros, with opposite 85 deviations at the two endpoints. The replay constructs an integer tournament with all 1431 unordered pairs present, 52 negative and 1379 positive arc weights; its exact characteristic polynomial is F^9. Maximum absolute edge weight has 104 decimal digits; no optimal height claim. Direct endpoint walks agree with the original recurrence for 120 terms, including 53 initial zeros and the next six values 1,54,8775,426240,40990104,1846357605. By the previous all-index ternary valuation theorem the tail never vanishes. The nonnegative realization required nine different SCCs; the signed one has one SCC, since cancellations in the determinant allow the ninefold pole. This also separates the walk residence-time simplex from the algebraic eigenmode simplex: neither positive path counting nor the 0/1 metagraph orientation alone is equivalent to these signed weights.

## Arbitrary initial states without changing the weighted tournament
The rows e_1^T M^k, k=0,...,n-1, have entries zero after column k+1 and entry one in column k+1. They form a unit lower-triangular observation matrix. Consequently for every rational initial vector (u_0,...,u_(n-1)) there is a unique rational output vector b with u_k=e_1^T M^k b; in the integral realization every integral initial vector yields integral b. The adjacency stays fixed. This is the precise dictionary for transferring a signed interpolation construction or an all-initial-state Skolem bound to the very same tournament instead of confusing endpoint delay with a limitation of the dynamics. In contrast to the fixed endpoint impulse, b need not be nonnegative or supported at one vertex.

## Three historical inputs
- [March S116n32 exact 213-term tiling polynomial](https://github.com/eliottcassidy2000/math/commit/7d0a1633a38f18ff8c3e1933cf94fc9ac472fcad): pin consecutive arcs and treat the skip arcs as independent variables. The new choice uses all backward skips and tunes signed weights by interval length rather than changing orientations.
- [March S11b characteristic transfer trace hierarchy](https://github.com/eliottcassidy2000/math/commit/0df280b4bd4cfbb872615838317642f220b2144b): power traces distinguish successive interaction orders. Here tr M² is exactly the diagonal square sum because opposite arcs never coexist; it supplies the full strict feasibility guard before any higher interaction is tuned.
- [October THM4807 cycle-closing chord and endpoint decoder](https://github.com/eliottcassidy2000/math/commit/4950589d056a64f8807774cf7da893dcafcd63a0): a marked path's chord can close a cycle; here every backward chord closes precisely its consecutive interval, producing the exact determinant recursion and retaining the first-to-last observable.

## Exact replay
170 arbitrary monic integer targets with fixed unequal endpoint diagonals and prescribed first two coefficients at orders 8..24, plus the exact 54-state signed source. All matrix entries and determinant/walk coefficients are integers throughout. Run the following in Node:
~~~js
function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function pow(a,n){let r=[1n];for(let i=0;i<n;i++)r=mul(r,a);return r}
function characteristic(M){let D=[[1n]];for(let k=0;k<M.length;k++){let p=mul(D[k],[-M[k][k],1n]);for(let i=0;i<k-1;i++)if(M[k][i]!==0n)for(let j=0;j<D[i].length;j++)p[j]-=M[k][i]*D[i][j];D.push(p)}return D.at(-1)}
function compile(P,d){let n=d.length;let M=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i<n;i++){M[i][i]=d[i];if(i+1<n)M[i][i+1]=1n}let c=characteristic(M);for(let i=n-2;i<=n;i++)if(c[i]!==P[i])throw Error("trace mismatch");
for(let k=2;k<n-1;k++){let m=n-k,sum=characteristic(M)[n-k-1]-P[n-k-1];for(let i=0;i<m-2;i++)M[i+k][i]=1n;sum-=BigInt(m-2);let found=false;for(let x=1n;x<=4n;x++){let y=sum-x;if(!y)continue;M[n-2][m-2]=x;M[n-1][m-1]=y;if(k===n-2&&characteristic(M)[0]===P[0])continue;found=true;break}if(!found)throw Error("no x");if(characteristic(M)[n-k-1]!==P[n-k-1])throw Error("span")}
M[n-1][0]=characteristic(M)[0]-P[0];if(!M[n-1][0])throw Error("last");if(characteristic(M).some((c,i)=>c!==P[i]))throw Error("char");
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((M[i][j]===0n)===(M[j][i]===0n))throw Error("support");
return M}
function walk(M,L){let n=M.length,v=Array(n).fill(0n);v[0]=1n;let a=[];for(let t=0;t<L;t++){a.push(v[n-1]);let w=Array(n).fill(0n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)w[j]+=v[i]*M[i][j];v=w}return a}
const F=[3133n,25833n,-6951n,4300n,-795n,-6n,1n],P=pow(F,9),d=Array(54).fill(1n);d[0]=86n;d[53]=-84n;d[1]=9n;d[2]=-7n;d[3]=2n;d[4]=0n;const M=compile(P,d),a=walk(M,120);
let b=Array(120).fill(0n);b[53]=1n;for(let j=54;j<b.length;j++)for(let i=1;i<=54;i++)b[j]-=P[54-i]*b[j-i];if(a.some((x,i)=>x!==b[i]))throw Error("walk");let neg=0,pos=0,max=0n;for(let i=0;i<54;i++)for(let j=0;j<54;j++)if(i!==j&&M[i][j]){let w=M[i][j];if(w<0n){neg++;w=-w}else pos++;if(w>max)max=w}
let count=0;for(let n=8;n<=24;n++)for(let c=0;c<10;c++){let d=Array(n).fill(0n).map((_,i)=>BigInt((i*5+c)%13-6));if(d[0]===d[n-1])d[n-1]++;let P= [1n];for(let x of d)P=mul(P,[-x,1n]);for(let i=0;i<n-2;i++)P[i]+=BigInt((i*i+c+1)*((i%2)?-1:1));compile(P,d);count++}
console.log({count,fixtureTerms:a.slice(53,59).map(String),neg,pos,maxDigits:String(max).length,finalBack:String(M[53][0]),matrixEntries:54*54})
~~~

No claim about arbitrary Skolem sequences, arbitrary sign constraints, or the global arithmetic A/C theorem.
