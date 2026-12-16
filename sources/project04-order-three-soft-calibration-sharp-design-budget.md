# Sharp soft-link design on order-three charts

Extend the [binary soft-calibration design theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/501b81e82a69afff5837f1f932fa77d6ce29a227/sources/project04-soft-calibration-graphs-exact-cut-distance.md). Take charts of visible order three, with fixed sizes n_i∈{0,1,2,3} and distinct labels in each chart. We can choose the labels and place at most E full-precision soft calibration links. Let a be the number of one-label charts, b the number of two-label charts, and B=Σ_i max(n_i−1,0) the baseline distance. Then the optimal sheet distance is
```
B + min(E, floor((2a+b)/3), floor((E+a)/2)).
```
The same optimum is attained if instead the links are hard, although a particular hard network may have larger distance than that same soft network. In particular six two-label charts and two links can improve the baseline by only one, even though two links and the global label balance separately allow an improvement of two.

## Upper bound

By the exact three-color objective, beyond baseline a chart pays one if its bucket is not among its labels (a zero-label or full three-label chart contributes no extra cost); an edge pays one if its endpoints use different colors. Matching each nonempty chart at its own bucket bounds the surcharge by E. Taking one bucket globally bounds it by floor((2a+b)/3), since the sum of forbidden incidences over the three colors is 2a+b.

For the third bound, work in each connected component separately and write a_c,b_c for its two numbers, E_c for its edges. Constant color in this component gives surcharge at most floor((2a_c+b_c)/3). If it has any active incomplete chart, E_c≥a_c+b_c−1. Writing w=2a_c+b_c≥1, use 2 floor(w/3)≤w−1 to get twice its achievable surcharge at most E_c+a_c. Components with no active incomplete chart cost zero. Sum over components to get floor((E+a)/2). The latter two constant-color arguments remain valid with hard links. The upper bound E for hard links follows by merging connected components one edge at a time: equivalently the constant-color bound componentwise is ≤E_c because floor((2a_c+b_c)/3)≤a_c+b_c−1 when a_c+b_c≥1. No soft matchability argument is needed for that hard-link bound.

## Attaining the bound with soft links

Four disjoint gadgets suffice; numbers before the colon are the chart sizes.
- 1,2: give them complementary label sets and one edge (gain one).
- 1,1: give them different labels and one edge (gain one).
- 1,1,1: use three different labels and a two-edge path (gain two). Zero chart misses force two cut edges; one chart miss still forces at least one cut edge; two misses already pay two.
- 2,2,2: forbid different labels and use a two-edge path (gain one). A constant assignment misses at least one chart, and a nonconstant assignment cuts an edge.

Let g be the stated minimum. If g≥a, use a complementary pairs and g−a all-double triples. This consumes 3g−2a≤b double charts and 2g−a≤E edges. If g<a, use c=min(g,b) complementary pairs and buy the remaining h=g−c gains with floor(h/2) all-single triples and, for odd h, one all-single pair. This uses c+ceil(3h/2)≤a singles: when c=g it is just g≤a, and otherwise the inequality follows from 3g≤2a+b and c=b. It uses exactly g≤E edges. Unused charts add only their baseline. Since each soft gadget already attains the component bound, it also works in the hard model.

## Small exact replay

This checks every graph and every assignment of surplus labels for up to four active charts; zero-label and complete charts are already covered by the upper-bound argument. The hard and soft values are computed separately.
```js
const f=(a,b,E)=>Math.min(E,Math.floor((2*a+b)/3),Math.floor((E+a)/2));
for(let n=1;n<=4;n++)for(let a=0;a<=n;a++){
 const b=n-a,k=3**n, edges=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 const digits=z=>Array.from({length:n},(_,i)=>Math.floor(z/3**i)%3);
 const verts=Array.from({length:k},(_,i)=>digits(i)), H=1<<edges.length;
 const best=[Array(edges.length+1).fill(0),Array(edges.length+1).fill(0)];
 for(let G=0;G<H;G++){
  const es=edges.filter((_,i)=>G>>i&1);
  const cut=verts.map(x=>es.reduce((s,[i,j])=>s+Number(x[i]!==x[j]),0));
  for(const mask of verts){
   let soft=Infinity,hard=Infinity;
   for(let i=0;i<k;i++){
    const x=verts[i],cost=x.reduce((s,c,j)=>s+Number(j<a?c!==mask[j]:c===mask[j]),0);
    soft=Math.min(soft,cost+cut[i]);if(!cut[i])hard=Math.min(hard,cost);
   }
   best[0][es.length]=Math.max(best[0][es.length],soft);
   best[1][es.length]=Math.max(best[1][es.length],hard);
  }
 }
 for(const row of best)for(let E=0;E<row.length;E++)
  if(Math.max(...row.slice(0,E+1))!==f(a,b,E))throw Error(JSON.stringify({a,b,E,row}));
}
```
This is a finite phase design result, not an arithmetic calibration theorem.
