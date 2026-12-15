# A rectangular adversary gives an exact adaptive canonical-digit cost

In the [canonical mixed-radix side-label model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ea72815c0d2244cb2ffa4ed9da7863a2601b1ff/notes/canonical-mixed-radix-label-exact-translation-bank.md), one read keeps the low and high labels, plus the middle vector modulo a marked lattice I. Assume the high radix v≥2 and write M for the middle radix. The question is to recover the original chart state by adaptive additive translations. This is a candidate observer using canonical labels; it is not an assertion that the released comparison actually makes additional translated calls.

## From labels to rectangular decisions

After the first read, the unknown lies in a product box of M positions per coordinate, in a known coset of I. In that box each later translation places at most one cut in each coordinate. The labels distinguish the two sides of a genuine cut because v≥2. Conditional on the sides, the middle residue is constant on the surviving coset: two candidates differ by I and their digit arithmetic uses the same carries. Thus subsequent queries are exactly parallel coordinate cuts on the set of lattice-coset points. Arbitrary cut positions are realized by coordinate translations (take offsets divisible by the low radix).

Let w₂ be the smallest positive integer w such that every w×⋯×w integer box contains at least two points of **every** coset of I. This exists since I has full rank and w₂≥2. Fix the first reported coset. After each further query, keep the longer interval in each coordinate. After k steps the surviving geometric box has every width at least ceil(M/2^k). If M>(w₂−1)2^k, this branch contains at least two actual candidates in the fixed coset. All earlier replies along it are then consistent, and those candidates cannot be distinguished. The argument does not assume that cuts or longer sides are chosen independently of the observed residue; it works inside the already fixed coset.

Consequently the total worst-case number of reads is at least
```
1 + max(0, ceil(log₂(M/(w₂−1)))) .
```
When w₂=λ+1, where λ is the shortest nonzero sup-norm lattice vector, this matches simultaneous coordinate bisection exactly: intervals of width ≤λ cannot contain two points of one coset.

## Exact families and a separation from the collinear test

For the standard basis of ℤ[i] and I=(1+i), the two fibers are checkerboards. Every 2×2 integer box contains two points of each color, and λ=1. Thus the exact optimum is **1+ceil(log₂ M)** total reads. The longest collinear witness using (1,1) gives only 1+ceil(log₃ M), although the full rectangular fiber really needs the binary-logarithmic cost. For M=9, even the bare four-outcome information bound after the first read is only three further queries for the larger color class of 41 points; the exact answer is four further queries.

More generally if ℤ^d/I is an elementary binary group of rank r<d, each 2-cube maps onto that quotient with exactly 2^(d−r) points per label. Every coset has at least two points there and λ=1, giving the same optimum. Another family is the additive kernel of the coordinate-sum map mod p with p≥2 and d≥p: in a 2-cube the counts at weights 0,p cover the zero residue, and for each weight 1,…,p−1 the binomial coefficient is at least two. Translating the box shifts all labels without changing the property. Thus the obstruction is a full box that can survive all replies, not simply one short direction or the total number of candidates.

## Replay

Exact minimax on the two checkerboard fibers, for M=1,…,12:

```js
function opt(M){
 const memo=new Map;
 function f(a,b,w,h,c){
  if(w*h<=1)return 0;
  let ct=0;for(let i=0;i<w;i++)for(let j=0;j<h;j++)if(((a+i+b+j)&1)===c)ct++;
  if(ct<=1)return 0;
  const key=[a,b,w,h,c].join();if(memo.has(key))return memo.get(key);
  let best=Infinity;
  for(let i=0;i<=w;i++)for(let j=0;j<=h;j++){
   if((i===0||i===w)&&(j===0||j===h))continue;
   let d=0;for(const [u,x]of [[0,i],[i,w-i]])for(const [v,y]of [[0,j],[j,h-j]])if(x&&y)d=Math.max(d,f((a+u)&1,(b+v)&1,x,y,c));
   best=Math.min(best,1+d);
  }memo.set(key,best);return best;
 }
 return [f(0,0,M,M,0),f(0,0,M,M,1)];
}
for(let M=1;M<=12;M++){const e=Math.ceil(Math.log2(M));if(opt(M).some(d=>d!==e))throw Error([M,opt(M),e]);}
```
