# A single degree-three pin separates the eleven-vertex isomagnetic donor pair

The [eleven-vertex blind pair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d51595e0fca4dd39a51551570164f2b4fc27ddd1/sources/bombieri-lang-subdivision-signed-mass-p6-first-pair-order-eleven.md) actually agrees on the full joint histogram
```
(|T|, sum of original degrees on T, number of original edges inside T)
```
over subsets T of the original eleven vertices. Thus it matches the uniform-field Ising polynomial (cut size is degree sum minus twice internal edges), as well as the uniform and degree-proportional fields together. This is the first isomagnetic tree pair in [Andrén and Markström's census, Figure 2 and Table 1](https://www.sciencedirect.com/science/article/pii/S0166218X09000821): the paper reports exactly one pair at eleven vertices, and the replay independently verifies isomagnetism of these two nonisomorphic trees. The novelty here is the extra joint equality and the explicit donor pin, not discovery of co-Ising trees.

The underlying subdivision polynomial is Q(x)=Σ_T x^d(1+x²)^k with d=deg(T) and k=|E(T)|. This is the phase with the original vertices on the negative-degree shore and T their unselected subset. Allowing separate parameters for the number of unselected originals, their degree sum, and the number of selected inserted sites still cannot separate the pair. A local field at only one degree-three original vertex does separate it, whichever degree-three vertex of each tree is chosen.

## Physical readout

Mark whether a named degree-three original vertex lies in T. In order of the two degree-three vertices in each pinned parenthesis representation, the four `[x^11]` counts with mark one are **(285,306)** versus **(281,309)**. In fact the first different exponents of the four cross-root comparisons form the matrix [[6,7],[7,6]]. These are exact-mass fiber counts in the marked mixed phase: the twenty physical edges after subdivision give conversion **20B+(B−1)(j−20)** from normalized exponent j. The first separating mass is therefore 6B+14 or 7B+13 according to the two marked roots. Retaining the degree-three *count* rather than naming one vertex also separates: at exponent 11 its three coefficient bins are (132,377,107) versus (133,376,107), with all earlier bins equal.

In the [ghost-vertex dictionary](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01c9e3f39d653a3776586e81fd94315e7aa3f6f7/sources/ramanujan-donor-subdivision-first-carry-ising-ghost-cutoff.md), this is one separately weighted spoke, not a new bulk spin state. It is also not a read of a single aggregate mass without the mark. The lesson is that increasing the number of bulk parameters does not substitute for retaining a named incidence. This remains a finite donor-chart result and does not identify the affine mass with the Lean coefficient predicate.

## Replay

```js
const known=["(()()((())(((())))))","(()((()))(()((()))))"];
function parse(s){
 let i=0,n=0,E=[];
 function f(p){if(s[i++]!=="(")throw Error();const v=n++;if(p>=0)E.push([p,v]);while(s[i]==="(")f(v);if(s[i++]!==")")throw Error();}
 f(-1);if(i!==s.length)throw Error();return {n,E};
}
const pair=["(()()(()())((()(()))))","(()()(())(()((()()))))"];
function packet(s,key){
 const {n,E}=parse(s),D=Array(n).fill(0);for(const [i,j] of E){D[i]++;D[j]++;}
 const H=new Map;
 for(let z=0;z<1<<n;z++){
  const a=[];
  for(let v=0;v<n;v++)if(z>>v&1)a.push(v);
  const d=a.reduce((v,j)=>v+D[j],0),k=E.reduce((v,[i,j])=>v+ +((z>>i&1)&&(z>>j&1)),0),v=key(a,d,k,D,E,z);
  const label=v.join();H.set(label,(H.get(label)??0)+1);
 }
 return H;
}
function diff(A,B){
 return [...new Set([...A.keys(),...B.keys()])].map(key=>[key,(A.get(key)??0)-(B.get(key)??0)]).filter(a=>a[1]);
}const assert=(x,why)=>{if(!x)throw Error(why);};
const profile=(s)=>packet(s,(T,d,k)=>[T.length,d,k]);
assert(diff(...pair.map(profile)).length===0,"joint Ising and degree");
function charged(H,high){
 const A=Array.from({length:high+1},()=>Array(41).fill(0));
 for(const [v,c] of H){const [h,d,k]=v.split(",").map(Number);let b=1;
  for(let j=0;j<=k;j++){A[h][d+2*j]+=b*c;b=b*(k-j)/(j+1);}
 }
 return A;
}
const Z=pair.map(s=>charged(packet(s,(T,d,k,D)=>[T.filter(j=>D[j]===3).length,d,k]),2));
const one=Z.map(A=>A.map(p=>p[11]));
assert(JSON.stringify(one)==="[[132,377,107],[133,376,107]]","degree field");
for(let k=0;k<11;k++)assert(Z[0].every((v,i)=>v[k]===Z[1][i][k]),"earliest aggregate split");
const pins=pair.map(s=>{
 const {n,E}=parse(s),D=Array(n).fill(0);for(const [i,j] of E){D[i]++;D[j]++;}
 return D.flatMap((d,i)=>d===3?[i]:[]).map(v=>charged(packet(s,(T,d,k)=>[+T.includes(v),d,k]),1)[1]);
});
assert(JSON.stringify(pins.map(A=>A.map(a=>a[11])))==="[[285,306],[281,309]]","root counts");
const earliest=pins[0].map(p=>pins[1].map(q=>p.findIndex((v,i)=>v!==q[i])));
assert(JSON.stringify(earliest)==="[[6,7],[7,6]]","root threshold");
```
