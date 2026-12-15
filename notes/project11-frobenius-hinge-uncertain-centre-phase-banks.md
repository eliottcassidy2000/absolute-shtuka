# Exact fixed phase budgets when the mod-25 hinge center is not registered

On the [actual mod-25 fourth-defect chart](https://github.com/eliottcassidy2000/math/blob/1083926c141a13bbb23cdaae61accefe9722a725/research/project11_actual_frobenius_offset_three_named_reads_20261215.md), fix a set of *possible* centers. One common multiset of phase labels must work for that whole set. The within-phase scalar may be calibrated to the chart when that chart is named; the **phase multiplicities cannot be changed after that calibration**. Repetitions are permitted. This is a bank of reads indexed by physical phases, not a claim about a single fixed covector when the separation itself is hidden. Require Hamming distance at least (D=2e+s+1) between the reported offset word and every compatible common digit, for up to (e) errors under either hypothesis and (s) known erasures.

| Number of possible centers | Exact fixed phase reads |
|---:|---:|
| 1 | (2D+(D\bmod2)) |
| 2 | (\lceil7D/3\rceil) |
| 3 or 4 | (\lceil5D/2\rceil) |
| 5 | 5m for D=2m; 5m+4 for D=2m+1 |

The four actual absolute centers are `{0,2,3,4}`. So one wrong reply costs **eight** absolute-phase reads versus seven in a single named center. If phases must instead be scheduled *relative to the unknown starting phase*, all five centers occur and it costs **nine**. One erasure costs five in both universal models. These are not adaptive lower bounds.

## Exact reduction to weighted pairs

Use the common affine equation and pass to the visible plane. Every two phase lines meet. The compatible triples are `{c,c±1}` and `{c,c±2}`, with no larger compatible set. If (w_i) reads are allocated to phase (i) and (n=\sum_iw_i), then distance (D) is equivalent to:
- (w_i+w_j\le n-D) for every different pair (i,j);
- (w_{c-1}+w_{c+1}\ge D) and (w_{c-2}+w_{c+2}\ge D) for every allowed center (c).

For necessity, the compatible line intersections match every scalar at their corresponding phases, whatever choices were made within those phases. For sufficiency, take the transversal to the common normal at each phase in the same two-dimensional complement of the three-dimensional total normal space. The resulting five nonzero normals factor through the visible plane on the entire original digit space: their evaluations on the common affine hyperplane are the five quotient line tests, and every visible point is actually attainable there. Thus any input off the common hyperplane produces a report from some visible point on it, and no spurious better agreement occurs. Multiple such reads at the same phase can simply repeat the transverse scalar. This is why taking one common scalar per phase can erase rather than reveal the obstruction.

## The small graphs giving all four budgets

The lower-bound pairs of the second bullet form a graph. Each center contributes a two-edge matching, with that center the unique missed vertex. Each unordered pair belongs to exactly one center, its midpoint mod five.
- **One center.** The two pair sums imply (n\ge2D). At equality the center gets zero and each outer pair sums to (D). If (D) is odd the two larger members across those pairs violate the pair upper bound. Balancing the outer pairs, with sums (D,D+(D\bmod2)), attains the budget. This recovers Tate's named-center bound.
- **Two centers.** The union of the matchings is a path on five vertices, in order (x_0,\ldots,x_4). The outer edges give (n\ge2D+x_2); the inner edges give (x_1+x_3\ge2D-2x_2), hence (n\ge3D-2x_2). Adding twice the first bound to the second gives (3n\ge7D). With (a=\lceil D/3\rceil), the path weights `(a,D−a,a,D−a,a)` attain it (the (D=1) case also satisfies the pair upper bound).
- **Three or four centers.** The graph for three is the complement of a five-vertex path, hence contains a five-cycle; for four it is denser. Sum the cycle constraints for (n\ge\lceil5D/2\rceil). At even (D=2m) use all (m). At odd (D=2m+1) use (m) on a missing pair and (m+1) elsewhere. For these budgets these are all multiplicity optima: in the even case every cycle edge is tight, and in the odd case every vertex deletion still admits two disjoint edges, so subtracting (m) leaves each weight at most one. A negative weight would violate an edge; there must be exactly two zeros, forming a missing pair. Thus there are four odd optimizers for three centers and two for the four actual absolute centers (light pair `{0,2}` or `{3,4}`).
- **Five centers.** All ten pairs are lower-bound edges. In the odd case at most one weight can be at most (m). If it is (m-\delta), every other weight is at least (m+1+\delta), giving (n\ge5m+4). If no such light weight exists the price is bigger. The five choices for the single light weight attain the odd bound. The uniform even bank again attains the five-cycle bound.

The distinction is the same as in the [affine-center cover](https://github.com/eliottcassidy2000/math/blob/aff2a1e1e17df0d77639f41f13bd9ea73cc85c14/research/project11_rank_cover_scalar_reads_adaptive_fixed.md): allowing a scalar to follow a known chart is not the same as allowing the physical bank to follow it. The [projected-core crosswalk](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/frobenius-core-projected-packet-to-affine-lift-compatibility.md) and the [unsafe-subspace atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/23814e0d7dac0fe4c1b88c6a191bf1c7571f37fa/abstract-concepts/unsafe-subspace-sharp-noisy-certificate.md) separate the loss of a witness from the cost of detecting it. Likewise a common finite guard for several supplied prime-height charts is not the same as separately optimizing each chart. No comparison with terminal Witt elimination is asserted.

## Small replay
```js
const Z=[0,1,2,3,4],assert=x=>{if(!x)throw Error("replay failure")};
function price(k,D){const m=Math.floor(D/2);return k===1?2*D+D%2:k===2?Math.ceil(7*D/3):k<5?Math.ceil(5*D/2):5*m+4*(D%2);}
function bank(C,D,n){
 const E=C.flatMap(c=>[1,2].map(d=>[(c+d)%5,(c+5-d)%5])),out=[];
 function rec(A,r){if(A.length<4){for(let i=0;i<=r;i++)rec([...A,i],r-i);return;}
  const w=[...A,r],v=w.slice().sort((a,b)=>b-a);
  if(E.every(([i,j])=>w[i]+w[j]>=D)&&n-v[0]-v[1]>=D)out.push(w);
 }rec([],n);return out;
}
for(let m=1;m<32;m++){
 const C=Z.filter(i=>m>>i&1),k=C.length;
 for(let D=1;D<=8;D++){
  const n=price(k,D),B=bank(C,D,n);
  assert(B.length&&!bank(C,D,n-1).length);
  if(k>=3)assert(B.length===(D%2?(k===5?5:2*(5-k)):1));
 }
}
assert(bank([0,2,3,4],3,8).map(x=>x.join()).sort().join(";")==="1,2,1,2,2;2,2,2,1,1");
```
