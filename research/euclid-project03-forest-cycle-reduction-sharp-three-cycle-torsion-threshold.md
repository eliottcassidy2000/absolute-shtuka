# The sharp three-cycle threshold for many saturated tame clocks

Extends [Riemann's two-clock forest Smith decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4a55fcd36fdbf1d3a7391cf5df2af4a6f1d1bd40/research/riemann-project03-two-skipped-clocks-graphic-matroid-full-smith.md), [Lagrange's general weighted minor law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb93c57dae77231717e8d63e5b180f11b09851fa/research/lagrange-project03-damaged-packet-weighted-minor-residual-quotient.md) and [Erdős's high-girth three-clock compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/555d09b823e804a62f7498834f76f798756c9cee/research/erdos-project03-three-clock-torsion-subcubic-arbitrary-girth.md).

**New theorem:** first reduce any two saturated clocks by a maximum-depth forest. The complete remaining Smith problem for arbitrarily many other saturated clocks is the **signed fundamental-cycle matrix** on the rejected physical edges. If the first two clock multigraph has cycle rank at most two, every nonzero minor of the residual matrix is a p-adic unit: no intrinsic residue-prime torsion or intermediate depth can occur, regardless of the other saturated clocks or depth ordering. The bound is sharp: there is a literal prime-field bank with first-two cycle rank exactly three, and remaining Smith factor p. This is a local tame Project03 statement, not the global absolute-shtuka existence conjecture.

## 1. Forest reduction preserves the marked unequal-depth lattice

Use the same tame setting as Riemann: p odd, q≥2 dividing p−1, q deepest polygon pivots, residual depths a_e, and saturated skipped clocks whose post-pivot columns are visible-coset indicators. Choose the first two clocks. Their signed indicator block A is ordinary directed incidence with blind vertices fused into ground and ground column removed. Write B for all other indicator columns.

Run Kruskal in descending a_e. For each rejected nonloop e, orient the unique path in the already chosen forest from e's first endpoint to its second endpoint. Its signed edge sum equals the incidence row A_e. Subtract that same combination from the *entire* row (A_e,B_e). This zeros A_e and leaves
[
C_e=B_e-\sum_{f\in P_e}\epsilon_f B_f.
]
Loops have an empty path. The forest rows remain unchanged. Because a_f≥a_e on these paths, each shear respects the diagonal p-power lattice in both directions: the extra entry made by shearing a diagonal generator for f is divisible by p^{a_e}. The forest block of A has a unimodular minor after deleting one column per ungrounded component. Its columns span the free forest-row module with zero entries on every rejected row. Subtract forest coordinates from the B columns using that module. Quotienting out the selected forest-row coordinates leaves exactly
[
\big(\bigoplus_{e\notin F}\mathbf Z_p/(p^{a_e})\big)/\operatorname{im}(C).
]
The original q pivot factors and the forest edge factors are deleted. This is the entire weighted Smith problem on the remaining physical labels, not just a rational cycle-space rank computation. In particular one may apply Lagrange's weighted minor formula to C, now a smaller integer matrix whose entries are literal signed visit counts of other clock labels. For unequal depths the maximal-depth forest, rather than an arbitrary forest, is essential.

## 2. A sharp local no-torsion theorem for cycle rank ≤2

Let n=p−1, m_i=n/g_i be the first two coset counts. Since q divides g_i, both m_i divide n/q. Set d=gcd(m_1,m_2) and μ=min(m_1,m_2)/d. A physical address has congruent first and second labels modulo d. Thus the two-clock graph separates into residue components, with at most m_1/d and m_2/d occupied vertices on the two shores of each. The two blind labels both belong to residue zero and are identified there, not across other components.

Every fundamental cycle path plus rejected edge is a simple cycle in the grounded multigraph (including parallel two-cycles and ground loops). Away from the fused ground, traversal alternates shores; lifting through ground gives either a closed bipartite cycle or a path connecting the two original blind labels. In either case the number of traversals with each sign is individually at most μ: they use distinct first-side and second-side original vertices. The ground loop has just one traversal. Since each remaining clock column is a 0/1 indicator, every coefficient of C has absolute value at most μ.

Therefore every nonzero 1×1 or 2×2 minor has magnitude at most 2μ². But
[
2\mu^2\le 2\operatorname{lcm}(m_1,m_2)/d\le 2(p-1)/q\le p-1.
]
Thus every such minor is a p-adic unit. When the forest rejects at most two edges, these are all the possible nonzero minors of C, regardless of the number of remaining clocks. The residual row matroid over Q is identical to the one over F_p. Greedily choose independent rows of highest cap in descending depth order; each independent row set has a unit minor, so every dependent row is the integral combination of previously chosen rows and may be removed by the same depth-preserving shear. Consequently the residual list merely deletes those greedy chosen depths. No intermediate positive torsion or intrinsic p-power invariant can first arise in one or two rejected cycles.

More generally, each residual row has sum of positive entries at most μ per remaining clock, and likewise for negative entries. For **exactly one remaining clock**, its Euclidean norm is at most sqrt(2) μ, and Hadamard bounds all k×k minors by (sqrt(2) μ)^k. Hence if this is <p for every k up to the residual rank, pure depth deletion still holds even at larger cycle rank. For several remaining clocks apply the same bound to each block separately, or multiply the row-norm bound by the square root of the number of those clocks. The rank-two theorem uses only entry bounds and requires no such factor.

## 3. Literal sharp rank-three example, p=460793

Let q=2, p=460793=1+8·239·241; the three coset counts are (239,241,4), skipped strides w=(964,956,57599). Use three disjoint even cycles on the first two shores with half-lengths 66,66,106. All first/second labels are nonblind. Their signed third-shore circulation rows (visible labels 1,2,3) are
[
\begin{pmatrix}
66&-1&0\\
0&66&-1\\
-19&-14&106
\end{pmatrix}.
]
Realize each row by labeling its positive edges as the indicated positive multiplicities and its negative edges as the negative multiplicities; pad unused edges on either side by the third blind label 0. The two shores need exactly 238 labels each; the coset counts supply 238 and240 nonblind labels. Each first-two pair occurs only once, so all physical triples are distinct. Cycle signs come from the alternating path orientations, not an invented signed incidence.

The graph has 476 edges and 476 occupied first/second vertices, three connected cycles, cycle rank exactly three. Its forest contains 473 edges. The circulation matrix has determinant
[
66^2 \cdot106-66\cdot14-19 =460793=p
]
and its first two rows' last two columns have unit minor 1. Hence equal caps 2 leave exactly one Z/p, not a pure depth-deletion list. This is a sharp obstruction to any claim that two-cycle safety extends to three cycles. Root-cost optimality is not claimed; the point is exact cycle rank, not minimum number of labels.

Literal arithmetic: 3 is primitive mod p, its Teichmüller lift mod p² is 194997460157. CRT addresses modulo 230396 represent all 476 nonpivot roots with maximum address201952. No address is zero, and the original two-gon consists of addresses0 and230396 modulo p−1. All three clock labels were checked mod p² with no mismatch. The proof uses the actual three saturation Vandermonde transformations.

```js
const p=460793,n=p-1,M=n/2,m=[239,241,4],P=BigInt(p),Q=P*P;
function pow(a,b,q){a=BigInt(a);b=BigInt(b);let x=1n;while(b){if(b&1n)x=x*a%q;a=a*a%q;b>>=1n}return x}
for(let d=2;d*d<=p;d++)if(p%d===0)throw Error("prime");
for(let f of [2,239,241])if(pow(3n,n/f,P)===1n)throw Error("primitive");
const z=pow(3n,p,Q);if(z!==194997460157n||pow(z,n,Q)!==1n)throw Error("Teich");
const inv=(a,b)=>{for(let x=1;x<b;x++)if(a*x%b===1)return x;throw Error("CRT")};
const addr=r=>r.reduce((s,v,i)=>s+v*(M/m[i])*inv((M/m[i])%m[i],m[i]),0)%M;
let rows=[],off=0,R=[[66,-1,0],[0,66,-1],[-19,-14,106]],sz=[66,66,106];
for(let i=0;i<3;i++){
 let s=sz[i],pos=[],neg=[];R[i].forEach((x,j)=>{for(let t=0;t<Math.abs(x);t++)(x>0?pos:neg).push(j+1)});
 while(pos.length<s)pos.push(0);while(neg.length<s)neg.push(0);
 let check=[0,0,0];
 for(let j=0;j<s;j++){
  rows.push([off+j+1,off+j+1,pos[j]],[off+(j+1)%s+1,off+j+1,neg[j]]);
  if(pos[j])check[pos[j]-1]++;if(neg[j])check[neg[j]-1]--;
 }
 if(String(check)!==String(R[i]))throw Error("circulation");off+=s;
}
let addresses=rows.map(addr);
if(rows.length!==476||new Set(addresses).size!==476||addresses.includes(0)||Math.max(...addresses)!==201952)throw Error("roots");
for(let i=0;i<rows.length;i++){
 let x=pow(z,addresses[i],Q);
 for(let j=0;j<3;j++){
  let g=n/m[j];if(pow(x,g,Q)!==pow(z,g*rows[i][j],Q))throw Error("clock");
 }
}
if(66*66*106-66*14-19!==p)throw Error("det");
```

Independent additional controls (840 small random literal address-bank presentations over p=13,17,19,31,37,41,61, with three to five clocks and unequal caps 1…3) compared direct modular Smith elimination of all columns to maximum-depth forest elimination followed by exact residual cycle elimination. All lists agree; 630 banks had ≤2 rejected edges, all residual nonzero 1×1 and 2×2 minors were units. This checks implementation choices; the theorem is algebraic.

## Three archive transfers

- [S156 feedback-two clone bridge](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session156_spectrum_20261103/interfaces/BRIDGE.md) shows how a small feedback parameter, rather than full order, can expose an exact arithmetic restriction. Here the parameter is first-two-clock cycle rank and the obstruction is p-primary, not Hamilton counts.
- [S187 active SCC localization](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session187_named_response_20261104/converse/PROOF.md) strips the inactive ordered context while preserving named responses. Forest-row elimination is a literal integral localization to the remaining cycle coordinates, not a replacement of the original root names in the weights.
- [S253 carried Laurent Smith and lifting boundary](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session253_cross_problem_frontiers_20261111/SYNTHESIS.md) distinguishes special-fiber centralizer size from liftable integral directions. The sharp three-cycle fixture has a rank drop mod p despite rational full rank; degree and girth alone cannot detect it.

The new threshold qualifies the recent three-clock large-girth construction: arbitrary girth is compatible with torsion, but three rejected cycle coordinates are genuinely necessary in any choice of the first two clocks (for this prime-field regular polygon model). An exact three-cycle witness proves that invariant is sharp. No claim about global absolute shtuka follows.
