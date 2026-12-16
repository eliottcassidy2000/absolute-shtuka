# Residual slack controls the cardinality grid too

Extend [the unavoidable-slack verifier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a9f0e09d4e1944cea0ae2107967670c2147a62eb/sources/project04-effective-cap-verifier-unavoidable-slack-width.md). In the heterogeneous cap model keep k selected reports, effective degree D, step W and tame radical R. Let l_i and u_i be the minimum and maximum effective digits at report i, and write S=D−sum of the k smallest l_i. For S<0 no bad set exists. For S≥0 the minimum defeating cost has an exact algorithm in

    O(N log N + N (S+1) min(1+min(k,N−k), 2S+1))

integer operations. This removes dependence on k and N−k when both are large and S is small.

## Choose the right reference bank

Let θ be the kth smallest l_i. Make a reference k-set A from all l_i<θ, then fill ties by lowest cost of retaining exactly θ digits, breaking further ties deterministically. If A's lower sum is L, the excess of any k-set U with retained digits b_i≥l_i is exactly

    sum_(i∈U) b_i − L
      = sum_(i∈A minus U) (θ−l_i)
        + sum_(i∈U minus A) (l_i−θ)
        + sum_(i∈U) (b_i−l_i).

Every summand is nonnegative. Among minimum-cost bad agreeing sets, choose one having the fewest membership changes from A. Suppose an outside tie is retained at exactly θ and an inside tie was not selected. Exchange those reports, retaining θ again. The cost cannot rise by construction, the same retained-digit multiset keeps the tame test unchanged, and the exchange strictly reduces changes. So these two situations cannot coexist.

If no neutral tie was added, every added report either has l_i>θ or is an elevated tie. Each pays at least one excess digit, so at most S reports were added. Otherwise no inside tie was omitted; each omitted report then has l_i<θ and pays at least one, so at most S were omitted. Since the two counts are equal, in both cases at most S membership exchanges suffice. In particular the running selected-count deviation from A is always in [−S,S] in some optimal witness.

## Exact DP

Track (running cardinality deviation, cumulative excess, whether any retained length violates tame divisibility). Skip a reference item at charge θ−l_i and cardinality decrement one. Skip an outside item at zero charge. Keep an inside report at b with charge b−l_i and unchanged cardinality; keep an outside report at b with charge b−θ and increment. For b=u_i retention is free; otherwise the minimum raw cost is h_i−W b. All excesses are nondecreasing, so stop above S. Also intersect the band of deviations with the normal exact-k feasibility bounds. At the end require zero cardinality deviation, and either excess less than S or equality with a tame violation.

Each paid transition in a cardinality row minimizes a piecewise affine cost over one sliding interval in cumulative excess. Apply the [two-color queue](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1611e6f2847cead3ca7cf2217c54ca22af3e6681/sources/project04-effective-cap-verifier-linear-amortized-queue.md), with previous-excess residues translated by l_i or θ, to preserve the tame flag in constant amortized work per cell. Skip and the cost-free point are separate. The replay below uses a simple enumerator for the short paid intervals; it validates the deviation truncation, not the queue implementation.

At N=10,000 and k=5,000, effective degree 5,000,000,000,007, and slack seven, the exact defeating cost is 194,944. At most 15 cardinality rows and eight columns are needed, as opposed to 5,001 possible cardinality rows without the reference-bank argument. This is a local verification result, not descent across characteristics.

```js
const answer=new Function("function fast(h,c,k,D,W,R){\n const N=h.length,l=h.map((x,i)=>Math.ceil(Math.max(0,x-c[i])/W)),u=h.map(x=>Math.ceil(x/W)),q=(i,b)=>b===u[i]?0:h[i]-W*b;\n const A=Array.from({length:N},(_,i)=>i).sort((i,j)=>l[i]-l[j]||q(i,l[i])-q(j,l[j])||i-j).slice(0,k),I=new Set(A);\n const L=A.reduce((s,i)=>s+l[i],0),S=D-L;if(S<0)return Infinity;const t=l[A.at(-1)],M=Math.min(S,k,N-k);\n let dp=new Map([['0,0,0',[0,0,0,0]]]);\n for(let i=0;i<N;i++){\n  let nx=new Map, old=I.has(i)?1:0;\n  function put(j,a,f,v){if(Math.abs(j)>M||a>S)return;let key=[j,a,f].join();if(!nx.has(key)||nx.get(key)[3]>v)nx.set(key,[j,a,f,v]);}\n  for(const [j,a,f,v] of dp.values()){\n   put(j-old,a+old*(t-l[i]),f,v);\n   const t0=old?l[i]:t;\n   for(let b=l[i];b<=Math.min(u[i],t0+S-a);b++)put(j+1-old,a+b-t0,Number(f||b%R!==0),v+q(i,b));\n  }\n  dp=nx;\n }\n return Math.min(Infinity,...[...dp.values()].filter(([j,a,f])=>!j&&(a<S||f)).map(x=>x[3]));\n}\nfunction brute(h,c,k,D,W,R){\n let best=Infinity;function f(i,n,s,b,e){if(n===k){if(s<D||s===D&&b)best=Math.min(best,e);return;}if(i===h.length||s>D)return;f(i+1,n,s,b,e);for(let z=0;z<=Math.min(h[i],c[i]);z++){let q=Math.ceil((h[i]-z)/W);f(i+1,n+1,s+q,b||q%R!==0,e+z);}}f(0,0,0,false,0);return best;\n}\nlet v=91,r=n=>((v=(Math.imul(v,1664525)+1013904223)>>>0)>>>12)%n;\nfor(let a=0;a<5000;a++){let N=1+r(7),k=1+r(N),D=1+r(24),W=1+r(8),R=1+r(8),h=Array.from({length:N},()=>1+r(20)),c=Array.from({length:N},()=>r(8));if(fast(h,c,k,D,W,R)!==brute(h,c,k,D,W,R))throw Error(JSON.stringify([h,c,k,D,W,R]));}\nlet n=10000,h=Array(n).fill(8000000039),c=Array(n).fill(39);\nreturn fast(h,c,5000,5000000000007,8,3);")();
if(answer!==194944)throw Error(answer);
```
