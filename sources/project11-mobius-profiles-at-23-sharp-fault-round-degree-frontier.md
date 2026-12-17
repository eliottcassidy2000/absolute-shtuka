# At 23, degree–round tradeoffs for reading the nine Möbius profiles

The [minimum-size unramified construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/03bf49d15ef564f1ad644aa0ca9df81ec512e813/sources/project11-first-wild-unramified-minimum-cubic-frobenius.md) gives nine possible residue-Frobenius cycle profiles for 24 geometric roots. The question here is to identify the profile from counts of roots over F_(23^d), querying each positive extension degree at most once. This is different from detecting nonzero coefficients with one quadratic evaluation, or splitting all the roots. It does not recover the particular polynomial or reach the terminal Witt witness.

The six nonsplit semisimple orders are 3,4,6,8,12,24, the two split semisimple orders are 11,22, and the unipotent order is 23. A count is 24 if the order divides d, otherwise respectively 0,2,1.

## Exact fixed round–degree frontier

Let r=2e+f+1 for e wrong counts and f known erasures; minimum Hamming distance r is necessary and sufficient. Put a cap H on all extension degrees. The exact minimum feasible cap is 12(2r−1). At any H at least this large, the smallest fixed number of reads is
```
5r − min(r, floor((floor(H/33)+1)/2)).
```
Without a degree cap it is 4r, first attainable at cap 33(2r−1).

Five pairs force r degrees in each of the following cells.
```
pair     degrees that separate them
3,6      odd multiples of 3                     A
6,12     d=6 mod 12                             B
12,24    d=12 mod 24                            C
8,24     multiples of 8 not divisible by 3      D
11,22    odd multiples of 11                    E
```
The only overlap is A∩E, the odd multiples of 33. Cell C already forces cap 12(2r−1). At this cap there are enough degrees in every cell: the rth of D is 8(r+floor((r−1)/2)), for instance.

For attainment, maximize the A,E overlap and fill out both cells; take the first r degrees of B,C,D. Within the six nonsplit orders these cells are sufficient: A separates 3 from every other nonsplit order; B separates 6 from the remaining ones; among 4,8,12,24, C separates {4,12} from {8,24}, and D separates 4 from 12 and 8 from 24. The split pair is separated by E. Between a nonsplit and either another type, use A unless the nonsplit order is 3, in which case use D. Those r nonsplit outputs are 0, and the other type never gives 0. For a split versus a unipotent profile, use the C,D degrees not divisible by 23. In each list the first is not divisible by 23 and no two consecutive are divisible by 23; hence at least r retained degrees across the two lists. The outputs then differ (1 versus either 2 or 24).

Clean: 5 reads at cap 12 or 4 at cap 33. One wrong, no erasure: 14 fixed reads at cap 60, or 12 at cap 165.

## One-error adaptive frontier

Exactly **7** adaptive reads with distinct physical degrees handle one wrong count, already at the sharp cap **60**. No six-read strategy works even with unlimited degrees. Cap 59 fails regardless of the number of adaptive reads: 12 and 24 differ on only two accessible degrees (12,36), so the adversary can preassign one readout there from each hypothesis and keep either explanation.

The following minimax replays the seven-read construction and six-read exclusion. A state has disjoint masks A (no errors spent) and B (one spent). A reply with truthful candidate mask M sends this to (A∩M, (B∩M)∪(A\M)). The same test with empty M handles any out-of-alphabet error. A state with at most one survivor finishes; otherwise it succeeds exactly when some available query succeeds on every reply. Degrees with the same signature are interchangeable but have independent capacities. For the unlimited lower bound, test every signature in one period lcm(24,11,23)=6072 and grant each a fresh capacity equal to the round limit. The loop returns the first successful query type at each state, so choosing its least unused degree realizes the strategy. The optional weight prune uses only out-of-error branches over the four-symbol alphabet, and is weaker than the standard one-error volume bound.

