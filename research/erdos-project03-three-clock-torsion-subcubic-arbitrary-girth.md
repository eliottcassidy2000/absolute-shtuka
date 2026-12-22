# Three-clock torsion survives subcubic, leafless incidence of arbitrarily large girth

[Weil's infinite-prime three-clock compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c5d760bcd3c61b8a8d5765c0672dadfc5c5bd634/research/weil-project03-three-saturated-clocks-tame-torsion-compiler.md) and [Neményi's unequal-depth circuit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cd81f0914183219b31cc1a5bc9c720a072da8549/research/nemenyi-project03-three-skipped-clocks-residue-prime-torsion.md) show genuine p-primary torsion in the grounded three-partite indicator matrix. A possible explanation would be their high-degree reused seed labels or short cycles. **Neither is necessary.**

For any fixed polygon size q>=2, any integer girth bound G, and any finite list of positive exponents b_i, infinitely many tame primes support three saturated clocks whose named grounded incidence graph has all degrees **2 or 3**, no repeated pair of visible labels between rows, girth at least G, and residual cokernel ⊕ Z/p^{b_i} at equal caps D>=max b_i. This is a grounded incidence graph: blind zero labels are omitted, not counted as extra vertices. The underlying rooted system is not asserted to be cubic or a Moore cage. The long degree-two wires are essential to the construction.

We give a literal prime-field example: p=805303297, q=2, with coset counts (512,511,513), 827 nonpivot roots, visible labels (302,226,299), and 827 saturated skipped columns. The bipartite graph has **girth 20**, 1558 degree-two vertices and 96 degree-three vertices, no leaves. Unit elimination gives 826 unit pivots and one scalar −805303297; at depth two the residual group is Z/p. All CRT addresses, 2481 Teichmüller labels and unit-Vandermonde conditions were independently checked in the actual field and mod p².

## 1. Leafless cap

Start from the binary addition circuit of Weil. Every original variable has degree at least two, except that the final cap relation itself is a one-term row. Replace X=0 by the three relations
```
X+Y=0, X+Z=0, X+Y+Z=0
```
with fresh Y,Z on the other two shores. Subtracting after unit elimination leaves −X=0. This adds two variables and two rows, leaves the cokernel unchanged, and makes every row and every variable have at least two incidences. Each row remains a legal relation with one variable per occupied shore.

## 2. Replace every variable with a named occurrence chain

For each visible variable v with k occurrences, use k fresh variables v_1,...,v_k on its original shore, one in each original relation. Between successive copies v_i,v_(i+1), insert a length-2s relation path:
```
u+z=0, w+z=0,
w+z'=0, w'+z'=0, ...
```
where the intermediate w labels stay on the original shore and every z label is on either fixed other shore. Each pair of relations exactly equates its neighboring same-shore copies by two unit pivots, with the intermediate opposite-shore coordinate carrying their negative. Use fresh labels for every wire. After all eliminations we recover exactly the initial matrix, including its terminal cap and full integral Smith cokernel. This is not merely a rank-preserving operation.

Each original occurrence copy has degree one from its original relation and one or two from the equality chain. Since k>=2 it has degree 2 or 3. Intermediate wire variables have degree 2; original rows and wire rows both have weight 2 or 3. Original rows use disjoint occurrence copies, and each wire row shares at most one visible mark with any other row. Thus the grounded hypergraph is linear.

Each variable wire is a tree path in the bipartite incidence graph. Every cycle must pass through original relation vertices, at least two distinct ones (each original relation uses distinct original variables). Between consecutive original relations it travels at least one full equality wire of bipartite length 4s, as well as two edges to/from the original relation vertices. Consequently girth >=8s+4. Taking s large enough gives any prescribed girth. The same argument works for disjoint addition circuits and the direct sum of terminal caps.

## 3. Actual CRT and size control

Use Weil's pairwise coprime moduli m_i with q product(m_i)|p−1. Each nonzero triple is one literal CRT address modulo product(m_i), and no such triple meets the pivot polygon; any occurrence labels in shore i below m_i are allowed. Saturation of each clock gives the appropriate indicator columns by the same exact unit Vandermonde as in the preceding proofs.

