# Three named rational flags eliminate the top pole degree in both first-rung charts

Combine the [joint place census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1b44eee994fd882d16266a1e600604a5b2b0c67d/sources/project04-binary-log-ledger-joint-selected-and-pole-budget.md) with the [Walsh inversion of pole multiplicities](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d11de6a71ada700379f817a36b14d788752f7a92/sources/project04-binary-first-rungs-projection-tangent-collapse.md). The projective degree-28 support window drops to **50, 52, 54**; the affine degree-31 window drops to **57, 59, 61**. The candidate numerator degrees themselves are not excluded.

## The degree budget fixes the full flags

Write E for the total degree of the actual vector logarithmic poles. For E=56 in the projective chart, the joint census forces all selected places to be poles, including the three rational places and the unique quadratic place. The cost floor is 7E+3·8+4=420, exactly the available sum 15·28. There cannot be an additional rational or quadratic place. For E=63 in the affine chart, the joint census again forces all selected places to be poles, including the three rational places, and omits the quadratic. Here the floor 7E+3·8=465 also uses the entire sum 15·31, so the quadratic cannot occur as an unselected pole either.

For a rational pole labeled r, the seven orthogonal projections vanish at odd order. In their three-dimensional binary space, the coefficient at the first admissible jet has a kernel of dimension at least two; the next has a kernel of dimension at least one on that kernel. Hence the four units of excess half-order are the indicator of a two-dimensional subspace with zero removed, plus the indicator of one of its nonzero elements. These bounds are exact in the saturated budget. In the quadratic case the corresponding first coefficient has a binary kernel of dimension at least one, giving two units in the half-order budget (one point weighted by residue degree two).

There are exactly 21 flags in each rational pole’s orthogonal hyperplane. Let Q denote the nonzero quadratic flag vector in the projective case. For each nonzero label x, the Walsh formula gives
```
    m_x = constant + (sum over all three rational flags
            of [number of plane points pairing to 1 with x
                + indicator that the marked point pairs to 1 with x]
            + 2*[Q pairs to 1 with x])/2.
```
The constant is 0 for projective E=56 and 1 for affine E=63. Omit Q in the latter. No term can be reassigned to a different pole: the plane and its marked point must both lie in the orthogonal hyperplane of their own rational label.

## Exact tests

At projective E=56 all 15 labels must be present. Their three rational labels are distinct; up to a change of basis they are (1,2,3) or (1,2,4). The rational labels must each have multiplicity 1: exactly 15 direction witnesses are selected, and every available low-degree physical place is already used except places of degree ≥3. More formally the minimum selected degree is 53. If a named rational label repeated, the unselected pole repeating it would need degree ≥3; equality would require selected degree 53, which already used **both** degree-three places, so any unselected pole would cost ≥6. For the same reason there are no extra pole places at all: if selected degree is 53 the next unused place costs at least 6; if 54 or 55 no unselected pole of degree ≤2 is available. Thus the three rational labels have multiplicity exactly 1, and all other labels have positive multiplicity. Each normal form has 8,910 integral flag assignments, none satisfying even these tests.

At affine E=63 the selection has 16 distinct physical places and all 15 labels, so at least 13 distinct labels arise at the 13 nonrational places unless exactly one of those labels repeats within that group (then 12). The three rational labels have rank type (1,1,2), (1,2,3), or (1,2,4); a triple repetition is impossible. In fact there are no unselected poles: using the three rational places, no quadratic, and 13 higher places costs at least 63 (the two cubics, three quartics, six quintics, two sextics). This uses exactly the budget E. After subtracting the rational labels once per occurrence, each remaining multiplicity must be zero or at least three. There must be 12 or 13 positive multiplicities; for 12 some bucket must have mass at least six to account for two distinct places. The three normal forms have 486, 594, and 594 integral flag assignments respectively. None passes.

This is a incidence constraint on the actual named Walsh support, not on a multiset of unregistered local reports. The [Fano mark archive](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fano-flip-optimum-recovers-lines-and-six-spheres.md) supplies the same point-on-plane distinction.

