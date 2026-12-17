# One corrupted charge cell: fixed displacements if sticky, feedback if refreshed

Use [Euclid's punctured pair histogram](https://github.com/eliottcassidy2000/absolute-shtuka/blob/43ec56d8ed71f308a6e5f0b034ff4cfe6cf66505/sources/project11-prime23-punctured-pair-histogram-decoder.md) on the 506 moving Witt charts. Each query reads all 21 unordered pairs on its displacement, omitting the two edges incident to zero. Instead of replacing an arbitrary pair, overwrite **one nonzero physical charge cell**; its two incident pair entries may both change together. The field value at zero is excluded by the measurement.

| Target | Sticky fixed | Sticky adaptive | Refreshed fixed | Refreshed adaptive |
| --- | ---: | ---: | ---: | ---: |
| chart | 2 | 2 | 4 | 2 |
| packet budget | 2 | 2 | 3 | 2 |
| spare flag | 1 | 1 | 1 | 1 |

Sticky means one chosen overwrite persists through the whole experiment. Refreshed means a different site and value can be chosen on **each** query. A sticky state is (chart, site, new value); clean is also allowed. One displacement has 398 truly chart-ambiguous report values, of which 22 are budget-ambiguous and none are spare-ambiguous. For the sticky chart, first d=1 and then any d in {4,5,6,7,9,10} resolves all first fibers. Every distinct second displacement works for the sticky budget.

For a refreshed fault, a first report restricts only the chart. A second displacement works precisely when no two currently compatible opposite-target charts have intersecting possible report sets at that displacement. Use the first fiber list to form the 168 conflicting chart pairs at d=1. At d, replace q(x) by d⁻¹q(dx): this changes chart dilation t to t/d, keeps the origin parameter a, and transports every legal overwrite to a legal overwrite. Thus a single collision table gives all eleven second-query tests. Every ambiguous chart report has at least two good second displacements; every ambiguous budget report has seven. In contrast, the fixed bank must exclude any pair of states that can collide independently at each step in the bank. The exact minimal fixed banks number 132 of size four for the whole chart and 121 of size three for the budget. This counts displacements, not 21 individual pair observations. It is a finite observer model, not terminal Witt nonvanishing.

```js
const p=23, V=Array.from({length:p},(_,i)=>i), U=V.slice(1), M=x=>(x%p+p)%p;
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))];
const H=[2,11,20,21,22], pop=x=>x===0?5:x===8?2:H.includes(x)?0:1;
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+pop(d)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
const F=1+22*22, index=new Map(),hist=(i,k,f)=>{
 const w=rows[i].q,x=f?1+((f-1)/22|0):0,a=f?((f-1)%22+w[x]+1)%23:0;
 const L=[];for(let c=1;c<23;c++){let j=(c+k)%23;if(!j)continue;let u=c===x?a:w[c],v=j===x?a:w[j];L.push(23*Math.min(u,v)+Math.max(u,v));}
 L.sort((a,b)=>a-b);return String.fromCharCode(...L);
};
for(let i=0;i<rows.length;i++)for(let f=0;f<F;f++){
 let H=hist(i,1,f);let s=index.get(H);if(s===undefined)index.set(H,i*F+f);else if(Array.isArray(s))s.push(i*F+f);else index.set(H,[s,i*F+f]);
}
const groups=[...index.values()].filter(s=>Array.isArray(s)&&s.some(j=>(j/F|0)!==(s[0]/F|0)));
const sep=(s,k,kind)=>{
 let seen=new Map();
 for(let n of s){let i=n/F|0,h=hist(i,k,n%F),old=seen.get(h);if(old!==undefined&&kind(i)!==kind(old))return false;seen.set(h,i);}
 return true;
};
function solve(kind){
 let bad=Array(12).fill(0),none=0,amb=0,hcounts={};
 for(let s of groups){if(!s.some(n=>kind(n/F|0)!==kind(s[0]/F|0)))continue;amb++;let ok=0;for(let k=2;k<=11;k++){if(sep(s,k,kind))ok++;else bad[k]++;}hcounts[ok]=(hcounts[ok]??0)+1;if(!ok)none++;}
 return {amb,none,bad,hcounts};
}

let cl=new Set(),badD=(i,j)=>i>j?i*506+j:j*506+i;
for(const s of groups)for(let i=0;i<s.length;i++)for(let j=0;j<i;j++){let a=s[i]/F|0,b=s[j]/F|0;if(a!==b)cl.add(badD(a,b));}
function move(i,d){let r=rows[i];return (M(r.t*inv[d])-1)*23+r.a;}
function fresh(kind){let bad=Array(12).fill(0),none=0,amb=0,hcounts={};for(let s of groups){
 let a=[...new Set(s.map(n=>n/F|0))], pairs=[];
 for(let i=0;i<a.length;i++)for(let j=0;j<i;j++)if(kind(a[i])!==kind(a[j]))pairs.push([a[i],a[j]]);
 if(!pairs.length)continue;amb++;let ok=0;
 for(let k=2;k<=11;k++){if(pairs.some(([a,b])=>cl.has(badD(move(a,k),move(b,k)))))bad[k]++;else ok++;}
 hcounts[ok]=(hcounts[ok]??0)+1;if(!ok)none++;
}return {amb,none,bad,hcounts};}function fixedFresh(kind){let badMasks=[];
 for(let i=0;i<506;i++)for(let j=0;j<i;j++)if(kind(i)!==kind(j)){
 let mask=0;for(let d=1;d<=11;d++)if(cl.has(badD(move(i,d),move(j,d))))mask|=1<<(d-1);
 if(mask)badMasks.push(mask);}
 let best=12,a=[];for(let k=1;k<1<<11;k++){let S=[];for(let i=0;i<11;i++)if(k>>i&1)S.push(i+1);if(S.length>best||badMasks.some(m=>(m&k)===k))continue;if(S.length<best){best=S.length;a=[];}a.push(S);}
 return {best,count:a.length,first:a[0],maxBad:Math.max(...badMasks.map(m=>m.toString(2).replaceAll("0","").length))};
}
const kinds=[i=>i,i=>pop(rows[i].a),i=>G[rows[i].a]===7];
if(index.size!==244996||groups.length!==398||cl.size!==168)throw Error('first fibers');
const X=kinds.map(solve),Y=kinds.map(fresh),Z=kinds.map(fixedFresh);
if(X.map(x=>x.amb).join()!=='398,22,0'||X.some(x=>x.bad[4]))throw Error('sticky fixed pair');
if(Y.some(x=>x.none)||JSON.stringify(Y[0].hcounts)!=='{"2":8,"3":6,"5":24,"6":94,"7":238,"8":28}'||Y[1].hcounts[7]!==22)throw Error('refreshed adaptive');
if(Z.map(x=>x.best).join()!=='4,3,1'||Z.map(x=>x.count).join()!=='132,121,11')throw Error('refreshed fixed');
```
