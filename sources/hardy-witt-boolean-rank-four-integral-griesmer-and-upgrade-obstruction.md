# Boolean rank-four Witt split banks: no extra prime cost, but one extra column to upgrade

The [rank-three Fano complement test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5201b21c4b576673f606f7adb2323447f56ec4ed/sources/riemann-witt-named-rank-three-deletions-fano-complements.md) measures robustness to loss of physical names. For the 15 nonzero 0/1 columns in rank four, allow repeated names as distinct copies of a direction and allow fresh recombination after a deletion. For d=f+1, the exact minimum integer bank surviving f named deletions is
```
d + ceil(d/2) + ceil(d/4) + ceil(d/8).
```
This is global: every surviving bank spans the same integral rank-four lattice, not just the local image at 2. It does not mean every local optimum lifts. Moreover **no optimal five-name d=2 bank can be retained as a subset of an optimal seven-name d=3 bank**, even over the binary field. An existing five-name integral bank can be upgraded with three new names instead of two.

## Exact all-prime budget

A bank works after f erasures if and only if every nonzero linear functional over each residue field detects at least d names. This is equivalent by Smith form to integral spanning for every survivor set. The residue at two gives the binary Griesmer bound (as in the rank-three source: remove a least-weight word's support and use the projected code, with new distance at least half that weight rounded up, then iterate).

For 4×4 0/1 determinants, bordering and replacing the binary entries by signs gives a 5×5 sign determinant of absolute value 16 times the original. Hadamard bounds the original integer determinant by `5^(5/2)/16<4`. Thus only primes 2 and 3 can obstruct a generically full-rank survivor. An odd unit minor is not automatic: for instance the four directions that are the complements of the unit vectors have determinant of magnitude 3, so are a basis at 2 and not at 3.

Label a column by its low-to-high binary expansion (unit columns are 1,2,4,8). The following are optimum remainder banks; their margins at both primes are checked in the replay.

| d | selected direction labels |
|---:|:---|
|1|1, 2, 4, 8|
|2|1, 2, 4, 8, 15|
|3|1, 2, 4, 7, 8, 11, 13|
|4|1, 2, 4, 7, 8, 11, 13, 14|
|5|1, 2, 3, 4, 5, 6, 8, 9, 10, 13, 14|
|6|1, 2, 3, 4, 5, 6, 8, 9, 10, 13, 14, 15|
|7|1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14|
|8|1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15|

At every prime, the full 15-direction bank gives at least eight detections per nonzero functional: choose a coordinate on which it is nonzero and pair the 16 cube corners differing only there. Each pair contains at most one zero, and the omitted all-zero column never detects. Add copies of this full bank to the listed remainders. This attains the lower bound for every d, since each full demand-8 block adds 15 to the formula. At rank three a stronger statement holds: *any* binary-full-rank survivor of 0/1 columns already spans integrally, since a 3×3 binary determinant has absolute value at most 2 and an odd one is necessarily a unit.

For the catalogue with each of the 15 directions allowed once, the counts of binary optima at d=1,…,8 are 840,168,120,15,420,35,15,1; of these the all-prime optima are 835,163,120,15,420,35,15,1. Thus the prime-3 trap changes the choice without changing the optimum cost.

## Why the optimum is not incremental

A length-five binary code of dimension four and distance at least two has exactly one parity-check equation, and it must use all five coordinates, otherwise there is a weight-one word. If its generator columns extend to a length-seven dimension-four code of distance at least three, that relation extends by zeros in two positions to a weight-five word of the larger dual. But the larger code's rank-three parity check has seven nonzero distinct columns (weight-one and weight-two words are forbidden). It therefore uses all seven nonzero binary columns, and every nonzero word in its row space has weight four. Contradiction.

For example `{1,2,4,8,15}` is an optimal five-name integral one-erasure bank. Keeping it and adding 3,5,9 gives an eight-name integral two-erasure bank. The no-extension proof also covers physical repeated names; the distance-three check forces all parity-check columns to be distinct irrespective of how the generator was named. The eight-name extension is claimed for this explicit initial bank, not for every possible integral five-name bank.

In a fixed universal coefficient algebra this is a model top matrix (implemented, for example, by the named constant vectors in four copies of the regular module). It only allows recomputation after a loss, not a frozen witness or a [precommitted coefficient list](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20262eb2906bfe113a5d1eb5be90fc1023ebd115/sources/heraclitus-witt-precommitted-erasure-rank-parity-obstruction.md). No comparable integral frame has been extracted from the original Lean witness.

## Exact replay over the two relevant primes

```js
const V=Array.from({length:15},(_,i)=>i+1),M={};
function pc(x){let p=0;for(;x;x&=x-1)p++;return p;}
for(const p of [2,3]){
 const N=new Set();
 for(let a=1;a<p**4;a++){
   let x=a,h=[],seen=false;
   for(let j=0;j<4;j++){const v=x%p;if(!seen&&v){if(v!==1){h=[];break;}seen=true;}h.push(v);x=(x-v)/p;}
   if(h.length===4)N.add(V.reduce((m,v,i)=>m|((h.reduce((s,z,j)=>s+z*((v>>j)&1),0)%p)?(1<<i):0),0));
 }
 M[p]=[...N];
}
const L=[4,5,7,8,11,12,14,15];
const out=[];let prev=[],paths=new Map();
for(let d=1;d<=8;d++){
 let local=0,global=[],bad=null;
 for(let x=0;x<1<<15;x++)if(pc(x)===L[d-1]&&M[2].every(a=>pc(x&a)>=d)){
  local++;if(M[3].every(a=>pc(x&a)>=d))global.push(x);else if(bad===null)bad=x;
 }
 const next=global.filter(x=>d===1||prev.some(y=>(x&y)===y));
 for(const x of next){const y=d===1?null:prev.find(y=>(x&y)===y);paths.set(x,d===1?[x]:paths.get(y).concat(x));}
 prev=next;
 out.push({d,local,global:global.length,nest:next.length,bad:bad!==null?V.filter((_,i)=>bad&(1<<i)):null});
}
if(out.map(x=>x.local).join()!=='840,168,120,15,420,35,15,1'||out.map(x=>x.global).join()!=='835,163,120,15,420,35,15,1'||out[2].nest!==0)throw Error(out);
console.log(out);
const remainder=[[1,2,4,8],[1,2,4,8,15],[1,2,4,7,8,11,13],[1,2,4,7,8,11,13,14],[1,2,3,4,5,6,8,9,10,13,14],[1,2,3,4,5,6,8,9,10,13,14,15],[1,2,3,4,5,6,7,8,9,10,11,12,13,14],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]];
const upgrade=[1,2,3,4,5,8,9,15];
for(const [S,d] of remainder.map((S,j)=>[S,j+1]).concat([[upgrade,3]])){
 const x=S.reduce((a,v)=>a|(1<<(v-1)),0);
 for(const p of [2,3]) if(!M[p].every(u=>pc(u&x)>=d))throw Error([S,p,d]);
}
```