```js
function census56(){
const R=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],p=x=>x.toString(2).replace(/0/g,"").length%2;
const orth=x=>R.filter(y=>!p(x&y)), flags=x=>{
 const h=orth(x),sets=new Set(),F=[];
 for(const a of h)for(const b of h)if(b>a){
  const A=[a,b,a^b].sort((x,y)=>x-y),k=A.join();if(sets.has(k))continue;sets.add(k);
  for(const c of A)F.push([A,c]);
 }
 return F;
};
const vals=[];
for(const third of [3,4]){
 const r=[1,2,third], F=r.map(flags), M=new Int8Array(16);
 const vectors=new Set();let integer=0,weight=0,license=0, good=[];
 const effect=F.map(A=>A.map(([W,c])=>Int8Array.from([0,...R.map(x=>W.reduce((s,b)=>s+p(x&b),0)+p(x&c))])));
 for(const f of effect[0])for(const g of effect[1])for(const h of effect[2])for(const q of R){
  let ok=true;for(const x of R){const z=f[x]+g[x]+h[x]+2*p(x&q);if(z%2){ok=false;break;}M[x]=z/2;}
  if(!ok)continue;integer++;
  if(r.some(x=>M[x]!==1)||R.some(x=>!M[x]))continue;weight++;
  const J=R.filter(x=>!r.includes(x)&&!p(x&q)&&M[x]===2);
  if(J.length!==1||R.filter(x=>M[x]===2).length!==1)continue;
  const count=Array(8).fill(0);for(const x of R)count[M[x]]++;
  if(count[1]!==3||count[2]!==1||count[3]>2||count[4]>3||count[5]>6||count[6]>9)continue;
  license++;vectors.add(Array.from(M).join());if(good.length<3)good.push([q,J[0],Array.from(M)]);
 }
 vals.push({third,integer,weight,license,vectors:vectors.size,good});
}
return vals;
}
function census63(){
const R=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],p=x=>x.toString(2).replace(/0/g,"").length%2;
const orth=x=>R.filter(y=>!p(x&y)), flags=x=>{
 const h=orth(x),sets=new Set(),F=[];
 for(const a of h)for(const b of h)if(b>a){
  const A=[a,b,a^b].sort((x,y)=>x-y),k=A.join();if(sets.has(k))continue;sets.add(k);
  for(const c of A)F.push([A,c]);
 }
 return F;
};
const vals=[];
for(const r of [[1,1,2],[1,2,3],[1,2,4]]){
 const F=r.map(flags), M=new Int8Array(16);
 const vectors=new Set();let integer=0,weight=0,license=0, good=[];
 const effect=F.map(A=>A.map(([W,c])=>Int8Array.from([0,...R.map(x=>W.reduce((s,b)=>s+p(x&b),0)+p(x&c))])));
 for(const f of effect[0])for(const g of effect[1])for(const h of effect[2])for(const q of [0]){
  let ok=true;for(const x of R){const z=f[x]+g[x]+h[x]+2*p(x&q);if(z%2){ok=false;break;}M[x]=1+z/2;}
  if(!ok)continue;integer++;
  if(R.filter(x=>M[x]<3).some(x=>!r.includes(x)))continue;weight++;
  // Sixteen physical places are distributed over 15 labels: exactly one repeated label.
  const w=R.map(x=>M[x]-r.filter(y=>x===y).length);
  if(w.some(x=>x===1||x===2||x<0))continue;
  const places=w.filter(x=>x>0).length;
  if(places!==13 && places!==12)continue;
  if(places===12 && !R.some(x=>M[x]-r.filter(y=>x===y).length>=6))continue;
  const J=[0];
  license++;vectors.add(Array.from(M).join());if(good.length<3)good.push([q,J[0],Array.from(M)]);
 }
 vals.push({r,integer,weight,license,vectors:vectors.size,good});
}
return vals;
}
const a=census56(),b=census63();
if(String(a.map(x=>x.integer))!=="8910,8910"||a.some(x=>x.weight!==0))throw Error(JSON.stringify(a));
if(String(b.map(x=>x.integer))!=="486,594,594"||b.some(x=>x.license!==0))throw Error(JSON.stringify(b));
```
