# Robust winning-depth certificates on the prime-13 rail

The [prime-13 carry clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3a517d81530987d63c781e9219c83fdc015cc1b7/sources/eisenstein-prime-thirteen-exact-balanced-height-clock.md) makes the scalar shortcut an interval of normalized width β≈0.23163144. Folding the [two antipodal outcomes](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a744f7a6982ef16c20f38b38c7ef346b85e8c26a/sources/bombieri-lang-eisenstein-half-turn-two-colour-phase-cover.md) gives one interval of width 2β. Here the observer tests successive unit 13-depths, starting at an unknown angle, and must identify a previously queried site that truly wins after at most t adversarial binary flips. In the folded problem the report is only nonneutral versus neutral; it does not name the color. As in the [7/349 fault task](https://github.com/eliottcassidy2000/math/blob/9acd2f8265c226e538f487791c4db49eef0d3f59/research/fermat-eisenstein-monotone-winning-depth-lies-erasures.md), the output need not itself have reported a win. Unlike that task there is only one forward move, so early stopping cannot beat the exact worst-case fixed horizon.

| Wrong bits | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Certify scalar shortcut | 5 | 9 | 13 | 17 | 21 | 25 | 30 | 34 |
| Certify either color | 3 | 5 | 7 | 10 | 12 | 16 | 19 | 22 |

The initial replay missed the starting test’s +β endpoint. [Lagrange’s audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/92313fd9a405bf11446546c01485cf3f60a3cd66/sources/eisenstein-prime-thirteen-fault-clock-endpoint-and-scalar-record-law.md) and [Riemann’s audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/67881c022bc6ef01b7d4e9298dbe3856cbad599d/sources/eisenstein-prime-thirteen-corrected-fault-table-and-record-law.md) identify the omission and give the scalar record law. The table and replay here are corrected; the pair/triple criterion and nine-test triple remain valid.

## Exact all-budget criterion: pairs versus triples

For any fixed list of probes of a translated circular interval of width γ<1/2, regard a true transcript as the set of winning test indices. Write D for the least Hamming diameter among sets of at most three true transcripts with empty intersection of their winning indices. A singleton empty word has diameter zero, and an absent minimum means infinity. The horizon works **iff D>2t**. For γ<1/3 it is enough to use at most *two* transcripts.

Indeed, relative to a possible phase, the indices that win are the tested shifts lying inside an arc of width γ. If a family of such arcs has no common tested shift, intersect them all with its first arc. Every one of the resulting intersections is connected or empty because two original arcs have combined length less than a full circle. On the ordered finite set of tested shifts inside the first arc, intervals have Helly number two: one empty interval or two disjoint intervals already certify failure. This gives at most three phases including the first. If γ<1/3, the resulting three arcs cannot cover the circle, so cut in their complement and apply the ordinary two-interval certificate. This argument also covers discrete common intersections without pretending the tested shifts are continuous.

Two binary words share a radius-t ball exactly when their distance is at most 2t. The same diameter criterion holds for three binary words: relative to their coordinatewise majority, the minority bits of the three words occupy disjoint sets of sizes a≥b≥c after sorting. If a>t with a+b≤2t, change exactly a−t bits of the first minority set, reducing its distance to t and increasing both other distances by a−t, at most t. If a≤t leave the majority word unchanged. Thus the report ambiguity is exactly a diameter test, not merely a lower bound from a pairwise scan.

At nine folded tests, the words with binary integer masks **169, 85, 330** have empty three-way intersection but no two of them are disjoint. They have diameter six and all explain the report **73** with at most three wrong bits. In fact the smallest diameter of a disjoint pair at this horizon is eight, so a pair-only check incorrectly certifies nine tests.

## Asymptotic cost

For consecutive probes on an irrational rotation, uniform equidistribution gives o(N) counting error uniformly for intervals, and hence for the symmetric difference of two translated winning intervals. Phases at circular distance δ have normalized Hamming distance 2 min(δ,γ)+o(1). For γ<1/3 only pairs matter; disjoint winning sets have distance 2γN+o(N), and opposite phases realize such a pair. For 1/3<γ<1/2, equally spaced phases at distance 1/3 give a triple with no common win and diameter (2/3)N+o(N). Conversely, if three phases all have separation below 1/3, they fit in a circular arc of length below 1/3: otherwise their three circular gaps would each be at most 1/2, with some gap at least 1/3. Their winning arcs then share an interval of width at least γ−1/3, containing a tested shift once the mesh is sufficiently small. Disjoint pairs cost more asymptotically. Therefore the scalar budget is asymptotic to t/β and the folded two-color budget to 3t. The latter differs from the 1/(2β) times t predicted by considering only disjoint pairs.

## Integer replay

Sort distinct exact angle endpoints, then test one positive-vector sum in each angular cell. All open cells contain actual base phases by density of the original prime-7 rail. With at least one nonzero 7/349 depth no threshold endpoint is hit, as in the carry clock. Hamming reduction is polynomial in the number of phase cells; there is no enumeration of erroneous reports.

```js
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d],co=([a,b])=>[a-b,-b];
const rot=([a,b])=>[a-b,a],one=[1n,0n],turn=[1n,1n],half=[2n,1n],p13=[4n,1n];
function red(z){for(let i=0;i<6;i++,z=rot(z))if(z[1]>=0n&&z[0]>z[1])return z;throw Error()}
const cmp=(a,b)=>a[1]*b[0]<a[0]*b[1]?-1:a[1]*b[0]>a[0]*b[1]?1:0;
function words(N,k){
 let z=one,P=[];for(let i=0;i<N;i++,z=red(mul(z,p13)))P.push(z);
 let Q=[...P.map(co),p13].map(red);
 if(k===2)Q=Q.flatMap(x=>[x,red(mul(x,half))]);
 Q.sort(cmp);Q=Q.filter((x,i)=>!i||cmp(x,Q[i-1]));
 return [...new Set(Q.map((x,i)=>{
   let y=Q[i+1]??turn,z=[x[0]+y[0],x[1]+y[1]];
   return P.reduce((s,p,j)=>{
     let w=red(mul(z,p));
     return s|((cmp(w,p13)<0||(k===2&&cmp(red(mul(w,half)),p13)<0))?1n<<BigInt(j):0n);
   },0n);
 }))];
}
const wt=u=>{let t=0;while(u){t++;u&=u-1n;}return t;};
function diameter(N,k,tri=true){
 if(!N)return 0;
 const W=words(N,k);if(W.includes(0n))return 0;
 const D=W.map(x=>W.map(y=>wt(x^y)));let b=Infinity;
 for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++){
  let f=W[i]&W[j];if(!f)b=Math.min(b,D[i][j]);
  if(k===2&&tri)for(let h=j+1;h<W.length;h++)if(!(f&W[h]))
    b=Math.min(b,Math.max(D[i][j],D[i][h],D[j][h]));
 }
 return b;
}
const expected=[[5,9,13,17,21,25,30,34],[3,5,7,10,12,16,19,22]];
expected.forEach((a,i)=>a.forEach((N,t)=>{
 if(diameter(N-1,i+1)>2*t||diameter(N,i+1)<=2*t)throw Error("threshold");
}));
const W=words(9,2), T=[169n,85n,330n];
if(diameter(9,2,false)!==8||T.some(x=>!W.includes(x)||wt(x^73n)>3)||
 (T[0]&T[1]&T[2]))throw Error("third phase");
```

The result uses the additional prime-13 direction and binary shell reports only. It neither replaces the original two-prime protocol nor changes the pinned affine witness.
