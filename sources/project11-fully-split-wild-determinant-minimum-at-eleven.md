# The fully split wild determinant collision requires 89 nonzero roots at eleven

In the [all-base-probe wild collision sector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4b6857b627764e6896a8b5053028db99b5be4d7f/sources/project11-fully-split-wild-determinant-minimum-at-five.md), take p=11, root depth 1, determinant precision 11^12, and allow every powered base residue, for instance with shore exponent 3. The nominal degree is divisible by 11^12 and can be padded by exact zero roots. The minimum number of **nonzero integral roots**, with multiplicity, of a split packet indistinguishable from the zero packet but with different scalar is **89**. Compare the [29-root minimum at seven](https://github.com/eliottcassidy2000/absolute-shtuka/blob/da665daf3ae436dc3fa42ca4d1b038403e93c3e0/sources/project11-fully-split-wild-determinant-minimum-at-seven.md).

## Exact lower bound by cluster elimination

Write the roots as 11u_i. By the linked general argument, a nonzero residue a of u has multiplicity 11m_a, and the normalized top coefficient is a unit exactly when t=Σm_a a is nonzero mod 11. Put s_a=Σ(u_i−a)/11 mod 11 over that residue. For j=2,…,10 the second-digit condition is

    Σ_a (m_a a^j + j s_a a^(j−1)) = 0 mod 11.

A normalized-zero root cannot enter those rows. If there is no nonzero root in the normalized-zero residue, row j=1 requires t+Σs_a=0 as well. If the packet has at most 88 nonzero integer roots, Σm_a≤8. For each occupied support with at most eight elements, eliminate the columns for s_a once, then test all positive multiplicity vectors of total ≤8 against the residual rows. The first L rows (j=2,…,L+1 for L occupied residues) give a unit Vandermonde after diagonal scalings, so every passing vector has a **unique** s_a. The exact counts:

| Total of m_a | Pass rows 2–10, with t≠0 | Also pass row 1 without a zero-residue slot |
|---:|---:|---:|
| 0–7 | 0 | 0 |
| 8 | 20 | 0 |

At 8 the nonzero residues already use all 88 roots; thus none of the twenty can pay for row 1. This makes 89 necessary. Elimination here is over a single explicit finite field; it does not assume a root-lifting theorem.

## Split witness and the next digit

Use normalized nonzero residues 1,2,3,4,5,6,9 with multiplicity vector (1,1,1,1,1,1,2), first displacement sums (0,9,10,10,7,6,8), and one extra normalized-zero slot. The latter supplies the missing first-row sum. There are only eight distinct normalized residues including zero, but the next lift has nine active moment rows. An ordinary Vandermonde alone is therefore not enough. In residue 2, redistribute its first displacements by adding 6 to one and subtracting 6 from another: the sum stays fixed and the sum of squares changes. The nine-row next-digit system then becomes consistent. All subsequent lifts have at most eight active rows, so ordinary Vandermonde solves them. The replay below directly verifies the final product; in particular it does not rely on the construction explanation to certify the upper bound.

    ∏(1−11u_i z) ≡ 1 + 6·11^11 (z − z^11)  (mod 11^12).

Fermat's congruence makes every base probe miss it. The coefficient of z has valuation exactly eleven, so the scalar rises from 1 to 11. This is a fully split fixed-product example, not the terminal Witt witness.

```js
const p=11, mod=x=>(x%p+p)%p;
function pow(u,j){let n=1;for(;j-->0;)n=n*u%p;return n;}
const H=Array.from({length:9},()=>[0,0]);
for(let mask=1;mask<1024;mask++){
  const U=Array.from({length:10},(_,i)=>i+1).filter(i=>mask>>(i-1)&1), L=U.length;
  if(L>8)continue;
  const A=Array.from({length:9},(_,k)=>[...U.map(u=>(k+2)*pow(u,k+1)%p),...U.map(u=>mod(-pow(u,k+2)))]);
  for(let i=0;i<L;i++){
    const j=A.findIndex((r,k)=>k>=i&&r[i]);
    if(j<0)throw Error("Vandermonde");
    [A[i],A[j]]=[A[j],A[i]];
    const z=pow(A[i][i],p-2);A[i]=A[i].map(v=>v*z%p);
    for(let t=0;t<A.length;t++)if(t!==i&&A[t][i]){
      const w=A[t][i]; A[t]=A[t].map((v,k)=>mod(v-w*A[i][k]));
    }
  }
  const m=[];
  const dot=r=>mod(m.reduce((s,x,i)=>s+x*r[L+i],0));
  function rec(j,B){
    if(j<L){
      for(let x=1;B+x+L-j-1<=8;x++){m[j]=x;rec(j+1,B+x);}
      return;
    }
    const t=mod(m.reduce((z,x,i)=>z+x*U[i],0));
    if(!t||A.slice(L).some(dot))return;
    H[B][0]++;
    if(!mod(t+A.slice(0,L).reduce((z,r)=>z+dot(r),0)))H[B][1]++;
  }
  rec(0,0);
}
if(H.some(([x,y],i)=>x!==(i===8?20:0)||y))throw Error("lower ledger");
const u=[111792033210n,16896651993n,...Array(10).fill(1n),
 863752617n,-64n,...Array(9).fill(2n),115849869n,...Array(10).fill(3n),
 17550075n,...Array(10).fill(4n),1179106n,...Array(10).fill(5n),
 103406n,...Array(10).fill(6n),2396n,...Array(21).fill(9n)];
if(u.length!==89||u.some(x=>!x))throw Error("root count");
let c=[1n];for(const x of u){c.push(0n);for(let i=c.length-1;i>0;i--)c[i]-=11n*x*c[i-1];}
for(let i=0;i<c.length;i++){
 const w=i===0?1n:i===1?6n*11n**11n:i===11?-6n*11n**11n:0n;
 if((c[i]-w)%11n**12n)throw Error("polynomial witness");
}
```
