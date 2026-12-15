# Exactly what one missing completed Frobenius phase loses

**Fixed Project 11 witness, no common integral lift claimed.** [Lagrange's saturated-phase theorem](https://github.com/eliottcassidy2000/math/blob/70933099acb1ad4cb7ac203e65cc8cb405fe84ac/research/project11_saturated_frobenius_phases_exact_descent_and_read_budget.md) says removing one whole phase kills all prime-field descents when the completed phase spaces are independent. For overlapping phases, the answer depends on one extra rank, is independent of *which* phase is omitted, and has a sharp attainable interval. This is a different protocol from [reading only one completed phase](https://github.com/eliottcassidy2000/math/blob/b28d612ab19cb78b9321c793f75c11a11e81f410/research/project11_strided_frobenius_sharp_entire_rank_loss_interval_20261215.md) when g>2.

## The exact space

Let L=F_(p^m), E=F_(p^g) with g>1 dividing m, and suppose the stride fixes exactly E. Let t be the E-rank of the coefficient span of a chosen row h and r its F_p-rank. Choose E-coordinates, so the coefficient span becomes an F_p-subspace V⊂E^t, E-spanning the whole space. Set δ=gt−r and let
`B={z∈E^t : Tr_(E/F_p)(z·v)=0 for all v∈V}`.
Let k be the E-rank of B.

**The prime-field descents from all but one completed phase are exactly**
`{ v ↦ Tr_(E/F_p)(z·v) on V : z∈span_E B }`,
an F_p-space of dimension `gk−δ`. It is the *same space* for each choice of the missing phase.

For proof, choose an E-basis of the actual coefficients in L. By the relative Moore argument, completed phase j affords all maps on V of the form `v ↦ a_j·v^(p^j)` with a_j∈L^t. On the ambient E^t the g such blocks give unique coordinates for maps in Hom_(F_p)(E^t,L): on an F_p-basis of E this is ordinary Moore invertibility in each coordinate. Every prime-field functional on V extends as a trace functional with a label z∈E^t, unique mod B, and its full phase j amplitude is z^(p^j). The ambiguity among L-valued extensions consists of the L-span of the trace functionals labelled by B; this follows by dimensions, or scalar extension of the annihilator. Its projection onto phase j is `span_L(B^(p^j))`. Thus omitting phase j means one can cancel exactly that phase amplitude using an ambient extension that vanishes on V. An E-vector in the resulting L-span already lies in the corresponding E-span, by ordinary elimination over E. Canceling one named amplitude is therefore possible iff z∈span_E B, independently of j. On restriction to V, labels in B are precisely the kernel. This proves the formula. Evaluation in the fixed source uses [M63074:99–120](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M63074.lean#L99-L120); all outputs here are coefficientwise fixed-prime descents retaining the same input.

## Every allowable surviving dimension occurs

The exact range of k from the ranks alone is
`ceil(δ/(g−1)) ≤ k ≤ min(δ,t)`.
The upper bound is immediate. B contains no E-line: if it contained E·z, then the trace pairing would force z·V=0, impossible for nonzero z since V E-spans E^t. Apply this fact inside its own k-dimensional E-span: its trace-annihilator there (in the intrinsic E-dual) must E-span that dual, hence have F_p-dimension at least k. Thus δ≤(g−1)k. Conversely choose an F_p-hyperplane T⊂E and a nonzero a∈T. Inside T^k choose any δ-dimensional F_p-subspace containing the k coordinate vectors scaled by a. Embed in E^t; it spans E^k and cannot contain an E-line because each coordinate is restricted to T. Its trace-annihilator produces the required V. To make an actual model coefficient packet over L, send E^t to an E-independent t-tuple in L and assign an F_p-basis of V to distinct coefficient addresses.

At saturation δ=0, nothing survives, as expected. For g=3, t=2, r=4, δ=2, the identical input ranks can leave **one or four** directions, but never two or three, after dropping any one completed phase. Complete recovery is possible iff span_E B=E^t. This classifies a prototype for named phase erasures, not the rank or arithmetic height of whatever h the released Lean construction selects.

## Exact finite replay

For E=F₈ and L=F₆₄, enumerate all 651 two-dimensional binary ambiguity spaces B⊂E², test each of the three omissions, and check all 16 binary output vectors directly against the kept L-row space. This gives 63 packets with surviving dimension one, 588 with dimension four, and 31,248 direct membership checks.

```js
function mul(a,b){let x=0;while(b){if(b&1)x^=a;b>>=1;a<<=1;if(a&64)a^=67;}return x;}
function pow(a,n){let x=1;while(n){if(n&1)x=mul(x,a);a=mul(a,a);n>>=1;}return x;}
const alpha=pow(2,9),E=Array.from({length:8},(_,x)=>((x&1)?1:0)^((x&2)?alpha:0)^((x&4)?mul(alpha,alpha):0));
if(new Set(E).size!==8||E.some(x=>pow(x,8)!==x)||E.includes(2))throw Error("field");
const tr=x=>x^pow(x,2)^pow(x,4), dot=(x,y)=>mul(E[x&7],E[y&7])^mul(E[x>>3],E[y>>3]);
function add(S,x){if(S.has(x))return false;for(const v of [...S])S.add(v^x);return true;}
function rank(rows){
 let list=rows.map(r=>r.slice()),j=0;
 for(let i=0;i<list[0].length;i++){
  const k=list.findIndex((r,l)=>l>=j&&r[i]);if(k<0)continue;
  [list[k],list[j]]=[list[j],list[k]];
  const u=pow(list[j][i],62);list[j]=list[j].map(x=>mul(x,u));
  for(let l=j+1;l<list.length;l++)if(list[l][i]){const b=list[l][i];list[l]=list[l].map((x,s)=>x^mul(b,list[j][s]));}
  j++;
 }return j;
}
const seen=new Set(),hist={},checks=[0,0];
for(let a=1;a<64;a++)for(let b=a+1;b<64;b++){
 const k=[a,b,a^b].sort((x,y)=>x-y).join(",");if(seen.has(k))continue;seen.add(k);
 const B=[[E[a&7],E[a>>3]],[E[b&7],E[b>>3]]],w=rank(B);
 const V=[],S=new Set([0]);for(let x=1;x<64;x++)if(!tr(dot(x,a))&&!tr(dot(x,b))&&add(S,x))V.push(x);
 const h=V.map(x=>E[x&7]^mul(2,E[x>>3]));
 if(h.length!==4)throw Error("dimension");
 for(let miss=0;miss<3;miss++){
  const bank=Array.from({length:6},(_,i)=>i).filter(i=>i%3!==miss).map(i=>h.map(z=>pow(z,1<<i))),rk=rank(bank);
  let accepted=0;
  for(let y=0;y<(1<<h.length);y++){const row=h.map((_,i)=>(y>>i)&1);if(rank([...bank,row])===rk)accepted++;checks[1]++;}
  if(accepted!==(1<<(3*w-2)))throw Error("formula");checks[0]++;
 }
 hist[3*w-2]=(hist[3*w-2]||0)+1;
}
console.log(JSON.stringify({hist,checks}));

```
