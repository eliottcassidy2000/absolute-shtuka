# Tall pinned cubic trace: the last two menu collisions

The [fixed cubic trace obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09182267ac882c33939916017ef2e9a097a9cf37/sources/project04-fixed-cubic-anchor-exact-degree-obstruction.md) counts the exact menu when the pinned first row is (A,1,0) and A≤2H+1. When A is much larger, the numerator intervals separate. This note gives the exact terminal regime, including two isolated losses of four directions. As in the fixed-row theorem, the menu size is the exact universal obstruction degree for the first nonzero projection; this is not a bound for choosing both rows freely.

For H≥2, put
```
L=2H²−2H+1,    U=2H²−H,
T(H)=1+Σ_{d=1}^H μ(d) floor(H/d)(2 floor(H/d)+1)^2.
```
For **every A≥L**, the menu size equals T(H), except at **A=L or A=U**, where it is T(H)−4. In particular saturation is not monotone: for H=3 the sequence at A=13,14,15,16 is 126,130,126,130. At H=1 the degrees are 6,8,10 at A=1,2,3, and stay 10 thereafter. Uniformly at every A≥1, H≥1, the size is of order H² min(A+1,H) (up to absolute constants).

## Exact last collision positions

A second row (a,b,c) of height ≤H gives the projective direction [c:Ab−a] on the normal line. Count the axial point c=0 once, and represent other rows by c>0 with gcd(a,b,c)=1. This primitive normalization does not shrink the menu. The count of those primitive triples is exactly T(H)−1 by Möbius inversion. If no two triples collide it is the output count.

Two such directions can agree only if
```
A(bc′−b′c)=ac′−a′c.
```
When bc′−b′c=0 the equation makes the triples proportional, hence identical by primitive normalization. When c=c′, a collision needs A≤2H, which is below L. For distinct c,c′, |ac′−a′c|≤H(c+c′). In the entire A≥L range this forces {c,c′}={H,H−1} and |bc′−b′c|=1. Take c=H, c′=H−1 and positive determinant. Writing a=H−u,a′=−H+v with u,v≥0 yields
```
U−A=(H−1)u+Hv.
```
Here 0≤U−A≤H−1. The only solutions are u=v=0 or u=1,v=0. They give exactly A=U and A=L. For either such A the determinant equation has precisely two solutions in the box, (b,b′)=(-1,-1) and (H−1,H−2). Negating both numerators gives the two pairs with the opposite determinant. These are four disjoint double fibers: their c=H numerators are the two opposite pairs ±(A+a), ±(A(H−1)−a), with different nonzero magnitudes since A>2H. There is no third possible denominator, and within one denominator the numerator determines a,b because A>2H. Thus exactly four directions are lost.

## Why the order saturates around A≈H, long before the last alias

For A≤2H+1, the pinned-row count uses dense intervals and gives order (A+1)H². For A>2H+1 all intervals are disjoint. For each b and 1≤c≤H, the a interval has at least two complete residue periods modulo c, and therefore at least 2φ(c) choices making Ab−a coprime to c. The corresponding fractions are reduced and distinct because the numerator determines b,a and the denominator is reduced. This gives a lower bound of order (2H+1)Σ_(c≤H)φ(c)=Θ(H³); the number of raw rows is the matching upper bound. The exact final cap also satisfies T(H)=4H³/ζ(3)+O(H²) directly by inserting floor(H/d)=H/d+O(1) into the Möbius sum.

The four losses are labeled double fibers, not an error in the height exponent. They are another instance of the [named secant occupancy](https://github.com/eliottcassidy2000/abstract-structures/blob/e7344e4e18dd2bf4f03c1f0dc48159f62893d385/translations/absolute-shtuka/project04-critical-poles-fixed-line-occupancy-moments.md) phenomenon: local or exact budgets need actual directions, not the rectangular count of row choices.

## Replay

```js
const checked=(()=>{
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function hash(A,H){
 const D=new Map;
 for(let c=1;c<=H;c++)for(let b=-H;b<=H;b++)for(let a=-H;a<=H;a++)if(gcd(gcd(a,b),c)===1){
  const m=A*b-a,r=gcd(c,m),s=[c/r,m/r].join(":");
  D.set(s,(D.get(s)??0)+1);
 }
 return [D.size+1,[...D.values()].filter(v=>v>1)];
}
function cap(H){
 let s=1;for(let c=1;c<=H;c++)for(let b=-H;b<=H;b++)for(let a=-H;a<=H;a++)if(gcd(gcd(a,b),c)===1)s++;
 return s;
}
let n=0;
for(let H=2;H<=24;H++){
 const T=cap(H),L=2*H*H-2*H+1,U=2*H*H-H;
 for(let A=L;A<=U+3;A++){
  const [x,v]=hash(A,H),special=A===L||A===U;
  if(x!==T-(special?4:0)||v.length!==(special?4:0)||v.some(x=>x!==2))throw Error([H,A,x,v]);
  n++;
 }
}
return n;
})();
if(checked!==368)throw Error(checked);
```
