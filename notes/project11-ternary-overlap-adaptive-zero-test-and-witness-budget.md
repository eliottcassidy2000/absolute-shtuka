# Detect a bad overlap in 194 reads; name one in at most 195

[Euler's fixed-pencil ternary fixture](https://github.com/eliottcassidy2000/absolute-shtuka/blob/669d99277cb9a807860dcfa8abfe08de6075f9f0/notes/project11-fixed-pencil-ternary-all-graph-overlaps-independent.md) has 192 independently specifiable first-digit defect coordinates after the graph–pencil incidences are trusted. A graph–graph overlap is good if both of its coordinates are zero. The exact full reconstruction budget against one arbitrary wrong symbol is 198. Here are smaller budgets for deciding or reporting a failure.

**Theorem.** For an unrestricted x∈F_q^n and at most one wrong answer to a linear query, deciding x=0 has exact deterministic adaptive worst-case cost n+2 (n≥1). If coordinates are grouped into given nonempty blocks, returning zero or naming a block containing a nonzero coordinate takes between n+2 and n+3 reads. Both upper bounds use at most two coordinates per read, with repetitions allowed.

### A self-checking path

First read
```
x₁, x₂−x₁, x₃−x₂, ... , xₙ−xₙ₋₁, xₙ.
```
These n+1 symbols have a single telescoping check with all coefficients units; if it passes, no reply was wrong and we reconstruct by prefix sums. If the check fails, the one allowed error has been spent. At least one initial symbol is nonzero. If there are at least two nonzero replies then x≠0, since false nonzeros from the zero input could come from only one answer. If there is exactly one nonzero reply, repeat that query, now truthfully. If the true reply is zero then the true entire path word was zero; otherwise the input was nonzero. This proves the decision upper bound.

To name a block, if the check fails, choose any nonzero received row and repeat it. If its true value is nonzero, it gives a one- or two-coordinate witness. If its true value is zero, that was exactly the corrupted reply, so any other nonzero received row is a true witness, or there is none and the input is zero. For a true nonzero pair difference, read one constituent coordinate; if it is zero, the other is nonzero. This is one more read than decision and gives a named failed block without recovering all defects.

### Adaptive lower bound for deciding

Follow the all-zero transcript. Its query list must send every nonzero vector to a word of weight at least two, since otherwise one lie makes it indistinguishable from zero. Thus at least n+1 rows are needed. If worst-case cost were n+1, that transcript would have exactly n+1 rows, and every n rows would be independent: otherwise some nonzero x vanishes at n positions. In the basis of the first n queried functionals, the last one is a linear combination with every coefficient nonzero (otherwise omit that basis row). Now provide the same first n zero replies and any nonzero b on the last read. Zero can produce this with one lie on the last query. A vector with one nonzero component in that queried basis can also produce the transcript: choose its value so that its last true answer is b, and spend the lie on its one nonzero earlier answer. Both cases run the same adaptive path. The algorithm cannot decide at n+1. This lower bound also applies to naming a failed block.

### Scope and locality

On the marked ternary example this gives **194 exactly** to decide, and **194–195** for the problem of naming a bad overlap. A one-field-symbol reply is the unit of cost. A Hamilton path in the graph of allowed pairs gives the sharp cost, with two singleton endpoint reads. The actual marked fixture has such a path even if **every pair query must mix different meetings on one named graph**. This establishes 194–195 for that observer as well (singletons still allowed).

Use the [connected meeting graph](https://github.com/eliottcassidy2000/math/blob/21dd96648d78e2d2e9a63cea0b2dda93d99fadc0/research/ramanujan_project11_ternary_same_graph_pair_bank_288.md), which has degree three or four at every named graph. Double each meeting edge, one copy per scalar defect. At a vertex with incident distinct meetings e₁,…,e_d in cyclic order, pair copy 0 of e_j with copy 1 of e_(j+1). All local transitions mix different meetings, and these pairings split the doubled graph into closed tours. If two tours share a vertex, take one transition (a,b) from one and (c,d) from the other. At least one cross-splice into (a,c),(b,d) or (a,d),(b,c) uses different meeting labels in both pairs: otherwise either the labels of a,b agree or those of c,d agree, contrary to the inputs. Either legal splice merges the tours. Connectedness guarantees a shared vertex until there is only one tour. Reading the edge copies in its order and removing the closing adjacency gives the desired Hamilton path on the 192 scalar components. On the pinned fixture the initial rule gives two tours, so one splice suffices. This answers the different-meeting restriction for the *adaptive flag and witness* budget, not the 288-read fixed reconstruction problem.

## Marked path replay

```js
const E=[[0,31],[0,30],[0,53],[0,35],[1,37],[1,47],[1,46],[1,34],[2,28],[2,49],[2,43],[3,33],[3,28],[3,53],[3,34],[4,30],[4,33],[4,35],[4,50],[5,37],[5,35],[5,48],[6,37],[6,32],[6,53],[6,40],[7,50],[7,28],[7,45],[7,33],[8,42],[8,36],[8,44],[8,34],[9,35],[9,47],[9,40],[9,43],[10,42],[10,36],[10,39],[11,50],[11,46],[11,51],[12,51],[12,40],[12,27],[12,45],[13,49],[13,39],[13,32],[14,39],[14,51],[14,27],[15,45],[15,31],[15,44],[16,32],[16,49],[16,38],[16,29],[17,40],[17,44],[17,48],[17,31],[18,27],[18,46],[18,38],[19,41],[19,45],[19,29],[19,43],[20,47],[20,48],[20,52],[21,42],[21,36],[21,39],[22,41],[22,29],[22,51],[22,32],[23,44],[23,33],[23,52],[24,29],[24,38],[24,31],[24,30],[25,41],[25,30],[25,49],[26,38],[26,27],[26,50],[26,52]];const H=Array.from({length:54},()=>[]), T=new Int32Array(4*E.length);
for(let e=0;e<E.length;e++)for(let side=0;side<2;side++)H[E[e][side]].push(4*e+side);
function pair(a,b){T[a]=b;T[b]=a;}
for(const h of H)for(let j=0;j<h.length;j++)pair(h[j],h[(j+1)%h.length]+2);
function cycles(){const C=[],id=new Int32Array(2*E.length).fill(-1);
 for(let e=0;e<id.length;e++)if(id[e]<0){const c=[];let h=2*e;while(id[h>>1]<0){id[h>>1]=C.length;c.push(h>>1);h=T[h^1];}C.push(c);}
 return {C,id};}
let {C,id}=cycles(),initial=C.length;
while(C.length>1){let found=false;for(const h0 of H){const h=h0.flatMap(x=>[x,x+2]);
 for(const a of h){if(found)break;for(const c of h){if(id[a>>1]===id[c>>1])continue;
  const b=T[a],d=T[c];
  if((a>>2)!==(c>>2)&&(b>>2)!==(d>>2)){pair(a,c);pair(b,d);}
  else{if((a>>2)===(d>>2)||(b>>2)===(c>>2))throw Error("no legal splice");pair(a,d);pair(b,c);}
  found=true;break;}}
 if(found)break;}if(!found)throw Error("disconnected");const w=cycles();if(w.C.length!==C.length-1)throw Error("splice");({C,id}=w);}
const path=C[0];for(let j=0;j<path.length;j++){const a=path[j]>>1,b=path[(j+1)%path.length]>>1;if(a===b||!E[a].some(v=>E[b].includes(v)))throw Error("repeat/adjacency");}
console.log({initial,total:path.length,path});
```
