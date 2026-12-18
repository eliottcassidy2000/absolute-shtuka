# Sharp rank-five integral line banks for all margins through eight

Extend the [prime-independent rank-one through rank-four gluing theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0bae344d0c784a2796f2dceb2d55ffd50db8d61e/sources/robust-integral-lattice-gluing-sharp-ranks-through-four.md) to rank five for the first eight fault margins. With e known erasures and t arbitrary wrong submodule reports the required margin is d=e+2t+1. A line bank of margin d means any loss of d−1 named lines leaves an integral generating set. The length minima are:

| d | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Binary Griesmer bound | 5 | 6 | 8 | 9 | 12 | 13 | 15 | 16 |
| Exact integral length | 5 | 6 | **9** | **10** | **13** | **14** | 15 | 16 |

The difference from rank four is real: at d=3,4,5,6, even binary codes cannot reach the Griesmer bound. The positive constructions below are integral, so use the same report lines at every prime.

## Attaining banks

* For d=1 take a basis; for d=2 append the sum of that basis. Dropping any one column leaves a unit determinant.
* For d=3 take the reduced incidence columns of K₃,₃, on six vertices with one root row deleted. It has nine edges and edge-connectivity three: an edge cut whose vertex side contains i,j vertices from the two shores has size 3(i+j)−2ij, at least three for any nonempty proper side. After deleting two edges, a spanning tree survives. Its reduced incidence columns give determinant ±1 by leaf elimination.
* For d=4 write indices modulo 5 and take the five basis columns e_i and the five cyclic columns e_(i−1)−e_i+e_(i+1). This is the ten-element regular-matroid bank (R₁₀). The exact check below certifies that every surviving seven-element set has a ±1 five-column minor.
* For d=5,6,7,8 take the affine four-cube columns (1,x), x∈{0,1}⁴, and drop respectively three, two, one, zero columns. Over **any field**, a nonconstant affine linear function is nonzero at least once in each of eight pairs along a coordinate with nonzero coefficient; a nonzero constant is nonzero everywhere. Thus initial margin eight drops by at most the number deleted. No assertion about all odd cube minors being units is required.

## Lower bounds and replay

Reduce integral lines modulo 2 to get a binary [n,5,≥d] code, and use Griesmer as in the rank-four proof. For d=3 a putative [8,5,3] exceeds the binary Hamming radius-one volume: 32(1+8)>2⁸. For d=4 a putative [9,5,4] has nine nonzero distinct parity-check columns in F₂⁴ with no three summing to zero. If S is their set, S and S+a are disjoint for any a∈S, hence |S|≤8.

It remains to exclude [13,5,6]; parity extension would take a [12,5,5] to [13,5,6] as well. A putative [13,5,6] has a weight-six word by Griesmer, and after puncturing its six positions the residual code has dimension four and distance at least three. Indeed the two lifts differ by the all-ones word on those positions, so for any nonzero residual word a lift has prefix weight at most three. A nontrivial prefix-only word outside the span of that weight-six word would then have weight below six, proving the dimension claim. The residual [7,4,≥3] code is uniquely the Hamming code up to coordinate permutations: its parity-check columns are all seven nonzero vectors of F₂³. Fix the canonical residual basis of masks 7,25,42,75 (where columns are indexed by binary check values 1,…,7). Lift the four basis words, setting the first of the six punctured coordinates to zero by adding the known all-ones prefix as needed. Each prefix then has only five bits. Report a partial lift only if every nonzero linear combination so far, with or without the all-ones prefix, has total weight at least six. The levels of viable partial lifts are exactly 1,10,90,360,0 in the check; this exhausts the putative code, with no distance-table assumption.

```js
function subsets(n,k,fn,B=[],j=0){if(!k){fn(B);return;}for(let i=j;i<=n-k;i++)subsets(n,k-1,fn,[...B,i],i+1);}
function det(M){if(!M.length)return 1;return M[0].reduce((s,v,j)=>s+(j%2?-1:1)*v*det(M.slice(1).map(r=>r.filter((_,i)=>i!==j))),0);}
const X=[];
for(let c=0;c<5;c++)X.push(Array.from({length:5},(_,i)=>+(i===c)));
for(let c=0;c<5;c++)X.push(Array.from({length:5},(_,i)=>i===c?-1:((i-c+5)%5===1||(c-i+5)%5===1)?1:0));
let checks=0;
subsets(10,3,J=>{let good=false;subsets(10,5,I=>{if(I.every(i=>!J.includes(i))&&Math.abs(det(I.map(i=>X[i])))===1)good=true;});if(!good)throw Error(J);checks++;});
if(checks!==120)throw Error(checks);
function pop(x){let n=0;while(x){n++;x&=x-1;}return n;}
function sum(B,z){let a=0;for(let i=0;i<B.length;i++)if(z>>i&1)a^=B[i];return a;}
const B=[7,25,42,75], H=Array.from({length:16},(_,z)=>pop(sum(B,z))), cnt=Array(5).fill(0);
for(const b of B){let s=0;for(let i=1;i<=7;i++)if(b>>(i-1)&1)s^=i;if(s)throw Error("basis");}
if(new Set(Array.from({length:16},(_,z)=>sum(B,z))).size!==16)throw Error("rank");
function visit(V){cnt[V.length]++;if(V.length===4)return;
 for(let x=0;x<32;x++){const U=V.concat(x);let ok=true;
  for(let z=1<<V.length;z<(1<<U.length);z++){let w=pop(sum(U,z));if(H[z]+Math.min(w,6-w)<6){ok=false;break;}}
  if(ok)visit(U);
 }}
visit([]);
if(String(cnt)!=="1,10,90,360,0")throw Error(cnt);
```

For instance, one error and one erasure requires exactly ten rank-five lines, rather than the nine predicted by the Griesmer lower bound. These results recover one integral lattice from a labeled finite bank; they do not bound the height of its basis, furnish Frobenius transport, or settle the length for rank-five margins above eight.

Parallel work: [the transitive-tournament realization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/23f8d7561b789863bc3da1035da5fb77ee3fb53d/sources/robust-rank-five-margins-three-four-tournament.md) settles margins three and four with a different proof. [The all-margin extension](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cbedfb4d58571393f64a217bf9c648406aa07dca/sources/robust-integral-lattice-gluing-exact-rank-five.md) goes beyond the range here; this note supplies independent small certificates, including the graph/regular-matroid constructions and the explicit residual lift obstruction.
