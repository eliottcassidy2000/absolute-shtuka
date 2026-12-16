# Four bases suffice for the Eisenstein projective-jet height

The [57-pair effective search bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/759a67778d1dc9a1fcbebdb97f4968c100767840/sources/three-point-eisenstein-projective-jets-effective-sharp-height.md) reduces the 7/349 matrix-height problem to small Eisenstein basis parameters. Its exact lower envelope leaves **four** bases, and no three fixed pairs suffice over the full angular sector. This concerns a determinant-N projective basis, not the [single rational witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4aa9e28428345b0f33bf736247b19905d629fe25/sources/bombieri-lang-eisenstein-marked-rational-height-exact-two-shells.md) or the pinned affine coefficient. The projective basis can genuinely need a norm-13 parameter even when one short rational witness only needs norm 1 or 3.

Rotate the ideal generator by a unit to A+Bω, with A>0 and 0≤B≤A, and put r=B/A. A unit does not change the ideal. The table gives exact optimal max-entry height H, with parameter pairs in the basis 1,ω.

| r range | H/A | basis parameter pair |
|:--|:--|:--|
| 0 to 1/2 | 1+r | 1, 1+ω |
| 1/2 to 6/11 | 5−7r | 1, 3−ω |
| 6/11 to 5/9 | −1+4r | 1, 3−ω |
| 5/9 to 5/8 | 4−5r | 1, 2−ω |
| 5/8 to 2/3 | −1+3r | 1, 2−ω |
| 2/3 to 3/4 | 3−3r | 1, 1−ω |
| 3/4 to 1 | r | 1, 1−ω |

At shared endpoints either adjacent row works. The norm-13 and norm-7 bands are not numerical artifacts. The original marked ideals visit them, for example at depth pairs (3,11) and (1,7) respectively. The normalized sharp bounds improve on the determinant lower bound:
```
(3/sqrt(13)) sqrt(N) <= H <= sqrt(3N).
```
The lower extremal phase is r=3/4 and the upper is r=1/2. On each table segment H/sqrt(N) is a positive linear functional on a complex unit arc, hence concave as a function of argument; the minimum is at a breakpoint. The lower bound follows by substitution, and the upper bound follows from the original two-unit argument. Both constants are sharp along unbounded depths by density of the 7-generator angles, also proved in the original bank note.

## Why the finite comparison proves the angular result

For pair parameter a+bω, multiplication by A+Bω and the map from the original jet proof give the two matrix entries
```
b A + (a−b) B,   (a−2b) A + (b−2a) B.
```
Divide by A. The height of a pair is the maximum of its eight signed affine functions of r. Norm ≤21 suffices by the referenced proof and bound; the brute-force integer box −6…6 contains that disk since a²−ab+b² ≥ 3a²/4 and also ≥3b²/4. The 57 pairs use just 102 different signed lines. Their intersections cut [0,1] into 66 elementary intervals, on which every pairwise ordering is constant. The code compares exact rational midpoints; by continuity it also covers each break. At r=8/15,3/5,7/8 the three nonunit bank pairs win uniquely (up to swapping and signs). At 1/4 all three of those fail to minimize. This proves the four-pair minimum, even if a competing menu used pairs not in the 57: any height-minimizing pair must already be in the norm disk.

```js
const R=[],P=[];
for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++)if((a>0||!a&&b>0)&&a*a-a*b+b*b<=21)R.push([a,b]);
for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)
  if(Math.abs(R[i][0]*R[j][1]-R[j][0]*R[i][1])===1)P.push([R[i],R[j]]);
const forms=([a,b])=>[[b,a-b],[a-2*b,b-2*a],[-b,b-a],[2*b-a,2*a-b]];
const F=P.map(pair=>pair.flatMap(forms)),lines=[...new Set(F.flat().map(String))].map(s=>s.split(",").map(Number));
const G=(a,b)=>b?G(b,a%b):Math.abs(a);
const T=new Map([["0/1",[0,1]],["1/1",[1,1]]]);
for(const [a,b] of lines)for(const [c,d] of lines){
  let n=c-a,m=b-d;if(m<0){n=-n;m=-m}
  if(n>0&&n<m){const g=G(n,m);T.set(n/g+"/"+m/g,[n/g,m/g]);}
}
const S=[...T.values()].sort(([a,b],[c,d])=>a*d-b*c);
const C=[[[1,0],[1,1]],[[1,0],[3,-1]],[[1,0],[2,-1]],[[1,0],[1,-1]]].map(pair=>pair.flatMap(forms));
const H=(L,x,y)=>Math.max(...L.map(([a,b])=>a*y+b*x));
const B=[[1,1,1,2,0],[5,-7,6,11,1],[-1,4,5,9,1],[4,-5,5,8,2],[-1,3,2,3,2],[3,-3,3,4,3],[0,1,1,1,3]];
for(let k=0;k<S.length-1;k++){
 let [a,b]=S[k],[c,d]=S[k+1],x=a*d+c*b,y=2*b*d;
 let [u,v,,,i]=B.find(([,,n,m])=>x*m<n*y);
 let want=u*y+v*x;
 if(H(C[i],x,y)!==want||Math.min(...F.map(L=>H(L,x,y)))!==want)throw Error(k);
}
for(const [x,y] of [[1,4],[8,15],[3,5],[7,8]]){
 let min=Math.min(...F.map(L=>H(L,x,y)));
 console.log(x,y,P.filter((_,i)=>H(F[i],x,y)===min));
}
console.log({lines:lines.length,pairs:P.length,cells:S.length-1});
```

As a deobfuscation lesson, an effective finite lift menu can hide internal chambers: a single-vector height, a two-vector lattice height, and a pinned affine height are different invariants. No global absolute-shtuka height theorem is asserted.