If R0 is the number of rows in the leafless original circuit and M the number of incidences, the expanded square bank has
```
R = R0 + 2s(M−R0) <= (4s+1)R0.
```
Each unit path adds four original-incidence-graph edges per step; all newly introduced labels count as actual roots/columns through CRT. Since the binary circuit uses O((sum b_i)log p) rows, for fixed girth the root cost is still O((sum b_i)log p), matching the logarithmic order bound of Riemann and Heraclitus. Choosing m_i = 2^u,2^u−1,2^u+1 and using [the Linnik bound in Weil's proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c5d760bcd3c61b8a8d5765c0672dadfc5c5bd634/research/weil-project03-three-saturated-clocks-tame-torsion-compiler.md#4-infinitely-many-tame-examples-arbitrarily-prescribed-residual-exponents) gives log p=O(u) while the label budget grows exponentially. Thus any fixed list and girth fit along infinitely many primes. Equal depth caps D>=max b_i and deeper polygon pivots realize exactly the desired residual p-primary factors.

## 4. Literal replay

The code below constructs the entire named grounded graph; checks primality and primitiveness, verifies actual mod-p² Teich coset labels, checks every node degree and computes the girth by independent BFS from each vertex. The sparse integral elimination is performed on the indicator matrix itself, using only ±1 pivots until the remaining scalar. Since the saturated evaluation columns are integrally equivalent to these indicators via unit factors, this identifies actual local Smith torsion, not a rank simulation.

```js
let p=805303297,m=[512,511,513],s=2,P=BigInt(p),M=P*P,ord=P-1n;
function orig(p){
 let rows=[[1,0,1],[0,1,1]],n=[1,1,1],x=1,z=1,bits=p.toString(2);
 for(let i=1;i<bits.length;i++){let y=1;if(i>1){y=++n[1];rows.push([0,y,z])}
 let zp=++n[2],xp=++n[0];rows.push([x,y,zp],[xp,0,zp]);x=xp;z=zp;
 if(bits[i]==="1"){let za=++n[2],xa=++n[0];rows.push([x,1,za],[xa,0,za]);x=xa;z=za}}
 let y=++n[1],w=++n[2];rows.push([x,y,0],[x,0,w],[x,y,w]);return rows;
}
function expand(R,s){
 let n=[0,0,0],old=[new Map,new Map,new Map],out=[],newv=j=>++n[j];
 for(let row of R)out.push(row.map((v,j)=>{if(!v)return 0;let k=newv(j);if(!old[j].has(v))old[j].set(v,[]);old[j].get(v).push(k);return k}));
 let links=0;
 for(let j=0;j<3;j++)for(let a of old[j].values())for(let k=1;k<a.length;k++){
 links++;let u=a[k-1],v=a[k];
 for(let t=0;t<s;t++){let z=newv((j+1)%3),w=t===s-1?v:newv(j),R=[0,0,0],Q=[0,0,0];R[j]=u;Q[j]=w;R[(j+1)%3]=Q[(j+1)%3]=z;out.push(R,Q);u=w;}}
 return {n,rows:out,links};
}
let {n,rows,links}=expand(orig(p),s),N=rows.length,offset=[0,n[0],n[0]+n[1]];
if(N!==827||String(n)!=="302,226,299"||links!==175||n.some((v,j)=>v>=m[j]))throw Error("size");
let E=rows.map(r=>r.flatMap((v,j)=>v?[offset[j]+v-1]:[]));
let adj=Array.from({length:2*N},()=>[]);for(let i=0;i<N;i++)for(let v of E[i]){adj[i].push(N+v);adj[N+v].push(i)}
if(adj.some(a=>a.length<2||a.length>3)||adj.filter(a=>a.length===3).length!==96)throw Error("degree");
let girth=Infinity;
for(let root=0;root<2*N;root++){
 let dist=new Int32Array(2*N).fill(-1),par=new Int32Array(2*N).fill(-1),q=[root];dist[root]=0;
 for(let i=0;i<q.length;i++){let u=q[i];for(let v of adj[u])if(dist[v]<0){dist[v]=dist[u]+1;par[v]=u;q.push(v)}else if(par[u]!==v)girth=Math.min(girth,dist[u]+dist[v]+1)}
}
if(girth!==20)throw Error("girth");
let A=E.map(r=>new Map(r.map(i=>[i,1n]))),rank=0;
while(A.length>1){
 let i=-1,j=-1,min=Infinity;for(let a=0;a<A.length;a++)if(A[a].size<min)for(let [b,v]of A[a])if(v===1n||v===-1n){i=a;j=b;min=A[a].size;break;}
 if(i<0)break;let U=A.splice(i,1)[0],c=U.get(j);
 for(let V of A){let d=V.get(j);if(d!==undefined)for(let[k,v]of U){let f=(V.get(k)??0n)-d*c*v;if(f)V.set(k,f);else V.delete(k);}}
 rank++;
}
if(rank!==826||A.length!==1||A[0].size!==1||[...A[0].values()][0]!==-P)throw Error("integral pivots");
for(let d=2;d*d<=p;d++)if(p%d===0)throw Error("prime");
function pow(a,b,m){let x=1n;while(b){if(b&1n)x=x*a%m;a=a*a%m;b>>=1n}return x}
for(let f of [2n,3n,7n,19n,73n])if(pow(5n,ord/f,P)===1n)throw Error("primitive");
let Z=pow(5n,P,M);if(Z!==475191313554442764n||pow(Z,ord,M)!==1n)throw Error("teich");
let box=m.reduce((a,b)=>a*b),inv=(a,b)=>{for(let i=1;i<b;i++)if(a*i%b===1)return i;throw Error("inv")};
let address=r=>r.reduce((x,v,i)=>x+v*(box/m[i])*inv(box/m[i]%m[i],m[i]),0)%box;
let addrs=rows.map(address);
if(new Set(addrs).size!==N||addrs.includes(0)||Math.max(...addrs)!==133995600)throw Error("addresses");
for(let r of rows){let e=address(r),z=pow(Z,BigInt(e),M);for(let j=0;j<3;j++){
 if(e%m[j]!==r[j])throw Error("CRT");let g=ord/BigInt(m[j]);if(pow(z,g,M)!==pow(Z,g*BigInt(r[j]),M))throw Error("clock label");}}
for(let j=0;j<3;j++){let g=ord/BigInt(m[j]),vals=Array.from({length:n[j]},(_,i)=>pow(Z,g*BigInt(i+1),P));if(vals.includes(1n)||new Set(vals).size!==n[j])throw Error("unit Vandermonde");}
console.log({N,n,girth,rank,tail:String([...A[0].values()][0])});
```

## Three fresh archive transfers

- [December Erdős #23 long odd subdivision reduction](https://github.com/eliottcassidy2000/math/blob/9a64a3c9592d3339b384f3660b4f096e51d71b7a/05-knowledge/results/kaczynski_erdos23_all_odd_long_subdivisions_k5_transfer_20261211.md): a long physical subdivision can preserve the logically decisive parity constraint. Here the equality path increases girth while preserving an integral cap, by a different exact unit elimination rather than a bipartization estimate.
- [July THM-1382 nested map-graph cut/cycle structure](https://github.com/eliottcassidy2000/math/blob/f8b5054061a30ecf1292a13b7133dbb025dd0dc6/01-canon/theorems/THM-1382-map-graph-star-flips-nested-cut-cycle.md): transport literal incidence rather than aggregate adjacency. Here replacing high-fanout labels by a chain gives an actual low-degree incidence graph, but the three-shore integral relation survives.
- [October S85 signed incidence torsion and integral obstructions](https://github.com/eliottcassidy2000/math/blob/067d9f6cade3de7080662a9b7c65b0c7f16a565e/05-knowledge/results/session85_arithmetic_codes_free_bits_20261028/SIGNED_INCIDENCE_RELATIONS.md): suppressing marked degree-two paths preserves constraints only with their signed offsets. The wire-pair elimination is its homogeneous integral counterpart and preserves the p-primary factor rather than just a parity bit.

This result rules out a purely local bounded-degree/large-girth criterion for unimodularity of three saturated skipped clocks. It is a local constructed residual module, not a characterization of the full global shtuka or its existence.