```js
const L=[3,4,6,8,12,24,11,22,23], nf=[0,0,0,0,0,0,2,2,1];
const sig=d=>L.map((l,i)=>d%l===0?24:nf[i]);
function construct(r,H){
 const odds=(a)=>Array.from({length:Math.ceil(Math.floor(H/a)/2)},(_,i)=>a*(2*i+1));
 const J=odds(33).slice(0,r),fill=(A)=>J.concat(A.filter(d=>!J.includes(d)).slice(0,r-J.length));
 const D=[];for(let i=1;D.length<r;i++)if(i%3)D.push(8*i);
 return [...new Set([...fill(odds(3)),...fill(odds(11)),...odds(6).slice(0,r),...odds(12).slice(0,r),...D])];
}
function checked(r,H){
 const ds=construct(r,H),s=ds.map(sig);
 if(Math.max(...ds)>H||ds.length!==5*r-Math.min(r,Math.ceil(Math.floor(H/33)/2)))throw Error("size/cap");
 for(let i=0;i<L.length;i++)for(let j=0;j<i;j++)if(s.filter(v=>v[i]!==v[j]).length<r)throw Error([r,H,i,j]);
 return ds;
}
function adaptive(H,limit,unlimited=false){
 const groups=new Map();for(let d=1;d<=H;d++){const v=sig(d),k=v.join();if(!groups.has(k))groups.set(k,{ds:[],parts:[...new Set(v)].map(z=>v.reduce((r,x,i)=>r+(x===z?1<<i:0),0))});groups.get(k).ds.push(d);}
 const G=[...groups.values()], cap=G.map(x=>unlimited?limit:Math.min(x.ds.length,limit));const memo=new Map();
 const cnt=Array.from({length:512},(_,i)=>i.toString(2).replace(/0/g,'').length);
 function solve(A,B,t){
  if(cnt[A|B]<2)return true;if(!t)return false;
  if((t+1)*cnt[A]+cnt[B]>4**t)return false;
  const key=A+":"+B+":"+t+":"+cap.join();if(memo.has(key))return memo.get(key);
  for(let i=0;i<G.length;i++)if(cap[i]){
    const cases=G[i].parts.map(m=>[A&m,(B&m)|(A&~m)]);
    if(A)cases.push([0,A]); // arbitrary wrong value
    if(cases.some(([a,b])=>a===A&&b===B))continue;
    cases.sort((x,y)=>(t*cnt[y[0]]+cnt[y[1]])-(t*cnt[x[0]]+cnt[x[1]]));
    --cap[i];const ok=cases.every(([a,b])=>solve(a,b,t-1));++cap[i];if(ok){memo.set(key,true);return true;}
  }
  memo.set(key,false);return false;
 }
 return [solve(511,0,limit),memo.size];
}
for(const [h,t,u,answer] of [[60,6,false,false],[60,7,false,true],[6072,6,true,false],[59,7,false,false]]) {
 if(adaptive(h,t,u)[0]!==answer)throw Error([h,t,u]);
}
for(const [r,h] of [[1,12],[1,33],[3,60],[3,165]])console.log(checked(r,h));
```

## Three archive inputs

- [+100 quartet and repunit handoff](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/prime_quartet_27_41_marked_1009_repunit_20261208.md): solve threshold requirements in exponent classes before trying to combine them. Here only the first and fifth cells can share addresses, and their intersection is computed exactly.
- [Elliptic torsion sheet circuits](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/bsd_fair_torsion_sheet_circuits_20261203/README.md): three marked projective anchors can recover an action, while a coarser count loses the actual matrices. Here the target is explicitly the nine cycle profiles, not a projective matrix or its linear lift.
- [A203069 sharp displacement window](https://github.com/eliottcassidy2000/math/blob/cdb5875f98a429e9726155470070e12c37f3079b/05-knowledge/results/a203069-sharp-window-and-isolated-prime-displacements.md): the finite-state proof retains queried tests for overlapping windows. Here adaptive probes instead retain used-degree capacities; omitting that state grants illegal rereads at finite cap.
