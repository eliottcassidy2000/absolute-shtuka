# Bare tournament decoding for binary Horner transport

The [binary Horner transport](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0bb59d6daf6701adc3b4dc7cd0d6b34c5f35f002/sources/project11-binary-tournament-horner-integral-transport.md) stores an integral D×D matrix C in a marked unweighted tournament of N=(8L+12)D vertices, where L is the signed-digit length. The [cyclic determinant read](https://github.com/eliottcassidy2000/absolute-shtuka/blob/704d3ccfad9e28c15d97f7331fc9a1b8f22c5447/sources/project11-binary-return-determinant-without-base-shore.md) drops the starting shore but retains the mask and contrast pairs. A substitution makes these marks **intrinsically recoverable from an isomorphism class**, with O(N log N) total vertices. This is a redesigned bare tournament, not a claim that the old arbitrary completions or their ordinary characteristic polynomials determine C.

## Address modules

Use the standard tournament notion of a [module](https://cdm.ucalgary.ca/article/view/67935): every outsider sees that set in just one direction. The [older archive](https://github.com/eliottcassidy2000/math/commit/2a9c52536ecd76d023b9a8a9b13c76f59dfb3929) used strong modules to factor ambiguity. Here we use them to prevent a decoder from confusing an address with the transport.

1. Place the old vertices in the predetermined order: starting shore, then successive Horner shores, with their physical contrast coordinates in order. Let b=max(1,ceil(log2 N)). Vertex i's address is a fixed word of 3b bits for (i,D−1,L−1), in three b-bit fields. The repeated header enables a consistency check.
2. Encode a bit by one of two strongly connected 5-vertex tournaments. Zero is the regular cyclic one (steps +1,+2 mod5); one reverses the single arc 0→2, destroying regularity but preserving the +1 Hamilton cycle. Take the ordinal sum of the bit blocks in word order, making a central tournament W.
3. Wrap W in a directed triangle u→W→v→u. The word gadget is strongly connected and has M=15b+2 vertices. Within it u is the unique maximum-outdegree vertex (5·3b) and v the unique minimum (1): central vertices have at least one outneighbor and one inneighbor within their own bit block, in addition to the wrap edges. Deleting u,v reveals the bit blocks as SCCs, totally ordered. Regularity reads their bits with no vertex names.
4. Replace each old vertex by its word gadget. All arcs between two gadgets agree with the old arc. The new tournament has no weights, prescribed names, or external mask.

## Recovering the matrix

Invert total order N(15 max(1,ceil(log2 N))+2), strictly increasing in N, to recover N and M. An M-element module is exactly one gadget. Indeed if a module intersects several gadgets and only partially intersects one, fix a vertex it contains in another gadget. Every vertex left outside in the partially intersected gadget sees the fixed vertex in the same direction; hence it must see all included vertices in its own gadget in that direction too. This makes a uniformly oriented proper cut in a strongly connected gadget, impossible. A module crossing gadgets is thus a union of them, and cannot have size M unless it is just one.

For an elementary polynomial decoder, take the least module containing a pair: start from that pair and keep adding any outsider seeing the current set in two directions. Such a witness must belong to every module containing the current set, and when no witness remains we have precisely the least module. Two vertices belong to the same gadget iff this hull has size at most M. No isomorphism oracle or exponential subset search is needed. Order the recovered gadgets by address and read their cross arcs. The decoded D and L specify all shore ranges, all plus/minus positions, and exactly which crossing blocks the forward mask retains. Run the original integral Horner product on the recovered quotient: its restriction to the reconstructed primitive contrast lattice is C over Z and over every residue ring. Companion traces and the directional Smith read then follow. Thus there is an isomorphism-invariant **decoder** of this new bare tournament. The ordinary adjacency spectrum of the bare graph is not asserted to suffice.

Vertex bound: N(15b+2)=O(DL log(DL)). This is an explicit address-overhead bound, not an optimal lower bound.

## Small relabeling replay

```js
const n=4,b=2,m=15*b+2,N=n*m;
const base=(i,j)=>[1,2].includes((j-i+4)%4) && !((j-i+4)%4===2 && i>=2);
const bits=i=>[i,0,0].flatMap(x=>Array.from({length:b},(_,j)=>(x>>(b-1-j))&1));
function inner(i,s,t){
 if(s===t)return false;
 if(s===m-2)return t!==m-1;
 if(t===m-2)return s===m-1;
 if(s===m-1)return false;
 if(t===m-1)return true;
 const u=(s/5)|0,v=(t/5)|0;
 if(u!==v)return u<v;
 const x=s%5,y=t%5,d=(y-x+5)%5;
 return ([1,2].includes(d))!==Boolean(bits(i)[u]&&((x===0&&y===2)||(x===2&&y===0)));
}
const enc=(s,t)=>((s/m)|0)===((t/m)|0)?inner((s/m)|0,s%m,t%m):base((s/m)|0,(t/m)|0);
const perm=i=>(37*i+11)%N, E=(i,j)=>enc(perm(i),perm(j));
const all=Array.from({length:N},(_,i)=>i);
function hull(i,j){
 let s=[...new Set([i,j])];
 for(;;){
  const v=all.find(k=>!s.includes(k)&&s.some(l=>E(k,l)!==E(k,s[0])));
  if(v===undefined || s.length>m)return s.length;
  s.push(v);
 }
}
function code(B){
 const degree=(i,S)=>S.filter(j=>E(i,j)).length;
 const o=B.filter(i=>![1,m-2].includes(degree(i,B)));
 const reach=(i,j)=>{let s=new Set([i]);for(const u of s)for(const v of o)if(E(u,v))s.add(v);return s.has(j);};
 const comps=[];
 for(const i of o)if(!comps.some(c=>c.includes(i)))comps.push(o.filter(j=>reach(i,j)&&reach(j,i)));
 comps.sort((a,b)=>E(a[0],b[0])?-1:1);
 return comps.map(c=>c.every(i=>degree(i,c)===2)?0:1).join('');
}
const groups=[];
for(const i of all)if(!groups.some(g=>g.includes(i)))groups.push(all.filter(j=>hull(i,j)<=m));
groups.sort((x,y)=>code(x).localeCompare(code(y)));
if(groups.length!==n || groups.some((s,i)=>s.length!==m||code(s)!==bits(i).join('')))throw Error('address');
for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&E(groups[i][0],groups[j][0])!==base(i,j))throw Error('quotient');
```

The address gadget turns an external mark into internally observable discrete structure. It does not produce a geometric shtuka, a terminal weighted Witt witness, or an unmarked spectral characterization on the original undressed tournament.

**Strongly connected variant.** The substitution preserves strong connectivity of the original quotient. If the quotient is not strong and a strong carrier is required, wrap the entire addressed tournament in one further directed triangle u→T→v→u. Its two extra vertices are identified by their unique maximum and minimum outdegrees, by the same argument (every central vertex has an outneighbor and an inneighbor in its address module). Remove them and decode with total order reduced by two. Unlike a [transitive address scaffold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/27c775d7f92ac8d2c0dfc03636f0048c691e6b4a/sources/project11-bare-binary-tournament-canonical-route-labels.md), this method keeps a genuine module quotient and can make the whole carrier strongly connected; it uses more vertices.
