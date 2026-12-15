# Odd native pair banks directly on the final circle

For odd g>h≥5 with h odd, retain the cyclic power on the **final g names**, with offsets ±1,…,±k, k=(h−1)/2. Add **any** matching in its complement that leaves just one name b unmatched, and read b once as a singleton. This attains signed read distance h with no repeated pair. The read count is (gh+1)/2 and the total native rank is ghd. One always has such a matching: the long offset (g−1)/2 is coprime to g and forms an odd Hamiltonian cycle in the complement; remove b and match the resulting even path.

This is an alternative construction, not a new frontier value. The [established distinct frontier](https://github.com/eliottcassidy2000/math/blob/51bf4363a4471880eaa473d51776ae4b41f860ee/research/project04-native-distinct-reports-complete-frontier.md) routes formerly antipodal edges through a new name; the [circulant proof](https://github.com/eliottcassidy2000/math/blob/fe9ffac2444b99e98c2ded5a7d87a1dddc32bf81/research/project04-native-distinct-circulant-pair-bank.md) covers hg even. The odd overlay here neither changes the old cycle nor requires a specially routed choice of the added pairs.

## The cyclic backbone has no nonsingleton minimum cut

For a proper support S put x_i=1 on S and 0 off, and let C_j count the transitions x_i≠x_(i+j). The cut size in the backbone is Σ_(j=1)^k C_j. For a support with at least two vertices on both sides this is at least 2k+2.

If all C_j are positive, each is even and at least two. If C_1=2, S is one circular interval. The two nontrivial shores then force C_2=4. If C_1≥4, the extra two are already present. If some C_j=0, the word has a least period p dividing g with 2≤p≤k. For every step j not divisible by p, the transition count in one period is positive and even, so C_j≥2g/p. Since g>2k≥2p, g/p≥3, and there are k−floor(k/p)≥k/2 such steps. The cut is therefore at least 3k≥2k+2.

## Signed distance

Use the [native signed-cut dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/native-newton-signed-pair-read-graphs.md). On a nonsingleton support with at least two inactive vertices, the backbone cut already gives h+1 detections. On a singleton, its incident pairs plus its singleton, if present, give exactly h. On a co-singleton, the cut gives h unless the omitted vertex is b. In that case the cut gives h−1, but three consecutive surviving vertices form a triangle and guarantee one internal same-sign pair.

For full support the singleton is always detected. If g≥2h−3, the g consecutive backbone triangles force at least ceil(g/2)≥h−1 same-sign edges, since every edge belongs to at most two. Otherwise, g and h odd imply g≤2h−5. The augmented graph has (gh−1)/2 edges, while a cut has at most (g²−1)/4 cross-sign edges. At least (g(2h−g)−1)/4≥h−1 edges then have equal endpoint signs; here g≥h+2 and 2h−g≥5. Thus even full support always detects h reports including the singleton.

The distance is exactly h because single-name changes attain it. Splitting any of the long matching pairs into endpoint singletons preserves distance and never touches the backbone. This gives the full optimal-rank address range up to filling the singleton slots, complementing the [general address tradeoff](https://github.com/eliottcassidy2000/math/blob/dbb37b60f17aee8384fcac3a90469ef8643844bf/research/project04-distinct-newton-budget-above-saturation.md). Read distance concerns whole native histograms, not coefficient faults or global descent.

## Finite independent check of the long-cycle example

```js
function bank(g,h){
 const k=(h-1)/2, d=(g-1)/2, E=[];
 for(let i=0;i<g;i++)for(let j=1;j<=k;j++)E.push([i,(i+j)%g]);
 for(let j=1;j<g;j+=2)E.push([j*d%g, (j+1)*d%g]);
 return E;
}
for(let g=7;g<=17;g+=2)for(let h=5;h<g;h+=2){
 const E=bank(g,h), U=(1<<g)-1;
 if(new Set(E.map(([x,y])=>[Math.min(x,y),Math.max(x,y)].join())).size!==E.length||E.length!==(g*h-1)/2)throw Error('duplicates');
 for(let j=0;j<g;j++)if(E.filter(e=>e.includes(j)).length+Number(j===0)!==h)throw Error('degree');
 for(let m=1;m<=U;m++){
  let v=0,t=1;
  for(const [x,y] of E){const f=((m>>x)^(m>>y))&1;v+=f;t+=1-f;}
  if(m!==U&&m!==U-1&&(v+(m&1))<h)throw Error('exit '+[g,h,m]);
  if(t<h)throw Error('full '+[g,h,m]);
 }
}
```
