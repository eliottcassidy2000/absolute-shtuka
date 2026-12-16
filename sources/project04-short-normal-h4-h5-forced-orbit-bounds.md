# Height-four and height-five plane equations for short trace normals

For the [moving-row normal configuration](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8dfa1bcdfc6ad204ab869f32db8bfed1b59806b1/sources/gauss-project04-short-normal-minimal-plane-curve-degrees.md), the least degree at height four is at least 151 and at most 160. At height five it is at most 320. These bounds are for curves over Q, not necessarily integral, smooth, or rationally parametrized. The earlier exact degrees at heights one to three are 6,24,78.

Starting with all short-row lines, repeatedly strip **all** lines containing more surviving points than the current degree. Each line is independently a forced factor of the same form at that step, so removing their product lowers the degree by exactly the number stripped. The signed-coordinate and permutation symmetries persist after each simultaneous round. This makes it possible to count only the all-even sector on the leftover points.

* Height four has 289 short-row lines and 13,093 distinct projective normal points. Greedy one-line peeling rules out degree 150 (151 forced factors). For an upper certificate, take the 24 lines with more than 160 points and multiply by a degree-136 all-even form vanishing on the leftovers. There are 2,371 unsigned leftover points and 2,415 monomials, so such a nonzero form exists over Q.
* Height five has 577 short-row lines and 52,105 normal points. Take the 24 lines with more than 320 points and multiply by a degree-296 all-even form. Its 11,175 monomials face only 11,152 unsigned leftover evaluations.

The polynomial product is an actual existence proof; modular nullity is not being treated as a rational witness. This does not answer the separate single rational curve problem.

Replay: reuse `config`, `uniq`, and `peel` from the linked note.
```js
for(const [h,d,M,N,U] of [[4,160,289,13093,2371],[5,320,577,52105,11152]]){
 const R=config(h),hit=new Set(),j=R.F.filter(f=>f.length>d);
 if(R.L.length!==M||R.P.length!==N||j.length!==24)throw Error(h);
 j.forEach(f=>f.forEach(x=>hit.add(x)));
 const q=uniq(R.P.filter((_,i)=>!hit.has(i)).map(v=>v.map(Math.abs)));
 if(q.length!==U||(d-24)%2)throw Error(h);
 const k=(d-24)/2;
 if((k+1)*(k+2)/2<=U)throw Error('no dimension margin');
 if(h===4&&!peel(R,150)[0])throw Error('lower bound');
}
```

## Height-five lower bound: 301

For height five, simultaneous rich-line peeling rules out degree **300**. In the last round a product of distinct forced lines would have degree greater than the remaining budget. The height-five bracket is therefore **301–320**. At input degree 301 the same test strips 144 lines, leaving residual degree 157, so this criterion alone does not decide 301.

```js
const R5=config(5);
function peelOrbits(d){
 const live=new Uint8Array(R5.P.length).fill(1);let drop=0;
 for(;;){
  const force=R5.F.filter(f=>f.reduce((n,i)=>n+live[i],0)>d);
  if(!force.length)return [drop,d];
  for(const f of force)for(const i of f)live[i]=0;
  drop+=force.length;d-=force.length;
  if(d<0)return [drop,d];
 }
}
if(String(peelOrbits(300))!=="504,-204"||String(peelOrbits(301))!=="144,157")throw Error("height-five peeling");
```
