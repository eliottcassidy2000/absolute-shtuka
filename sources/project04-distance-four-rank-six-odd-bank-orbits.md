# Odd rank-six Project 04 check banks: exact equivalence census

**Finite exact.** In the [unknown-scale distance-four sign model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/50439ba488bed4855467b7e11ca2c0877af157ee/sources/project04-binary-projective-sharp-distance-four-large-ranks.md), classify all odd-length parity-check banks of rank six, with distinct character labels. Equivalence permits coordinate permutation and an affine change of character coordinates. The only odd lengths are **11, 13, 15, 17**.

| length | sign rank n−7 | classes | basis-normalized banks |
|---:|---:|---:|---:|
| 11 | 4 | 1 | 1,722 |
| 13 | 6 | 3 | 15,510 |
| 15 | 8 | 1 | 2,775 |
| 17 | 10 | 2 | 14,174 |

In particular the sharp **15-label** chart at sign rank eight is **unique up to equivalence**. At length 13 two inequivalent banks have exactly the same dual weight distribution, hence also the same primal distribution by the MacWilliams transform. Their dual weights 4,6,8,10,12 occur (7,36,15,4,1) times, respectively. The two classes have 10,350 and 4,560 basis-normalized members. This is a concrete spectrum collision, not merely a counting argument. The rational base is assumed known throughout.

## Exhaustiveness and equivalence

A valid check bank is a spanning set of nonzero distinct columns in F₂⁶ with no x+y=z, zero XOR, and at least four columns outside each linear hyperplane. The first three cap conditions detect or correct the stipulated faults at distance four; the latter two enforce the invisible common sign and distinct character labels. Equivalence of the codes is exactly GL(6,2) equivalence of the check column sets: permuting columns and changing the basis of parity checks do not change their membership test. Dually this is affine equivalence of the character labels, since the all-one row is fixed and affine coordinates can be changed.

Put an ordered basis among the columns in standard form. The bank lies inside an affine hyperplane coset iff all remaining columns have odd popcount: the containing coset must already contain every coordinate vector. An odd-cardinality, zero-XOR set cannot lie there. Choose an even-popcount remaining column of minimum popcount, which must be four or six, and permute coordinates to make it the low-bits mask of that weight. Weight-two columns are prohibited by the basis. The search below tries all remaining columns in increasing weight-and-number order, deleting x+y when x is added and y is already present. This leaves exactly all normalized cases up to the initial coordinate symmetry.

To identify GL classes, move between ordered bases of one bank. Replacing basis column e_i by v is allowed when v_i=1. In standard coordinates this is the involution x↦x+x_i(v+e_i), which renormalizes the new basis while keeping the bank in the basis-containing census. The basis exchange graph of a vector matroid is connected, and adjacent coordinate swaps account for the order of the basis. Thus the reachable normalized component, not its weight enumerator, is the equivalence test. The 516,836 construction states for the initial nonaffine scan include even-cardinality cases, which the orbit stage ignores.

```js
function run(s){
 const m=1<<s,base=Array.from({length:s},(_,i)=>1<<i),W=new Uint8Array(m);
 for(let x=1;x<m;x++)W[x]=W[x>>1]+(x&1);
 const opts=Array.from({length:m},(_,i)=>i).filter(x=>W[x]>=3).sort((x,y)=>W[x]-W[y]||x-y);
 const found={},counts={}, seeds={};let nodes=0;
 const ok=S=>{for(let u=1;u<m;u++){let z=0;for(const x of S)z+=W[u&x]&1;if(z<4)return false;}return true;};
 function dfs(S,C,X){
  nodes++;
  if(X===0&&ok(S)){let n=S.length;found[n]??=S.slice();counts[n]=(counts[n]??0)+1;if(n%2)(seeds[n]??=[]).push(S.slice());}
  while(C.length){
   const x=C[0];C=C.slice(1);
   const blocked=new Set(S.map(y=>x^y));
   dfs(S.concat(x),C.filter(y=>!blocked.has(y)),X^x);
  }
 }
 for(let w=4;w<=s;w+=2){
  const x=(1<<w)-1,C=opts.filter(y=>((W[y]&1)||W[y]>=w)&&y!==x&&W[x^y]!==1);
  dfs(base.concat(x),C,(m-1)^x);
 }
 for(const [n,list] of Object.entries(seeds)){
 const visited=new Set(),out=[];
 const key=A=>A.sort((x,y)=>x-y).join(',');
 for(const A of list){if(visited.has(key(A)))continue;
  const Q=[A],weights={};visited.add(key(A));
  for(let j=0;j<Q.length;j++){
   const B=Q[j];function add(C){const k=key(C);if(!visited.has(k)){visited.add(k);Q.push(C);}}
   for(let i=0;i<s;i++)for(const v of B)if((v&(1<<i))&&v!==(1<<i)){
    const t=v^(1<<i);add(B.map(x=>(x&(1<<i))?x^t:x));
   }
   for(let i=0;i<s-1;i++)add(B.map(x=>((x>>i)^(x>>(i+1)))&1?x^(3<<i):x));
  }
  for(let w=1;w<(1<<s);w++){const k=A.reduce((a,x)=>a+(W[w&x]&1),0);weights[k]=(weights[k]??0)+1;}
  out.push({seed:A,N:Q.length,weights});
 }
 const want={11:[1,1722],13:[3,15510],15:[1,2775],17:[2,14174]}[n];
 if(!want||out.length!==want[0]||visited.size!==want[1])throw Error("orbit "+n);
 text({n,orbits:out.length,sets:visited.size,out});
}
}
run(6);
```

In the replay environment use `const text = console.log` or replace `text` with `console.log`. For distance-four minimum lengths rather than equivalence counts, compare the [small-rank sharp budgets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9c76a3bfb47b9e380871ff91a6917a55ec212752/sources/project04-binary-projective-four-distance-large-rank.md#the-remaining-sign-ranks).
