# The named power bank of S_n has full attained-order rank for every n

Let M be uniform averaging on S_n and T_k f(g)=f(g^k). On named cycle-type observables, the span of all rows M T_k has dimension **exactly the number of element orders attained in S_n**, for every n. This resolves the all-n question in the [named S11 repair and replay through S17](https://github.com/eliottcassidy2000/math/blob/7d9d0b480c76b32ba7fc96caa036ec3346f610ca/research/ramanujan-frobenius-full-power-bank-order-shadow-s11.md). It does not hold with cycle types replaced by orders; the order-only S11 contrast still vanishes.

The proof does not require a permutation attaining the full group exponent, as in the [single exponent witness criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e494da46cf814edf785e196f29de182898dbdcfd/research/erh-power-bank-full-rank-from-exponent-witness.md). Instead it uses one explicit column and one positive diagonal witness for **each attained order**.

## Rows and their supports

Write N=exp(S_n), with E_p=v_p(N), and U_p=T_(p^E_p). For an attained order e with prime support S and exponents a_p=v_p(e), take the row
```
L_e = M [ product_(p in S) (T_(p^(a_p−1)) − T_(p^a_p)) ]
         [ product_(p|N, p not in S) U_p ].
```
This is a linear combination of the allowed power rows. All outputs in its expansion lack primes outside S.

For each attained order d define the named column f_d to be the indicator of the cycle type consisting of p^(v_p(d)−1) cycles of length p for every p|d, with the rest fixed points. The test remembers the number of such cycles, not merely their least common multiple.

## The triangular matrix

The entry L_e(f_d) is zero unless supp(d)⊆supp(e), by the last factors in the row. Suppose the supports are equal. In one term of L_e the powering exponent has p-valuation j_p∈{a_p−1,a_p}. If any source cycle of length ℓ produces a p-cycle, its new length is ℓ/gcd(ℓ,k)=p under the power k, so its p-valuation before powering was j_p+1 and it produces gcd(ℓ,k) p-cycles, at least p^j_p. The column asks for exactly p^(v_p(d)−1) p-cycles, hence j_p<=v_p(d)−1 for every p in the common support. This forces e|d.

On the diagonal d=e, every term taking the higher power at any p is impossible. The unique all-lower term has positive sign. To see its diagonal entry is positive, choose the source permutation made from one p^a_p-cycle per prime p|e, with the rest fixed. It exists: in any permutation of order e, assign each maximal p^a_p to a source cycle divisible by it. Within any cycle the sum of the assigned, pairwise coprime prime powers is at most their product, hence at most the cycle length. So the total required moved points are at most n. The all-lower term sends this source to the prescribed prime-cycle type. Powers at other primes do not disturb this because they are units on each of these pure prime-power cycles. For e=1 the all-lower empty-support row is positive at the identity.

Order rows and columns by increasing support size; within each fixed support place larger divisors before smaller ones. Distinct supports of the same size have no off-diagonal entries. Smaller supports and larger multiples lie earlier in the order, so the resulting square matrix is triangular with positive diagonal. This proves independence of these rows and these explicit prime-cycle columns at all n.

For completeness, the known upper bound comes from omitting the outside-support factors and forming the ordinary difference rows on every divisor e|N. Power means in S_n depend only on gcd(k,N). Expanding the differences gives a triangular unit-diagonal basis change on the divisor-indexed bank. If e is not an attained order, no source order is divisible by e. At each source some p-difference then compares powers acting identically on cycle type after the p-part has been exhausted, so that entire difference row vanishes. Thus at most the attained-order count can survive.

The same certificate works for a permutation subgroup on ambient cycle-type observables if it contains the pure prime-power-cycle witness for every attained order. It is a sufficient condition on a permutation representation, not a theorem for arbitrary groups, and concerns power-incidence density tests, not locations of any zeta or Hecke zeros.

The reusable distinctions are the atlas [named root perspective](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md), the [joint precision of residue-tree profiles](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md), and [named seam constraints versus a scalar price](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/tight-junction-skeleton-and-seam-prices.md). Here forgetting the prime-cycle multiplicities collapses all the columns in a fixed prime support to the same element order.

## Exact check of the actual certificate

This replay computes the triangular entries via integer class sizes, checks their zero pattern and strict diagonal, and does not require a numerical rank estimate. The examples n=11,17,20,24 have 20,47,70,111 columns respectively.

```js

function verifyPower(n){
 const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
 function* part(n,m=1,v=[]){if(!n){yield v;return}for(let j=m;j<=n;j++)yield*part(n-j,j,[...v,j]);}
 function fac(d){const f=[];for(let p=2;p*p<=d;p++)if(d%p===0){let a=0;while(d%p===0){d/=p;a++}f.push([p,a])}if(d>1)f.push([d,1]);return f;}
 const fact=[1n];for(let i=1;i<=n;i++)fact.push(fact.at(-1)*BigInt(i));
 const types=[...part(n)].map(P=>{let d=P.reduce(lcm,1), M=new Map();for(let x of P)M.set(x,(M.get(x)??0)+1);let z=1n;for(let [j,m] of M)z*=BigInt(j)**BigInt(m)*fact[m];return [d,[...M],fact[n]/z];});
 const ord=[...new Set(types.map(x=>x[0]))].sort((a,b)=>a-b),N=ord.reduce(lcm,1), NF=fac(N), prime=new Set(NF.map(x=>x[0]));
 const deg=d=>fac(d).length;
 const target=(M,k)=>{let rows=new Map();for(let [l,m] of M){let g=gcd(l,k),q=l/g;if(q===1)continue;if(!prime.has(q))return 0;rows.set(q,(rows.get(q)??0)+m*g);}
 let d=1;for(let [p,a] of rows){d*=p;while(a%p===0){d*=p;a/=p;}if(a!==1)return 0;}
 return d;
 };
 let diagonalMin=fact[n];
 for(let e of ord){
  const F=fac(e),s=new Set(F.map(x=>x[0]));let u=1;
  for(let [p,b] of NF)if(!s.has(p))u*=p**b;
  let terms=[[u*e/F.reduce((m,[p])=>m*p,1),1n]];
  for(let [p] of F)terms=terms.concat(terms.map(([k,w])=>[k*p,-w]));
  const row=new Map();
  for(let [o,M,w] of types)for(let [k,sign] of terms){let d=target(M,k);if(d)row.set(d,(row.get(d)??0n)+w*sign);}
  if(!(row.get(e)>0n))throw Error('diagonal '+n+' '+e);
  if(row.get(e)<diagonalMin)diagonalMin=row.get(e);
  for(let d of ord)if(row.get(d)){
    if(fac(d).some(([p])=>!s.has(p)) || (deg(d)===s.size&&d%e))throw Error('triangle '+n+' '+e+' '+d);
  }
 }
 return [n,ord.length,diagonalMin.toString()];
}
for(const n of [1,5,11,17,20,24]) console.log(verifyPower(n));
```
