# No-reread adaptive mod-12 noise frontier: ten and twelve reads

The [fixed coefficient-height frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/b676580b078da5b59cc9459237c17e38e0f1a086/research/project03-projective-height-distance-frontier-mod12.md) has an exact feedback counterpart. Tests are actual affine gates at divisors of 12, distinct as Boolean masks; one ray is designated.

|Fault allowance|Minimum coefficient height|Minimum adaptive reads|Fixed reads|
|--|--:|--:|--:|
|None|1|6|8|
|One flagged erasure|2|7|10|
|Two flagged erasures|3|8|29|
|Three flagged erasures|6|9|34|
|One wrong answer|3|10|29|
|One wrong answer plus one flagged erasure|6|12|34|

Increasing the height never improves the displayed read budget. In particular adding one erasure to the one-lie task costs **two** adaptive reads, even at full height. It is not explained by just erasing the first query: that lower bound would only give eleven.

The [unrestricted erasure minimax calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b528e0fa43fae61831d50b75c32bb88262c113cd/sources/project03-mod12-projective-adaptive-no-reread-erasure-budgets.md) still succeeds at the displayed minimum heights. To reproduce, replace its Q by the list produced by the height census below and cap by h. The counts of available nonconstant gates at h=1,...,6 are 19,29,39,45,47,49; the full-bank minimum distances are 1,2,3,3,3,4. Two states at distance at most 2t+e cannot be guaranteed distinguishable under t substitutions and e flagged erasures: a fixed common transcript uses erasures and splits disagreement positions between the two lie allowances. This is valid adaptively since their common transcript picks the same next read. This proves the height lower bounds.

## Exact one-lie replay

Let A,B be candidate rays with zero or one disagreements so far. Store all used gate masks, not just the erased ones. For a bit with truth set V, the new state is A∩V and (B∩V)∪(A\V). A constant gate on the union is never needed: its truthful branch leaves all candidate counts unchanged. The usual transcript count after erasing the remaining e queries bounds (d−e+1)|A|+|B| by 2^(d−e), where d reads remain. The pair test checks unused disagreement positions versus the two remaining lie allowances and the erasure allowance; it can only reject impossible states.

```js
const S4=[[1,0],[1,2],[1,1],[1,3],[0,1],[2,1]],
      S3=[[1,0],[1,1],[1,2],[0,1]];
const crt=(a,b)=>a+4*((b-a+6)%3);
const rays=S4.flatMap(([a,b])=>S3.map(([c,d])=>[crt(a,c),crt(b,d)]));
const T=(1<<24)-1,H=new Map();
for(const d of [2,3,4,6,12])for(let u=-6;u<=6;u++)for(let v=-6;v<=6;v++){
 const m=rays.reduce((s,[a,b],j)=>s|((u*a+v*b)%d===0?1<<j:0),0);
 if(m&&m!==T)H.set(m,Math.min(H.get(m)??Infinity,Math.max(Math.abs(u),Math.abs(v))));
}
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
function optimum(h,E){
 const Q=[...H].filter(([,k])=>k<=h).map(([m])=>m);
 const bits=Q.map((_,i)=>1n<<BigInt(i)), memo=new Map();
 const D=rays.map((_,i)=>rays.map((_,j)=>Q.reduce((s,q,k)=>
    ((q>>i^q>>j)&1)?s|bits[k]:s,0n)));
 function ok(a,b,used,e,d){
  const n=pop(a|b);if(n<=1)return true;
  if(d<e||pop(a)*(d-e+1)+pop(b)>2**(d-e))return false;
  const key=[a,b,used,e,d].join();if(memo.has(key))return memo.get(key);
  const ids=[];for(let s=a|b;s;s&=s-1)ids.push(31-Math.clz32(s&-s));
  for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){
   const x=ids[i],y=ids[j];let z=D[x][y]&~used,k=e+(a>>x&1)+(a>>y&1);
   while(k--&&z)z&=z-1n;
   if(!z){memo.set(key,false);return false;}
  }
  const choices=[];
  for(let i=0;i<Q.length;i++){
   if(used&bits[i])continue;const q=Q[i];
   if(!((a|b)&q)||!((a|b)&~q))continue;
   const a0=a&~q,a1=a&q,b0=(b&~q)|a1,b1=(b&q)|a0;
   const w=Math.max(pop(a0)*(d-e)+pop(b0),pop(a1)*(d-e)+pop(b1));
   if(w<=2**(d-e-1))choices.push([i,a0,b0,a1,b1,w]);
  }
  choices.sort((x,y)=>x[5]-y[5]);
  for(const [i,a0,b0,a1,b1] of choices){
   const u=used|bits[i];
   if(!ok(a0,b0,u,e,d-1)||!ok(a1,b1,u,e,d-1))continue;
   if(e&&!ok(a,b,u,e-1,d-1))continue;
   memo.set(key,true);return true;
  }
  memo.set(key,false);return false;
 }
 for(let d=8+E;d<=12;d++)if(ok(T,0,0n,E,d))return d;
}
if(String([optimum(3,0),optimum(6,0),optimum(6,1)])!=="10,10,12")
 throw Error("mod-12 minimax");
```

The recurrence branches over all legal next reads with both possible truthful/lying transcripts and, when available, the flagged erasure branch. Depth decreases on every branch. This distinguishes the tradeoff between height, repetition, and feedback without making any assumption about the physical Lean rotation.
