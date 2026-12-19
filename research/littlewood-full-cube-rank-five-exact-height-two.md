# The rank-five two-sided full cube has exact minimum height two

For the complete graph on 31 named axes, the rank-five all-prime integral projection has **minimum entry height 2**, even among unrestricted integer projections. The symmetric-sign construction gave height 3; the point here is that allowing signed entries in *both* color banks lowers it. The [Walsh rank test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cb442870066d75981445d897c4f50bef74d9a091/research/weil-full-cube-height-walsh-rank-lower-bound.md) rules out height 1, because 1+binom(6,2)=16<32. The sign selection below was found by search, but the result is a finite certificate that can be checked without that search.

The first list consists of the columns of A, written as vectors; the second list consists of the rows of B. Both banks enumerate all nonzero binary supports. Their support pairing differs by the disjoint swaps (2,6), (1,3), (4,5), (7,15), (8,24), where the first coordinate is the low bit. They satisfy AB=I₅ over the integers. Thus P=BA is an integral idempotent of rank five. Every pair of distinct supports has a unit minor in each bank, regardless of signs. The split injections B and Aᵗ therefore preserve all primal and dual graph marks at every prime. All entries of P lie in [−2,2], as the exact checks below show.

```js
const parse = s => s.split(" ").map(t=>[...t].map(c=>c==="+"?1:c==="-"?-1:0));
const A=parse("+0000 0-000 +-000 00+00 -0+00 0-+00 --+00 000-0 +00+0 0-0-0 -+0+0 00-+0 -0+-0 0---0 -+-+0 0000- +000- 0+00+ -+00- 00+0- -0+0- 0-+0+ +--0+ 000+- -00-- 0+0+- +-0-+ 00--+ +0-++ 0---+ +-+-+");
const B=parse("++000 0++00 +0000 -0-00 00-00 0-000 -+--0 000-- +00-0 0-0-0 +-0+0 00-+0 +0++0 0--+0 ---00 0000+ -000- 0+00+ +-00- 00-0+ +0+0- 0-+0- +--0- 000+0 -00++ 0-0-- +-0+- 00--- -0+++ 0++-+ ---++");
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const supp=v=>v.reduce((s,x,i)=>s+(x!==0?1<<i:0),0);
for (const X of [A,B]) {
  if (X.length!==31 || new Set(X.map(supp)).size!==31 || X.some(v=>!supp(v))) throw Error("palette");
}
for(let i=0;i<5;i++)for(let j=0;j<5;j++){
  if(dot(A.map(x=>x[i]),B.map(y=>y[j]))!==+(i===j))throw Error("pairing");
}
const H=Math.max(...B.flatMap(b=>A.map(a=>Math.abs(dot(a,b)))));
if(H!==2)throw Error("height");
```

This narrows the small-rank height question for a specific coordinate comparison model. It is independent of global absolute-shtuka descent or the Collatz dictionary.
