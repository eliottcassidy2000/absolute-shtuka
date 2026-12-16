# Exact pattern complexity for the 7/349 rational-height shell

The [pair-lag law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/04f6662e0051d89630f0b9b7c58ab2577fb15d0c/sources/bombieri-lang-eisenstein-winning-shell-lag-correlations.md) is the two-point projection of a single marked phase. Here is the exact number of joint win/loss patterns on **any** finite set of distinct integer depth lags. Let n be the number of lags, and let g count gaps longer than β among their rotated start angles, where the circle has length π/3 and β=arg(4+ω)=arctan(√3/7). The count is **2n** if g=0 and **2n−g+1** otherwise. Every nonempty pattern identifies one connected phase interval, up to its endpoints. The empty pattern identifies g intervals, or is impossible when g=0.

## Why only the all-loss word can merge cells

Write ω²+ω+1=0 with positive imaginary part. The two rail phases are the arguments of U=3+ω and V=17−3ω. A lag (a,b) translates the winning arc (0,β) by minus the argument of U^a V^b on the rotation circle. All 2n endpoints are distinct: if any two coincide, a product U^d V^e (4+ω)^f, with f∈{−1,0,1}, has argument in (π/3)Z. Dividing by its conjugate makes a root of unity. Comparing valuations at the chosen primes over 7,349,13 forces d=e=f=0, since these three generators have norms 7,349,13 and at each the conjugate is a unit. This also rules out equality of a gap with β.

Each endpoint switches just one bit; the open-arc convention gives the boundary the same word as the neighboring cell on the zero side for that bit. Thus there are 2n cells and no exceptional extra words. If two cells share any nonempty word, use one common winning arc to join their phases by a segment of length strictly less than β. No absent bit can turn on and back off on this segment: that would require crossing its whole interval of length β. No common winning bit turns off, either, because equal-length arcs of length <π/6 intersect the chosen winning arc in one interval. Therefore the two cells coincide. The union of all winning arcs misses one component for each gap longer than β; all missed components carry the same zero word. Finally, along either marginal rail the starting phase is dense, so every cell word actually occurs at nonnegative starting depths, after shifting large enough for any negative lag. All statements concern the strict rational-height shell, not the four-basis projective matrix or the pinned coefficient.

## Sharp coverage window

For an A×B rectangle of consecutive 7- and 349-depth lags, the minimal rectangles that guarantee at least one win are precisely **(10,1), (3,2), (2,5), (1,7)**, ordered by coordinate-wise inclusion. So on the single rails the longest losing streaks are nine and six, respectively, while a 3×2 mixed window always has a win. In that six-slot window there are exactly twelve patterns, all nonempty. An exact replay needs only the four minimal passing rectangles and the three maximal failing rectangles (9,1), (2,4), (1,6); all other comparisons follow by monotonicity. Sort represented angles after multiplying by a unit into 0≤y<x in coordinates x+yω. In that sector the slope y/x orders angles, and an angular difference exceeds β exactly when 4y>x. Reflection of all starts from positive to negative lag does not change the circular gap multiset.

This sharp coverage result differs from a mere warning about marginal independence, as in the [mixed-radix angular mask](https://github.com/eliottcassidy2000/abstract-structures/blob/main/staircase-moments/mixed-radix-tilt-subgroups-and-correlated-probe-failure.md). It gives a worst-case window using the exact coordinates, not just asymptotic density. It also preserves the archive's [distinction between marked height scales](https://github.com/eliottcassidy2000/abstract-structures/blob/1850b18f18c5f22a023d99d59512fd38980b10b1/concepts/shared-height/seven-clock-integral-rational-and-literal-source-height-scales.md).

```js
const one=[1n,0n], unit=[1n,1n], U=[3n,1n], V=[17n,-3n];
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d];
const conj=([a,b])=>[a-b,-b];
const sector=z=>{for(let j=0;j<6;j++,z=mul(z,unit))if(z[1]>=0n&&z[1]<z[0])return z;throw Error("sector");};
function phase(A,B){
 let a=one;const L=[];
 for(let i=0;i<A;i++,a=mul(a,U)){
  let b=one;
  for(let j=0;j<B;j++,b=mul(b,V))L.push(sector(mul(a,b)));
 }
 L.sort(([a,b],[c,d])=>b*c<d*a?-1:b*c>d*a?1:0);
 let g=0;
 L.forEach((z,i)=>{
  const next=i+1<L.length?L[i+1]:mul(unit,L[0]);
  const [x,y]=mul(next,conj(z));
  if(4n*y>=x)g++;
 });
 return [g,g===0?2*A*B:2*A*B-g+1];
}
const tests=[[10,1,0,20],[3,2,0,12],[2,5,0,20],[1,7,0,14],
             [9,1,1,18],[2,4,1,16],[1,6,1,12]];
for(const [a,b,g,n] of tests)
 if(phase(a,b).join()!==[g,n].join())throw Error("coverage frontier");
```
