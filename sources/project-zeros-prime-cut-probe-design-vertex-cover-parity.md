# The cheapest robust phase-probe bank contains vertex cover

The [prime-power cut test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c2c32ae5ded18c5844fa8eadea881c671ab5d4f8/sources/project-zeros-commensurate-moment-tomography-prime-power-cut-code.md) tests a given pair bank efficiently. Choosing the smallest bank is a different problem. Even with squarefree widths and at most three grids in any nontrivial prime layer, the smallest zero-error bank is NP-hard to find. This is a phase-chart instance of [minimum topic-connected overlay](https://arxiv.org/abs/1107.2443). In the construction below, allowing repeated probes gives an exact robust optimum too.

## Squarefree width construction

Given a simple graph G=(V,E) with no isolated vertices, introduce one reference grid r. For each edge uv assign two fresh primes: one dividing exactly the widths at {u,v}, and one dividing exactly the widths at {r,u,v}. Each width is the product of its assigned primes. Private singleton primes can make all widths different without changing any probe requirement. All widths have polynomial bit length.

Demand k comparisons across every cut of every induced prime layer and the whole graph. For correcting t wrong reports use k=2t+1; for correcting s erasures use k=s+1. A repeat of a named comparison is counted as a separate report.

Each two-grid layer forces k copies of its base comparison uv. On the triangle {r,u,v}, once those copies are present, its only extra requirement is x_u+x_v≥k, where x_w is the multiplicity of the spoke r–w. These are also sufficient globally: a cut splitting any component of G crosses a base edge of multiplicity k; a cut putting whole components on the side away from r crosses at least k spokes, because each such component contains an edge. No other prime layer adds a requirement. Thus the exact optimum is **k|E|+τ_k(G)**, where τ_k minimizes Σ_v x_v over nonnegative integer x with x_u+x_v≥k on every edge. At k=1 this is |E| plus minimum vertex cover, proving hardness even without repeats.

## Copies pay one odd-parity tax

Write τ=τ_1 and τ_f for the ordinary fractional vertex-cover optimum. Then

    τ_(2t) = 2t τ_f,     τ_(2t+1) = 2t τ_f + τ.

For the lower bound, clamp x to [0,k] and express each x_v as the sum of its k threshold indicators. Pair thresholds j and k+1−j. On every edge, each such pair contributes at least two indicators across its two endpoints: if one endpoint is below j, the other is at least k+1−j, and otherwise both contribute at least one. Therefore each paired threshold vector costs at least τ_2. If k is odd the unpaired middle threshold is an ordinary vertex cover, costing at least τ. The matching upper bound is obtained by adding optimal two-cover vectors and one ordinary cover when needed. Finally τ_2=2τ_f by half-integrality: in a fractional extreme point, tight equations x_u+x_v=1 on fractional vertices must have an odd cycle in every component (otherwise one can perturb the two shores), fixing every fractional entry to 1/2.

So increasing the noise budget scales the fractional cost, but the same integral premium τ−τ_f survives at every odd cut demand. For example, when G is a triangle the zero-error bank uses five reports; one-error correction uses fourteen, not fifteen. This is a design result for a proposed common-law chart, not evidence that the arithmetic comparisons supply that chart.

## Integer check

```js
let c=0;
for(let n=2;n<=5;n++){
 const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 for(let m=1;m<1<<E.length;m++){
  const G=E.filter((_,i)=>m>>i&1);
  if(new Set(G.flat()).size<n)continue;
  function opt(k){
   const x=Array(n).fill(0);let best=n*k;
   function rec(i,s){
    if(s>=best)return;
    if(i===n){best=s;return;}
    for(let j=0;j<=k;j++){
     x[i]=j;
     if(G.every(([a,b])=>b!==i||x[a]+x[b]>=k))rec(i+1,s+j);
    }
   }
   rec(0,0);return best;
  }
  const a=opt(1),b=opt(2);
  for(let k=3;k<=5;k++){
   if(opt(k)!==Math.floor(k/2)*b+(k%2)*a)throw Error("threshold decomposition");
   c++;
  }
 }
}
if(c!==2442)throw Error('graph count');
```
