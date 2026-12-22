# Three saturated skipped clocks realize arbitrary capped Smith channels

[Riemann's two-clock theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4a55fcd36fdbf1d3a7391cf5df2af4a6f1d1bd40/research/riemann-project03-two-skipped-clocks-graphic-matroid-full-smith.md) gives a graphic incidence matrix and no positive carry after integral forest elimination. At three clocks this fails without bound, even with **one regular two-root pivot, saturated strides, equal starting depths, and rational full rank**.

For every residue characteristic p, after allowing a finite residue-field extension, the three-clock residual quotient can realize any prescribed finite direct sum of cyclic p-power lengths less than the common cap s. There are also prime-field examples with arbitrarily large proper residual depth as p varies. Four explicit prime-field fixtures give residual depths 1,2,3,4 respectively; their caps can be 2,3,4,5.

## 1. A three-shore incidence presentation for any cyclic order

Use upper-case names A,B,C for the shores, with one common zero label removed from the column set. Each physical row is a triple with at most one nonzero label from each shore, encoded by 0/1 incidence after forgetting ground. Its row can be viewed as a relation in the transpose presentation (Smith factors are the same for a matrix and its transpose).

For any N≥2, begin with X on shore A. Use the binary expansion of N to produce a straight-line list of doublings and additions of X. An addition a+b=c, with a,b existing A-labels and c new on A, uses fresh labels y on B, z on C, and the three legal rows

```
a + y = 0,
b + z = 0,
c + y + z = 0.
```

Eliminating the two fresh copy labels and the new A-label uses only pivots ±1, leaving c=a+b in earlier variables. Add a final row setting the final A-label equal to zero. The entire presentation is square and has Smith factors 1 except for the last factor N. It uses 3t+1 labels and rows with t≤2⌊log₂ N⌋ additions. All physical rows are distinct: each addition has unique copy labels, and the closing row is the only one using only A. Different circuits can use disjoint nonzero labels on each shore, with the same ground, to make direct sums.

## 2. Realizing those triples by actual tame scalar phases

Let the residue-field size be P, Q=P−1. Use a regular pivot a·μ_q with a=1 and q≥2 prime to p. Choose pairwise coprime d_1,d_2,d_3 so that q d_1 d_2 d_3 divides Q. They must allow a separate label for every shore's variables and its ground (label 0). Take a generator ξ of the tame roots. Label a physical scalar root ξ^b by (b mod d_1,b mod d_2,b mod d_3). Every desired triple of labels is realized by CRT, and distinct triples give distinct roots. No circuit row is all ground, so none collides with the regular pivot roots.

Clock i uses strides Q/d_i, which are multiples of q, and reads jQ/d_i for j=1,…,d_i−1, beside the shared pivot shifts 0,…,q−1. The three families have disjoint actual shifts by pairwise coprimality. After pivot elimination at a root ξ^b the values are Y_i^j−1 with Y_i=(ξ^b)^(Q/d_i), exactly as in the two-clock proof. On the occupied nonzero labels, divide the row polynomial by Y_i−1, a unit on every one of them. The remaining monic polynomials of consecutive degrees have unit Vandermonde determinant, so each clock spans the indicator of every visible label, and it vanishes on label 0. Therefore all three clocks together present exactly the named 0/1 incidence matrix above (with redundant columns allowed). Equal cap-s cyclic coordinates are available already with one depth-one local root in each cluster and no prior intact bank. For N=p^a with a<s this leaves a *proper positive* exponent a in the capped quotient, not a direction omitted by rational rank. The same construction with independent gadgets realizes any desired finite list of such exponents.

For fixed p and a finite target list, choose q,d_i pairwise coprime and coprime to p, then extend the residue field so its multiplicative order is divisible by their product. This proves the first assertion. For unbounded depth over **prime fields**, fix target a, take q=2 and d_1=3^m,d_2=5^m,d_3=7^m. [Linnik's least-prime theorem](https://arxiv.org/abs/0906.2749) gives a prime p≡1 mod 2d_1d_2d_3 with log p=O(m). For N=p^a the circuit needs O(am) labels; for m large the three exponential shore capacities suffice. This is an unconditional existence argument and does not require a prime-distribution conjecture.

## 3. Sharp order of the named-root cost

For any such three-clock 0/1 incidence span of rational row rank r equal to its number of residual roots, every row has at most three unit entries. Every nonzero r×r integral minor has absolute value at most 3^(r/2) by the row form of Hadamard's inequality. If the uncapped cokernel has positive exponents a_1,…,a_k, their sum is at most r log(3)/(2 log(p)): the product of the Smith factors divides every maximal minor. Capping can only decrease the sum. In particular no construction with equal caps and rational full row rank can encode a proper surviving depth e in fewer than 2e log(p)/log(3) residual roots. The binary gadgets use at most 6Σ_i⌊a_i log₂(p)⌋+k roots, proving the matching order of growth for any prescribed positive length list (whenever enough distinct labels are available). The bound concerns the number of actual roots in the saturated relation system, not the size of the ambient finite field or the number of redundant shift reads.

[Neményi's companion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cd81f0914183219b31cc1a5bc9c720a072da8549/research/nemenyi-project03-three-skipped-clocks-residue-prime-torsion.md) independently reaches one residue-prime factor by a differently wired addition chain and also computes its unequal-depth truncation by dual back substitution. This note contributes arbitrary prescribed length lists, the matching root-count order, and the prime-field all-depth existence argument. [Parmenides's consecutive-address sector](https://github.com/eliottcassidy2000/abstract-structures/blob/1680819eebfe1afe763d3f3ca8f04360d5a7bf29/abstract-concepts/project03-many-saturated-clocks-cyclic-depth-fourier-smith.md) remains a unit-minor regime; our examples use scattered CRT addresses.

## 4. Reproducible fixtures and scope

Four prime fields, from p=762989 through p=135722729, give matrices of orders 88,208,316,478 with exactly one proper exponent 1,2,3,4 respectively at one larger cap. The replay checks the prime moduli, all CRT labels, distinct physical rows and exact integral unit pivots, including the final integer p^a. Teichmüller interpolation thereafter uses the general unit-minor proof, not floating point.

```js

const cases=[{"d":[53,59,61],"exp":1,"p":762989,"k":2,"ops":29,"n":381494},{"d":[101,103,107],"exp":2,"p":17809937,"k":8,"ops":69,"n":2226242},{"d":[139,149,151],"exp":3,"p":18764167,"k":3,"ops":105,"n":6254722},{"d":[251,257,263],"exp":4,"p":135722729,"k":4,"ops":159,"n":33930682}];
const prime=p=>{if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true};
const gcd=(a,b)=>b?gcd(b,a%b):a;
function circuit(N){
 let ops=[], a=1;
 for(const bit of N.toString(2).slice(1)){ops.push([a,a]);a++;if(bit==="1"){ops.push([a,1]);a++;}}
 return ops;
}
for(const {d,p,exp} of cases){
 const N=BigInt(p)**BigInt(exp), ops=circuit(N);
 if(!prime(p)||d.some((v,i)=>v%2===0||d.slice(0,i).some(w=>gcd(w,v)!==1)||(p-1)%(2*v)!==0))throw Error("clock");
 const rows=[],val=[0n,1n];
 ops.forEach(([u,v],i)=>{const b=i+1;rows.push([u,b,0],[v,0,b],[b+1,b,b]);val.push(val[u]+val[v]);});
 rows.push([ops.length+1,0,0]);
 if(val.at(-1)!==N||new Set(rows.map(z=>z.join())).size!==rows.length)throw Error("incidence");
 const M=d.reduce((a,b)=>a*b,1), inv=d.map(v=>{let a=1;while(a*(M/v)%v!==1)a++;return a});
 const exponents=rows.map(R=>R.reduce((s,a,i)=>s+a*(M/d[i])*inv[i],0)%M);
 for(let j=0;j<rows.length;j++)for(let i=0;i<3;i++)if(exponents[j]%d[i]!==rows[j][i]||rows[j][i]>=d[i])throw Error("CRT");
 const off=ops.length+1,n=3*ops.length+1;
 const cols=rows.map(([a,b,c])=>[a-1,off+b-1,off+ops.length+c-1].map((z,i)=>[a,b,c][i]>0?z:-1));
 const A=cols.map(c=>Array.from({length:n},(_,j)=>c.includes(j)?1n:0n));
 const prune=(r,j)=>{const a=A[r][j];if(a!==1n&&a!==-1n)throw Error("nonunit pivot");for(let h=r+1;h<n;h++){const k=A[h][j]/a;if(k===0n)continue;for(let c=0;c<n;c++)A[h][c]-=k*A[r][c];}};
 for(let i=0;i<ops.length;i++){prune(3*i,off+i);prune(3*i+1,off+ops.length+i);prune(3*i+2,i+1);}
 if(A.at(-1)[0]!==N||A.at(-1).slice(1).some(a=>a!==0n))throw Error("last relation");
}
console.log(cases.map(({p,exp,ops})=>[p,exp,3*ops+1]));

```

- [Prime-power shifted gluing's second price](https://github.com/eliottcassidy2000/math/blob/fd54a559dd4ee85d43db743d515bfed899dee28e/research/valuation-gluing-second-layout-prime-power.md) separates a residue-complete layout from what an exact determinant charges; here all clocks are individually saturated yet their combination has a positive channel.
- [November square-sum four-cycle activation](https://github.com/eliottcassidy2000/math/blob/fd54a559dd4ee85d43db743d515bfed899dee28e/05-knowledge/results/session330_hidden_composition_20261114/SQUARE_CYCLE_ACTIVATION.md) keeps repeated middle labels as physical identities. Here a doubled A-label must use distinct B and C copies or the intended 0/1 row condition would fail.
- [First-25 square-sum seam and Beatty degree threshold](https://github.com/eliottcassidy2000/math/blob/fd54a559dd4ee85d43db743d515bfed899dee28e/research/first-25-square-sum-seam-and-beatty-degree-threshold.md) distinguishes a theta's three named routes from its two independent binary choices. Our three shores instead encode a genuine integral addition; binary or rational rank by itself cannot price it.

This is a local capped Smith construction extending the [Project 03 grouped-root companion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0667e40f57e63c9c16922a25b6f370ab225b9df5/research/heraclitus-project03-one-damaged-packet-exact-capped-quotient.md), not a new Lean verification or a global descent result.
