# All optimal nested one-erasure banks on Littlewood’s fixed right rim

[Lagrange proved nesting is possible on an independently labeled route](https://github.com/eliottcassidy2000/math/blob/c4e4ccb8f541ac135a6e301fbba91d69ca590f73/research/project11_ternary_nested_clean_erasure_error_banks_same_right_links.md). Here count all optimal nested erasure subbanks of [Littlewood’s different literal four-gadget 288-edge bank](https://github.com/eliottcassidy2000/math/blob/ec026bc4c8c50d683a0e8b1c03b01daaab26c995/research/project11-pencil-288-sums-exactly-27-right-shore-links.md), with all its 27 named right edges retained. There are **14 possible split sites and exactly 14·2³⁰ labeled 193-read subbanks**. In this bank, every retained right edge in every one-erasure subbank is a bridge. This last property is not universal: [Nemenyi’s independently constructed rim bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/446119edd5e7d473edf7cb3a07eb67dbf6fd8c29/notes/project11-ternary-pencil-exact-right-shore-link-budget.md) has a triangle attached to a long odd cycle instead.


Independent parallel censuses: [the matching count and clean uniqueness](https://github.com/eliottcassidy2000/math/blob/c9c8e90d4163081bbba662cbfcd72da45a4bfb80/research/project11-pencil-nested-erasure-all-named-links.md) and [the matching count and two-edge switch to a short bridge](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f52d1f589a1a80c0e34788618218f888f0c274b0/sources/fermat-project11-pinned-erasure-subbank-census.md).

## Why the local test is complete

For odd characteristic, a connected component of a sums-only graph has an injective observer exactly when it is nonbipartite (alternate signs along an edge in the kernel). After deleting any one read every component must be nonbipartite. Consequently each component before deletion has minimum degree at least two and at least two independent cycles: a unicyclic component loses its only cycle upon deleting an edge. With 192 vertices and 193 edges there can be only one component; it is cubic or subcubic, with two degree-three vertices and all others degree two. Suppressing its degree-two paths leaves either a theta or a barbell. In a theta, two of the three branch lengths have the same parity, so deleting an edge of the other branch leaves an even cycle and fails. A barbell works precisely when both end cycles are odd.

Every internal connected component of a left gadget must contain a port, because there is no other route to a distinct block. Thus either no gadget separates its two ports or exactly one does: if two did, the retained right rim would break into at least two components. If one separates, both of its components must contain an odd cycle, since a finite tree would have a leaf other than the one possible port, or an isolated port with global degree one. This exhausts the two cycles; all other gadgets are port-to-port spanning paths.

If no block separates, the unique port-to-port routes traversed by the rim form one of the barbell’s cycles, and there is exactly one internal gadget with an extra cycle. In that gadget the port route is disjoint from the internal odd cycle, attached to it by a bridge. Every other block supplies a spanning port path of odd length, because it has 6 or 8 vertices. The unmodified outer rim has even length 192, so the exceptional port route would have to have even length. The finite local enumeration below verifies zero such configurations for each of the four gadgets. Any allowed configuration in the split case automatically gives an odd barbell.

| gadget | instances | spanning paths | two odd port components | attached odd cycle and even port path |
|---|---:|---:|---:|---:|
| 3 meetings, same | 3 | 2 | 1 | 0 |
| 3 meetings, different | 9 | 2 | 0 | 0 |
| 4 meetings, same | 4 | 4 | 0 | 0 |
| 4 meetings, different | 11 | 2 | 1 | 0 |

Replacing one of the 14 eligible two-path blocks by its unique split yields 2³⁰ choices elsewhere. For each such erasure bank *any* of its 166 left edges may be deleted to give a clean bank keeping the rim (not only an odd-cycle edge). This classifies nested pairs, not distinct clean banks without a prescribed parent. The result depends on the literal right links and local edge sets: it is neither a Witt incidence lift nor a general count across all optimal observers.

```js
const B=[[26,3,4,8],[10,19,7,20],[1,22,16],[6,7,26,1],[8,3,6,23],[8,21,10],[10,26,13,5],[23,6,1,18],[7,17,9,15],[13,16,8,20],[15,9,12],[19,24,23],[18,13,24,0],[12,5,22],[24,0,12],[4,18,17],[2,22,11,5],[13,4,17,21],[0,11,19],[2,14,18,16],[21,20,25],[15,9,12],[2,14,24,5],[25,17,6],[3,11,2,4],[3,14,22],[0,25,23,11]], cycle=[0,5,20,1,3,8,10,21,13,2,9,6,17,23,15,7,4,25,19,16,22,11,12,14,18,26,24], rim=[8,21,20,7,7,9,15,12,22,16,13,13,17,17,18,23,3,14,2,2,24,24,24,0,0,11,3];
const boxes=[[6,1,"02 04 13 15 24 25 34 35"],[6,2,"02 04 13 14 15 25 34 35"],[8,1,"02 03 12 14 25 36 37 46 47 56 57"],[8,2,"02 03 12 14 16 35 37 46 47 56 57"]];
function reach(es,s,n) {const adj=Array.from({length:n},()=>[]);for(const [a,b] of es){adj[a].push(b);adj[b].push(a);}
 const d=Array(n).fill(-1);d[s]=0;const queue=[s];let odd=false;for(const v of queue)for(const w of adj[v]){
  if(d[w]<0){d[w]=d[v]+1;queue.push(w);}else if((d[w]-d[v])%2===0)odd=true;
 }return {queue,d,odd};}
function count(n,p,word){
 const edges=word.split(" ").map(w=>[+w[0],+w[1]]),out=[0,0,0];
 for(let m=0;m<2**edges.length;m++){
  const E=edges.filter((_,i)=>m>>i&1);
  if(E.length<n-1||E.length>n)continue;
  const degree=Array(n).fill(0);degree[0]++;degree[p]++;for(const [a,b] of E){degree[a]++;degree[b]++;}
  if(degree.some(d=>d<2||d>3))continue;
  const L=reach(E,0,n),R=reach(E,p,n);
  if(E.length===n-1){if(L.queue.length===n)out[0]++;continue;}
  if(L.queue.length<n){if(L.d[p]<0&&L.queue.length+R.queue.length===n&&L.odd&&R.odd)out[1]++;continue;}
  const C=E.filter((_,i)=>reach(E.filter((_,j)=>i!==j),0,n).queue.length===n);
  if(C.length%2===0)continue;const T=E.filter(e=>!C.includes(e)), r=reach(T,0,n);
  if(r.d[p]<0||r.d[p]%2)continue;
  const P=C.flat().some(v=>r.d[v]>=0&&r.d[v]+reach(T,p,n).d[v]===r.d[p]);
  if(!P)out[2]++;
 }return out;
}
const tally=boxes.map(args=>count(...args));
if(JSON.stringify(tally)!=="[[2,1,0],[2,0,0],[4,0,0],[2,1,0]]")throw Error(tally);
const types=cycle.map((v,i)=>(B[v].length-3)*2+ +(rim[i]!==rim[(i+26)%27]));
const labels=cycle.filter((_,i)=>tally[types[i]][1]);
const total=tally.map((_,t)=>types.filter(i=>i===t).length);
const T=types.reduce((s,t)=>s*BigInt(tally[t][0]),1n);
const erasure=types.reduce((s,t)=>s+T/BigInt(tally[t][0])*BigInt(tally[t][1]),0n);
if(total.join()!=="3,9,4,11"||erasure!==15032385536n||labels.length!==14)throw Error("count");
```

## Adaptive zero test on the same marked rim

Fermat’s question about preserving the right links on the all-zero transcript has an exact yes: **194 adaptive sums**, even with one arbitrary wrong answer. All 27 named queries are in the first 193 on every transcript. Take any of the 193-edge subbanks above. Its reply space is codimension one and its unique linear check has every coefficient nonzero, since deleting any one row leaves full rank. Read the bank. A zero syndrome means no reply was changed, so zero testing is immediate. With a nonzero syndrome the single lie has already been spent; repeat any query whose first reply was nonzero. A nonzero repeat witnesses a nonzero input. A zero repeat identifies the changed response as that query and the other replies are now known correct; hence the input is zero iff they were all zero. This uses only named sums on allowed pairs, and allows a repeated query.

The matching lower bound is valid for arbitrary adaptive linear queries on n independent digits. On the all-zero path of an n+1-read purported solution, every subset of n queries must span, or a nonzero input can follow that transcript with at most one lie. Consequently the last query is a combination of the previous n basis queries with every coefficient nonzero. Follow zero replies until the very last answer, and then say 1. Zero can produce that transcript by lying last. A nonzero input with all basis replies zero except the first, chosen so its last truthful reply is 1, can produce the same transcript by lying first. No n+1-read strategy decides zero. Set n=192.

## A limitation one fault level higher

Any nested distinct-sum distance-four bank with exactly 384 edges must add a perfect matching of the digits to this cubic parent. In each six-digit gadget the unused legal internal edges are two disjoint 2-stars: for the same-port type they are 03,05,12,14; for the different-port type they are 03,05,12,24. A local matching covers at most four of its six digits. So each of the twelve six-digit groups requires at least two new outside incidences, and the 384-bank needs **at least 12 additional right reads**, or at least 39 total. This is a lower bound on extension of this literal parent, not an attainment claim and not a lower bound if all local edges may be rerouted.

## Freshness obstructs every fixed minimal erasure prefix, even on a short bridge

[Necessity of the tail tips on the long bridge](https://github.com/eliottcassidy2000/math/blob/21446b4a7d4b07132381847a524697ed46116aba/research/project11-barbell-fresh-probe-bridge-obstruction.md) can be strengthened for the worst-case test. Take any of the two odd cycles of a barbell, including the short-bridge versions, and let e be an edge not incident to that cycle's junction with the bridge. After deleting e, both its endpoints are leaves. The surviving n binary-support sum rows form a basis over the odd-characteristic field. In this basis a fresh query must have nonzero coefficient at **every** surviving row to handle the branch with exactly one nonzero initial response at e: possible nonzero inputs on that branch include a scaled dual-basis vector for each surviving row. Equivalently this is the ratio test in [Littlewood’s pinned-prefix census](https://github.com/eliottcassidy2000/math/blob/9d468b986907e6b9cfc2dbda33da8bfde94f1d36/research/project11_pinned_193_bank_zero_test_fresh_reply_cost.md).

At a leaf, the coefficient at its unique incident surviving row equals the fresh query's coefficient at the leaf. Therefore the fresh pair must use both leaves, exactly the unordered pair e. A sums-only observer cannot make this a fresh form. This argument allows all pairs, independent of the prescribed meeting labels; it covers both long- and short-bridge parents. Thus **no fixed 193-read erasure prefix that is a barbell** can give 194 with distinct sums, including any of the new short-bridge prefixes. It does not preclude a tree that varies its initial probes based on earlier replies. With differences allowed on the same support, the leaf obstruction only forces the support, not the signs.

The conclusion in fact survives offering the sign-reversed **difference** on that same support. To see this, choose f on the other odd cycle. The graph with e and f removed is a tree. Put alternating ±1 values on it. In the cycle opened at e the two endpoints were joined by an even-length path, so their values agree and are nonzero. The sum at e is nonzero, and at most one other edge f reports nonzero. These values, with f as the lie location, are consistent with the singleton reply at e. The difference at e reads zero and cannot distinguish them from zero input. Thus making that last query a supported difference does not restore 194 for a fixed odd-barbell prefix. In contrast, at a bridge branch a difference with the same endpoints *does* work, since the surviving two component bases are disjoint and reversing the sign in one cannot cancel any expanded edge coefficient.
