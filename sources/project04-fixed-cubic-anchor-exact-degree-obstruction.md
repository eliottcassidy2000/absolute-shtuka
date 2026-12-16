# Exact single-witness degree obstruction after one cubic trace is fixed

The [cubic line screen](https://github.com/eliottcassidy2000/absolute-shtuka/blob/56f87565fb90c127d6b97ce08947aa384235f022/sources/project04-two-trace-height-cubic-line-screen.md) finds two short shared traces by choosing the first row. Here an earlier choice pins the first row to v=(A,1,0), with integer A≥1. With a budget H on the second row, let M=(A+1)H, and assume A≤2H+1. The **exact** number of permissible kernel directions is
```
N(A,H) = 2 + 2 sum_{c=1}^H #{1≤m≤M : gcd(c,m)=1}.
```
Over Q, the first projection being nonzero of degree less than N guarantees a second row of height at most H that recovers both clearing factors. Conversely one **primitive polynomial witness of degree exactly N** defeats every such second row. It can defeat them through spurious numerator factors with no poles, or through genuinely missed poles with no common numerator factor. This is sharp for a fixed first row, not a lower bound when the first row can also change.

## Count the actual second-row directions

A second row w=(a,b,c) with |a|,|b|,|c|≤H gives normal (c,−Ac,Ab−a). As b varies, the integer intervals [Ab−H,Ab+H] fill [−M,M] because A≤2H+1. For c>0, primitive normalization gives the coprime pairs (c,m) in this rectangle. Signs c<0 are projectively redundant, m=0 contributes one direction, and c=0 contributes one more. Nonprimitive second rows do not enlarge the menu because dividing their gcd only lowers height and preserves their normal. This is the fixed-label analogue of the [atlas's named secant grid](https://github.com/eliottcassidy2000/abstract-structures/blob/e7344e4e18dd2bf4f03c1f0dc48159f62893d385/translations/absolute-shtuka/project04-critical-poles-fixed-line-occupancy-moments.md). The replay checks all 224 small (A,H) pairs through H=14 by direct enumeration.

Let P be a primitive polynomial coordinate vector. Every bad normal must appear at a distinct root of v·P: each root gives only one direction, since the coordinates have gcd 1. So fewer than N distinct roots cannot exhaust the menu. The sign and multiplicities of existing scalar clearing factors do not change this argument: if the projected primitive coordinates have gcd 1, both sides are recovered by the signed-ideal rule.

## A single interpolated witness attains the count

Enumerate the N directions as (cᵢ,−Acᵢ,mᵢ), including the two axial cases. Take distinct rational parameters tᵢ and F(T)=∏(T−tᵢ). Choose polynomials R,S of degree <N with R(tᵢ)=cᵢ and S(tᵢ)=mᵢ by interpolation. Set
```
P=(R, F−AR, S).
```
Its degree is N and its first projection is F. Any common factor of P divides F, but at each root of F the vector has the prescribed nonzero direction, so P is primitive. For each permissible second row, one tᵢ makes both projected polynomials vanish. Taking the witness to be P itself makes that root a spurious common numerator factor; taking P/F instead makes it a genuine missing simple pole. The same construction gives the exact menu-size threshold for any nonempty finite sub-menu of normals, for example after imposing local conditions on the second row.

Finally N=Θ((A+1)H²) uniformly in the displayed range: the union bound over common divisors costs at most 3/4 of the positive rectangle. Thus pinning a unit-sized anchor gives a square-root threshold in the first projection degree, whereas choosing A at the eventual height budget yields the cubic threshold. In the equal-height small cases A=H=1,2,3, the exact obstruction degrees are 6,20,54.

```js
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function formula(A,H){let N=2;for(let c=1;c<=H;c++)for(let m=1;m<=(A+1)*H;m++)if(gcd(c,m)===1)N+=2;return N;}
function replay(A,H){
 const S=new Set;
 for(let a=-H;a<=H;a++)for(let b=-H;b<=H;b++)for(let c=-H;c<=H;c++){
  const m=A*b-a,d=gcd(c,m);if(!d)continue;
  const sign=c<0||(c===0&&m<0)?-1:1;
  S.add(sign*c/d+','+sign*m/d);
 }return S.size;
}
for(let H=1;H<=14;H++)for(let A=1;A<=2*H+1;A++)
 if(formula(A,H)!==replay(A,H))throw Error([A,H]);
if([1,2,3].map(H=>formula(H,H)).join()!=='6,20,54')throw Error('examples');
```

This isolates the cost of a named first row in a finite coefficient chart. It does not bound the chart height or the absolute shtuka.
