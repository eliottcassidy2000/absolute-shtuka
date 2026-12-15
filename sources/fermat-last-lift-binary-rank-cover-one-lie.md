# One wrong binary scalar costs six to choose a last-lift center, not seven

Use the [minimum binary rank-cover problem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6be74aeb032e70991ae7e4a82dc7cf81a5801215/sources/fermat-last-lift-rank-cover-adaptive-center-selection.md). For **every** minimum three-center bank in Mat₂(F₂), selecting any valid radius-one center with one arbitrary wrong linear-scalar reply costs exactly **6 adaptive reads**, achievable without repeat, and **7 fixed reads**, even if fixed repeats are allowed. Exact recovery of the whole matrix needs 7 even adaptively. So the noisy task really can protect center selection at a lower cost than reconstruction.

## Two center types

Translations, invertible row and column maps, and transpose preserve the rank metric and map scalar probes to scalar probes, preserving distinctness. With the four matrix entries encoded in row order from low to high bit, all 240 optimal banks are in two orbits with representatives {0,1,2} (96 banks) and {0,1,6} (144). The replay verifies the orbit count. It also checks that for either bank and every nonzero difference D there is a pair X,X+D having no common valid center.

The latter forces **distance three for any fixed bank** guaranteeing correctness under one wrong reply: if the linear answer word of D has weight at most two, pick the translated pair above. Its answer words have a common corrupted transcript, and a decoder cannot return a valid center for both. Then the Hamming bound for 16 words with disjoint radius-one balls rules out six binary symbols: 16·7>2^6. The standard seven-bit Hamming encoding can recover X and thus choose its center (forms 1,2,4,8,7,11,13). Exact adaptive recovery also obeys the Hamming transcript count: pad any strategy to depth n; each input has exactly n+1 distinct transcripts with at most one lie (the no-lie transcript and the first error at each one of n positions). For exact recovery these sets must be disjoint.

## Exact adaptive computation

Store S₀, S₁ as the inputs consistent with zero and exactly one wrong reply, respectively. After a scalar answer with truth class P, update to (S₀∩P, (S₁∩P)∪(S₀∖P)). Stop if one center is valid on S₀∪S₁. Otherwise a candidate scalar succeeds precisely when both children succeed at one less depth. At depth five no probe can win for either representative, even permitting repeats. At depth six both pass with fresh forms. The recurrence constructs a tree by using the first passing form. No choice of center is required to be unique.

```js
const X=Array.from({length:16},(_,i)=>i), Q=X.slice(1), all=65535;
const det=x=>(x&1)*(x>>3&1)^((x>>1&1)*(x>>2&1));
const mask=f=>X.reduce((a,x)=>a|(+f(x)<<x),0);
const P=Q.map(w=>mask(x=>((x&w).toString(2).match(/1/g)||[]).length%2));
const G=X.map(c=>mask(x=>!det(c^x)));
const mul=(a,b)=>{let s=0;for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 let z=0;for(let k=0;k<2;k++)z^=(a>>(2*i+k)&1)*(b>>(2*k+j)&1);
 s|=z<<(2*i+j);
}return s;};
const tr=x=>(x&9)|((x&2)<<1)|((x&4)>>1),GL=X.filter(det), seen=new Set();
const key=C=>C.slice().sort((x,y)=>x-y).join(",");
const reps=[[0,1,2],[0,1,6]];
for(const C of reps){
 const before=seen.size;
 for(const a of GL)for(const b of GL)for(const t of X)for(const sw of [0,1])
  seen.add(key(C.map(c=>t^mul(mul(a,sw?tr(c):c),b))));
 if(seen.size-before!==(C[2]===2?96:144))throw Error("orbit");
 const gs=C.map(c=>G[c]);
 if(Q.some(v=>X.every(x=>C.some(c=>!det(x^c)&&!det(x^v^c)))))throw Error("fixed");
 function solve(fresh,D){
  const memo=new Map();
  function go(a,b,d,used){
   if(gs.some(g=>((a|b)&~g)===0))return true;
   if(!d)return false;
   const k=[a,b,d,used].join();if(memo.has(k))return memo.get(k);
   for(let i=0;i<15;i++)if(!(used>>i&1)){
    const p=P[i],q=all^p,u=fresh?used|1<<i:0;
    if(go(a&p,(b&p)|(a&q),d-1,u)&&go(a&q,(b&q)|(a&p),d-1,u)){
     memo.set(k,true);return true;
    }
   }
   memo.set(k,false);return false;
  }
  return go(all,0,D,0);
 }
 if(solve(false,5)||!solve(true,6))throw Error("adaptive");
}
let covers=0;
for(let a=0;a<16;a++)for(let b=a+1;b<16;b++)for(let c=b+1;c<16;c++){
 const C=[a,b,c], ok=(G[a]|G[b]|G[c])===all;
 if(ok)covers++;
 if(ok!==seen.has(key(C)))throw Error("completeness");
}
if(covers!==240)throw Error("count");
```

The result is for the finite rank-loss observer, not noisy computation of the original shortened kernel in Lean.
