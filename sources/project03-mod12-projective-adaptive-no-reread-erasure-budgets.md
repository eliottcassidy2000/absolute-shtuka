# Adaptive mod-12 projective gates: zero to three erasures each cost exactly one read

For one designated ray modulo 12, take the [49 distinct physical gate masks](https://github.com/eliottcassidy2000/abstract-structures/blob/13941489ba51b79cc2b8af91aa536a49556e9b0a/research/project03-mod12-projective-fixed-no-reread-distance-spectrum.md), with no repeated mask. The exact adaptive worst-case budget for e flagged erasures is **6+e for e=0,1,2,3**. Four erasures are impossible even adaptively: the eraser can erase all four gates distinguishing a chosen sister pair while answering all other queries identically. These budgets identify a single direction, not an arbitrary set of directions, and not the unit scale.

The lower bound at e<=3 erases the first e reads regardless of the target. Then all 24 rays remain possible, and at least [six truthful adaptive reads](https://github.com/eliottcassidy2000/abstract-structures/blob/3dcafdfba239b267ef7bb6602f0910120aa7eb04/research/project03-projective-marks-exact-adaptive-query-budget.md) remain necessary even when no masks are prohibited. The upper bound is the finite recurrence below. It keeps just the remaining candidate set and the masks that were erased. Previously read truthful masks are constant on all surviving states and can never be useful again, so they need not be recorded. A nonconstant unused gate has two truthful children; if allowed, its third child retains all current candidates and consumes one erasure and the queried mask. Require all available children to succeed. Each child uses one read, which is the actual termination certificate.

In the zero-based layout, six rows form three two-row panels and the four columns encode the mod-3 direction. Gates are products of any of the ten row cylinders (root, three panels, six leaves) and five column cylinders (root or four leaves), minus the constant query. All 49 are distinct.

```js
const R=[63,3,12,48,1,2,4,8,16,32], C=[15,1,2,4,8], Q=[];
for(const r of R) for(const c of C) if(r!==63||c!==15) {
 let q=0; for(let i=0;i<24;i++)if((r>>(i>>2)&1)&&(c>>(i%4)&1))q|=1<<i;
 Q.push(q);
}
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const T=(1<<24)-1;
for(let e=0;e<=3;e++) {
 const memo=new Map();
 function ok(s,erased,rem,left){
  const n=pop(s);
  if(n<=1)return true;
  if(left<rem||n>2**(left-rem))return false;
  const key=[s,erased,rem,left].join();
  if(memo.has(key))return memo.get(key);
  const choices=[];
  for(let i=0;i<Q.length;i++){
   if(erased&(1n<<BigInt(i)))continue;
   const a=s&Q[i],b=s^a;
   if(a&&b)choices.push([i,a,b,Math.max(pop(a),pop(b))]);
  }
  choices.sort((a,b)=>a[3]-b[3]);
  for(const [i,a,b] of choices){
   if(!ok(a,erased,rem,left-1)||!ok(b,erased,rem,left-1))continue;
   if(rem&&!ok(s,erased|(1n<<BigInt(i)),rem-1,left-1))continue;
   memo.set(key,true);return true;
  }
  memo.set(key,false);return false;
 }
 if(ok(T,0n,e,5+e)||!ok(T,0n,e,6+e))throw Error(e);
}
```

The fixed-bank costs for the same erasure budgets are 8,10,29,34. The extra benefit of feedback is substantial because the later mixed masks can depend on the panel and column information actually obtained so far. This is a finite erasure result; an unflagged wrong answer needs a different state tracking consistency at both possible lie counts.
