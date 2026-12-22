# Seventeen exact-budget companion matrices at depth four

Use [the disjoint nine-cycle benchmark](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c488600d38df41ae84d5f072e815ab6769e368da/research/shannon-project03-exact-disjoint-nine-cycle-fourth-depth-minimum.md) and [the seven-cycle census method](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fbcbf5f0c569a48a9770e5511efb5863d8d186b5/research/euler-project03-exact-optimal-constant-radix-family.md). Use eight rows b e_i−e_(i+1) and one terminal row, positive determinant P^4. At the optimal P and B there are exactly 17 radices, with exactly one terminal row per radix. The determinant dominates no more than b^8(B−8b), increasing then decreasing about B/9: its integer superlevel interval has 652,037 points. At each carry there are at most four possibilities because the per-sign budget is less than 2b. The code checks both signed budgets, including the terminal carry. Every positive budget is tight; choose the radix that maximizes negative slack if that secondary goal matters.

Radix and negative slack:
```
6887475035000 1704504400205
6887475039173 302983367241
6887475040195 345487193599
6887475041677 1289951301805
6887475048269 1585961423001
6887475051323 1640016831617
6887475051429 245622512185
6887475075912 7439818744
6887475126434 672140564797
6887475573855 1875155281597
6887475577181 62514379981
6887475636625 574155518737
6887475657352 603171670666
6887475663232 1882846397806
6887475669477 370102280873
6887475673597 111701021161
6887475685999 20740432891
```

Independent integer replay:
```js
const P=76848453272142893668147220461n, N=P**4n, B=61987278240029n;
const lo=6887475033985n, hi=6887475686021n;
const cap=b=>b**8n*(B-8n*b);
if(cap(lo-1n)>=N||cap(lo)<N||cap(hi)<N||cap(hi+1n)>=N)throw Error("bounds");
const out=[];
for(let b=lo;b<=hi;b++){
 const L=B-8n*b;
 if(L>=2n*b)throw Error("digit bound");
 function walk(v,i,pos,neg){
  if(i===8){
   const pp=pos+(v>0n?v:0n), nn=neg+(v<0n?-v:0n);
   if(pp<=L&&nn<=L)out.push([b,pp,nn,L]);
   return;
  }
  const r=((v%b)+b)%b;
  for(let k=-2n;k<=1n;k++){
   const d=r+k*b, pp=pos+(d>0n?d:0n), nn=neg+(d<0n?-d:0n);
   if(pp<=L&&nn<=L)walk((v-d)/b,i+1,pp,nn);
  }
 }
 walk(N,0,0n,0n);
}
if(out.length!==17||new Set(out.map(x=>String(x[0]))).size!==17)throw Error("census");
console.log(out.map(x=>x.map(String)));
```

Archive operations: [Hofstadter signed radix return horizons](https://github.com/eliottcassidy2000/math/commit/6f0682edde8a750d8069b3aa73b1a93755f5a6a8) suggest separating the allowable base interval from the actual digit carries; [marked cubic carry smoothing](https://github.com/eliottcassidy2000/math/commit/6ab4afe05975f373fb627694dbb30598c732b361) suggests retaining exact integer endpoint inequalities; [negative ternary digits and one-apex growth](https://github.com/eliottcassidy2000/math/commit/475b6d1eefb5030ac35c89ddfc316b73f11ad351) suggests maximizing spare capacity on only the weaker sign. This classifies only the displayed companion form, not shared paths or the global shtuka.
