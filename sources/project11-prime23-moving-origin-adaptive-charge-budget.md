# Moving the origin changes the one-lie charge budget from four to five

Take the [415-root representative](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b847f9fb5db2b79f101df31326e857393adf3375/sources/project11-fully-split-wild-determinant-minimum-at-twenty-three.md). Complete its inventory on all 23 residues and hide both the dilation and the choice of origin, as in [the exact moving-origin law](https://github.com/eliottcassidy2000/math/blob/c67a06f2779723d6752cd580b5dffabe2154b265/research/littlewood-wild-packet-origin-budget-spectrum.md). Observe only the primitive's charge at a named nonzero field site, not the top mark, packet budget, support, or an anonymous charge count. A single report may be wrong, and no site may be read twice.

At fixed origin the 22 minimum charts need four fixed or adaptive reads for one wrong report. Allow the origin to move: the 506 distinct marked charts need **five adaptive reads or seven fixed**. This stays sharp even if the requested output is merely **whether a spare is needed**, or only the exact budget. With clean reports the moving problem needs three adaptive or four fixed reads for each of these outputs. A single seven-site bank (1,2,3,4,6,9,16) corrects one error for all three outputs. This considers only the orbit of the known minimum, not the nearest no-spare edit [in a fixed frame](https://github.com/eliottcassidy2000/absolute-shtuka/blob/08d82f99b87a2cfee12bf5716a70e3040db439c4/sources/project11-prime23-packet-edit-distance-from-minimum.md) or all 23-prime passing inventories.

Define the primitive G(0)=0 of the completed inventory. On c≠0, G(c)=Σ_d m_d c ℓ(d/c), with d nonzero. The charge word at dilation t and new origin a is q(c)=t(G(a+c/t)−G(a)). Its packet budget is 23−v(a), where v=(5,1,…) is the completed population with a doubled entry at 8 and holes 2,11,20,21,22. Its spare flag is G(a)≠7. Thus a read does not reveal the queried cell's population, and moving the origin is not a permutation of the old reports.

## Certificate

For the fixed bank, cross-target pairs must differ in at least 1 or 3 selected coordinates, according as zero or one wrong report is allowed. Enumerate pair agreement masks and keep only inclusion-maximal ones. The following replay reconstructs the data, checks every shorter fixed bank, and performs exact adaptive minimax. The two history buckets track candidates consistent with zero or one error. If only one read remains and there is a clean candidate and a candidate with a different target, the answer cannot be forced: the clean candidate can mimic any report of the other one. With no clean candidate, a final read works exactly when equal answers have equal targets. All other branches are expanded literally. The returned first read 1 for the five-read case determines a strategy by resolving the remaining states with the same recursion.

```js
const p=23, V=Array.from({length:p},(_,i)=>i), U=V.slice(1), M=x=>(x%p+p)%p;
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))];
const H=[2,11,20,21,22], pop=x=>x===0?5:x===8?2:H.includes(x)?0:1;
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+pop(d)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
function pc(x){let n=0;for(;x;x&=x-1)n++;return n;}
function fixed(bank,label,d){
 const masks=new Set();
 for(let i=0;i<bank.length;i++)for(let j=0;j<i;j++)if(label(bank[i])!==label(bank[j])){
  let m=0;for(const c of U)if(bank[i].q[c]===bank[j].q[c])m|=1<<(c-1);masks.add(m);
 }
 const max=[];for(const s of [...masks].sort((a,b)=>pc(b)-pc(a)))if(!max.some(m=>(m&s)===s))max.push(s);
 for(let k=d;k<=7;k++){
  let n=0,first;function go(i,r,m){
   if(!r){if(max.every(x=>pc(x&m)<=k-d)){n++;first??=m;}return;}
   for(let j=i;j<=22-r;j++)go(j+1,r-1,m|(1<<j));
  }
  go(0,k,0);if(n)return [k,n,U.filter(c=>first>>(c-1)&1)];
 }
}
function adaptive(bank,label,lie){
 const L=bank.map(label);
 function win(A,B,C,k){
  const I=A.concat(B);if(I.every(i=>L[i]===L[I[0]]))return true;if(!k)return false;
  if(k===1){
   if(lie&&A.length)return false;
   return C.some(c=>{const T=V.map(()=>-1);for(const i of I){let v=bank[i].q[c];if(T[v]!==-1&&T[v]!==L[i])return false;T[v]=L[i];}return true;});
  }
  for(const c of C){
   const AA=V.map(()=>[]), BB=V.map(()=>[]), D=C.filter(t=>t!==c);
   for(const i of A)AA[bank[i].q[c]].push(i);
   for(const i of B)BB[bank[i].q[c]].push(i);
   let ok=true;
   for(const v of V.slice().sort((x,y)=>AA[y].length-AA[x].length||BB[y].length-BB[x].length))
    if(!win(AA[v],lie?BB[v].concat(A.filter(i=>bank[i].q[c]!==v)):[],D,k-1)){ok=false;break;}
   if(ok)return c;
  }
  return false;
 }
 for(let k=1;k<=5;k++){const w=win(bank.map((_,i)=>i),[],U,k);if(w)return [k,w];}
}
for(const [name,bank,label] of [
 ["marked chart",rows,r=>23*r.t+r.a],
 ["spare",rows,r=>+(G[r.a]!==7)],
 ["packet budget",rows,r=>23-pop(r.a)],
 ["fixed-origin dilation",rows.filter(r=>r.a===0),r=>r.t]
])console.log(name,fixed(bank,label,1),fixed(bank,label,3),adaptive(bank,label,false),adaptive(bank,label,true));
```
