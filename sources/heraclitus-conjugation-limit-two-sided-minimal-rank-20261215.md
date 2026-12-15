# Two-sided finite reindexing: exact rank, determinant, and the source pairing

**Source crosswalk.** Reading edition [5183cc49](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/5183cc49be29eb24f9ddd0fe0ddaa7325c6393b9/Edition/P/PrimeCoordinates/C/ConjugationLimitExtensionsPart2.lean#L21-L50), 33 commits past the last audited pin, renames the private w349758 to pairing_lim_const_eq_of_eventually. In the [original zeros archive](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M48901.lean#L17-L64) and the [Zilber–Pink copy](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zilber-pink/src/P/M48901.lean#L17-L64), this is uniqueness of the scalar limit, not existence of an ultraproduct. The actual existence is w196043 in imported P.M44720. Its [scaled-pairing convergence w826453](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M44720.lean#L76-L86) requires flat inputs and unit mass. w083346 invokes w435568 for a sequence approximating the reindexing ι, filters its pointwise conjugation identities, and gets the two flat embeddings. It uses the constant-sequence embedding and w349758 separately for source and target. The downstream [cell split w625158](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M48901.lean#L77-L99) uses the dual mark to preserve a zero evaluation, then transports two zero Gram pairings. The simpler w322617 uses equal self-pairings and the cross read to conclude distance zero. These are source-checked dependencies, not a new Lean check.

## Exact finite coordinate rank, over any field

Fix a finite set S of marked coordinates and an injective partial reindexing i→f(i). An invertible finitary matrix u must satisfy both u eᵢ=e_{f(i)} and e_{f(i)}^*u=eᵢ^* for each i∈S. The latter is the contragredient coordinate transport. Together they imply u(eᵢeⱼ^*)u⁻¹=e_{f(i)}e_{f(j)}^* for every marked i,j, hence conjugation agrees exactly with reindexing for any matrix acting only on those coordinates, as in the finite premise of the approximation.

Draw the partial permutation arrows. Each component is a path, a directed cycle, or an isolated coordinate. Let D be the span of e_{f(i)}−eᵢ. On each component D is the zero-sum space, because differences along a spanning path generate it, including in positive characteristic. Write R=dim D. Every extension has rank(u−I)≥R. Close each path by sending its terminal coordinate to its initial coordinate and fix every unmarked isolated coordinate. This gives rank R.

**This completion is unique at rank R, even among nonpermutation matrices.** If rank=R then im(u−I)=D. Every unprescribed column is supported away from all prescribed output rows by the dual marks. Its sum on its own arrow component must be one, and its sum on each other component zero. The only possible output in each open component is its initial vertex; a closed component has none. This forces exactly the path closure above, including on isolated coordinates.

Consequently at odd characteristic, if R is odd, a determinant-one extension needs rank R+1; for even R or characteristic two rank R suffices. When a genuine open path exists, negate its one closing column, preserving all marks and increasing rank by exactly one. Otherwise negate one spare unmarked coordinate, always available in the countable coordinate space. This construction is integral and works uniformly on reduction. If there is no spare in a finite fully prescribed space, the odd determinant obstruction may prevent any determinant-one lift.

The dual mark is essential. In two coordinates transport only e₁→e₂. The matrix with rows (0,−1) and (1,2) has determinant one and rank(u−I)=1, but does not satisfy the transported dual row in odd characteristic. Asking for both marks forces two changed directions at determinant one.

For the successor on the first N coordinates, the exact rank grows as N, although each fixed mark is eventually exact. Thus the original use of an ultralimit cannot be replaced by a family of finite lifts of uniformly bounded ordinary perturbation rank. This says nothing against its normalized mass limit or about global shtuka descent. It also does not assert that the Lean choice function selected these rank-minimizing matrices.

## Convergence control on the same checked gate

The w349758 proof still works mathematically if eventual scalar equality is replaced by ordinary convergence of the scalar: push that convergence along hyperfilter≤atTop and invoke the same uniqueness of limits. For the vector-equality consumer, along a convergent vector orbit with constant squared norm, the cross pairing with the limiting vector converges and determines the distance exactly; this is the same polarization used at w322617. Neither substitution was built as a Lean patch. Control of finitely many coordinates at a time still does not supply uniform convergence across coordinates or an archimedean height. Cross-reference [the marked overlap height control](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a221b16a35b1ad5c7788430b798b0bbb0eb8708a/sources/heraclitus-trace-height-one-shared-multiplier-bombieri-lang-20261215.md) for a separate output height argument.

## Independent exhaustive small replay
```js

function rank(a,p){const b=a.map(r=>r.slice()),d=b.length;let k=0;for(let j=0;j<d;j++){let i=k;while(i<d&&!b[i][j])i++;if(i===d)continue;[b[k],b[i]]=[b[i],b[k]];let t=1;while(t*b[k][j]%p!==1)t++;for(let c=j;c<d;c++)b[k][c]=b[k][c]*t%p;for(let r=k+1;r<d;r++){const u=b[r][j];for(let c=j;c<d;c++)b[r][c]=(b[r][c]-u*b[k][c]+p*p)%p;}k++;}return k;}
for(const p of [2,3])for(const d of [1,2,3]){
 const D=new Map(),S=new Map();
 for(let z=0;z<p**(d*d);z++){
  let x=z;const a=Array.from({length:d},()=>Array.from({length:d},()=>{const t=x%p;x=Math.floor(x/p);return t;}));
  const det=d===1?a[0][0]:d===2?a[0][0]*a[1][1]-a[0][1]*a[1][0]:
    a[0][0]*(a[1][1]*a[2][2]-a[1][2]*a[2][1])-a[0][1]*(a[1][0]*a[2][2]-a[1][2]*a[2][0])+a[0][2]*(a[1][0]*a[2][1]-a[1][1]*a[2][0]);
  if(det%p===0)continue;
  const marks=[];for(let i=0;i<d;i++)for(let j=0;j<d;j++)
    if(a.every((row,k)=>row[i]===Number(k===j))&&a[j].every((v,k)=>v===Number(k===i)))marks.push([i,j]);
  const rk=rank(a.map((r,i)=>r.map((v,j)=>(v-Number(i===j)+p)%p)),p);
  for(let m=0;m<1<<marks.length;m++){
   const f=Array(d).fill(-1);marks.forEach(([i,j],k)=>{if(m>>k&1)f[i]=j;});const key=f.join(',');
   if(!D.has(key)||rk<D.get(key)[0])D.set(key,[rk,1]);else if(rk===D.get(key)[0])D.get(key)[1]++;
   if((det%p+p)%p===1)S.set(key,Math.min(rk,S.get(key)??Infinity));
  }
 }
 for(const [key,[r,n]] of D){
  const f=key.split(',').map(Number),v=new Set(),incoming=new Set(f.filter(j=>j>=0));let paths=0,seen=new Set();
  for(let i=0;i<d;i++)if(f[i]>=0&&!incoming.has(i)){paths++;for(let j=i;f[j]>=0;j=f[j]){seen.add(j);v.add(j);v.add(f[j]);}}
  let cycles=0;for(let i=0;i<d;i++)if(f[i]>=0&&!seen.has(i)){cycles++;for(let j=i;!seen.has(j);j=f[j]){seen.add(j);v.add(j);}}
  const r0=v.size-paths-cycles,free=f.some((x,i)=>x===-1&&!incoming.has(i));
  const want=p===2||r0%2===0?r0:paths||free?r0+1:Infinity;
  if(r!==r0||n!==1||(S.get(key)??Infinity)!==want)throw [p,d,key,r,n,r0,S.get(key),want];
 }
}

```
