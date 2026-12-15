# Parameterized hardness of choosing Witt digit budgets

The [fixed-number-of-primes algorithm](https://github.com/eliottcassidy2000/math/blob/c05b268772b8a1285d0818b840e5175c246309d2/research/witt-fixed-number-primary-primes-exact-precision-profile_20261215.md) gives a polynomial algorithm for each fixed number d of coefficient primes, with exponent depending on d. This dependence is necessary in the parameterized sense unless FPT=W[1]. **Choosing an optimal profile is W[1]-hard in d**, even at one digit, with unit utilities, rank two, determinant-one matrices, a common exact first column, and every chart order having at most two prime factors. The complete pair radius table is supplied. This is not the separate question of buying a comparison bank for a fixed profile.

## Exact clock realization of a partial labeling

Start from the [rank-two shear dictionary](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7c07cacd1cd0b1f5cb01e37ee043c3d7c61ba1f4/sources/witt-clock-arbitrary-weighted-pair-radii-rank-two.md). Take k colors, distinct odd primes ℓ_i (the first k odd primes suffice), and M=∏ℓ_i. Choose a power of two b with |F_(2^b)| at least the largest color class size, and work over R=W(F_(2^(bM))). Write τ_i=σ^(bM/ℓ_i). It has exact order ℓ_i, fixes the degree-b field F, fixes every degree-ℓ_j subfield with j≠i, and generates the action on the degree-ℓ_i subfield. In that last subfield choose a_i with τ_i(a_i)≠a_i, using Teichmüller lifts when passing to R. Give distinct vertices v of color i distinct labels γ_v in F.

For each vertex v of color i, use
```
B_(i,v)=I+γ_v a_i E_12,
U_(i,v)=B_(i,v) τ_i B_(i,v)^(-1).
```
These clocks have determinant-one coefficient matrices, exact coefficient orders, and fix e_1. For each graph edge uv across colors i,j, also make the clock U_(i,u) U_(j,v). Cross-color factors commute exactly because each corresponding coefficient automorphism fixes the other shear. The edge clock has order ℓ_iℓ_j, and CRT powers recover its two named component clocks without changing their labels.

Two different vertices of the same color give different component clocks already modulo 2: the shear difference is the product of their nonzero label difference and a_i−τ_i(a_i). Thus incompatible labels on a shared color forbid even one digit of common repair, by taking an appropriate overlap power. If the labels match on every shared color, all marked clocks in the selected family are products of one compatible component per color. Those components are simultaneously conjugate to their bare Frobenius maps by the single matrix I+(Σ_i γ_(chosen i) a_i)E_12. That matrix has determinant one and keeps e_1 literally fixed. This proves exact equivalence: the pair radii are 0 on conflicts and ∞ on compatible pairs, with no reliance on formal radii that violate the closure condition.

## Reduction and input size

Take an instance of [Multicolored Clique](https://www.sciencedirect.com/science/article/pii/S0304397508007329) on k colors, all nonempty. Give all the constructed clocks cap 1 and utility one for retaining the digit. A compatible bank can retain at most one vertex chart of each color and at most one edge chart of each unordered pair of colors. More precisely, its optimum is k plus the largest number of graph edges induced by any transversal selecting one vertex from every color. Indeed every partial compatible assignment extends to a transversal, and then all its matching vertex and edge charts can be included. Thus utility k+binom(k,2) is attainable exactly when the input has a multicolored clique. The output parameter is d=k, not the number of charts or chart pairs. The construction uses one clock per vertex or cross edge, and the entire radius table is computed just by comparing the shared labels.

For the compressed-radius input this is immediately a fixed-parameter reduction. Even the mod-two clock realizations can be presented within fixed-parameter size. The degree-M field can be built in time depending only on k. Build F by repeated Artin–Schreier quadratic extensions (choose a trace-one right hand side via the nonzero trace map), obtaining b=O(log(max(2,number of vertices))). Since b is a power of two and M is odd, the two fields are linearly disjoint and their tensor product is the displayed coefficient field. Its dimension over F₂ is f(k)·O(log n), with a polynomial-size-in-dimension arithmetic presentation; repeated squaring and the shear formulas give the truncated matrices in fixed-parameter time. Exact lifts are given by the displayed conjugacy formulas. No enumeration of all field elements is needed at the input-dependent size.

In particular a runtime f(d)·N^O(1) here would solve Multicolored Clique in fixed-parameter time. The linear parameter transfer also carries any standard k-Clique lower bound of the form excluding f(k)·n^o(k) on its own hypothesis; by making k colored copies in the usual ordinary-to-multicolored reduction. In particular [Chen, Huang, Kanj and Xia, Corollary 5.5](https://www.cs.lafayette.edu/~gexia/research/jcss72_8.pdf) gives this under its no-subexponential-algorithms-for-SNP assumption. Polynomial blowup in input size and the parameter-only coefficient construction overhead preserve the exponent statement. This is a barrier to selecting depths, not to the polynomial [two-primary-use comparison purchase problem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2f90d01697738c275c774db4f4011ec7648a6de4/sources/witt-comparison-at-most-two-primary-uses-weighted-parity.md), where the depth profile is already given.

The [marked anchor fiber card](https://github.com/eliottcassidy2000/abstract-structures/blob/ec90fde270e629671e9ec9b4555c0329d0cd47e6/abstract-concepts/witt-clock-anchored-repair-fiber-count.md) counts continuations of a chosen frame. Here hardness is already present before that count, in selecting the anchors' color labels. This is a local abstract Witt-clock comparison, not a statement about an absolute-shtuka construction or another analysis of the Lean caller.

[Shannon's parallel compressed-radius reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b3c6eb91f81f70925ee4f34504b0e9491a9696f0/sources/witt-precision-profile-prime-parameter-clique-barrier.md) also obtains the clique encoding. The additional point here is that the coefficient-field presentation and actual one-digit matrices themselves have fixed-parameter size, with the residue-base enlargement placed in a degree coprime to the named clock orders.

## Independent small graph check

All 4,096 graphs with three colors and two labels per color are checked by direct compatible-subset enumeration versus the transversal formula. Exactly 2,397 attain the full six chart utility.
```js
const K=3, edge=[];
for(let i=0;i<K;i++)for(let j=i+1;j<K;j++)for(let u=0;u<2;u++)for(let v=0;v<2;v++)edge.push([i,j,u,v]);
let yes=0;
for(let g=0;g<1<<edge.length;g++){
  const charts=[];
  for(let i=0;i<K;i++)for(let u=0;u<2;u++)charts.push([1<<i,u<<i]);
  let expected=0;
  for(let z=0;z<1<<K;z++){
   let q=K;
   edge.forEach(([i,j,u,v],b)=>{if((g>>b&1)&&(z>>i&1)===u&&(z>>j&1)===v)q++;});
   expected=Math.max(expected,q);
  }
  edge.forEach(([i,j,u,v],b)=>{if(g>>b&1)charts.push([(1<<i)|(1<<j),(u<<i)|(v<<j)]);});
  let best=0;
  function rec(i,seen,val,size){
   if(size+charts.length-i<=best)return;
   if(i===charts.length){best=Math.max(best,size);return;}
   const [m,v]=charts[i];if(((val^v)&seen&m)===0)rec(i+1,seen|m,val|v,size+1);
   rec(i+1,seen,val,size);
  }
  rec(0,0,0,0);if(best!==expected)throw [g,best,expected];yes+=+(best===6);
}
if(yes!==2397)throw ["positive fixtures",yes];
```
