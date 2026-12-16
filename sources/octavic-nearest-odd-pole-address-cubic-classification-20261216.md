# The octavic fixed-level winner in every totally real cubic field

Extend the [rational and real quadratic nearest-address theorem](https://github.com/eliottcassidy2000/math/blob/51e3199f22c46c95b0eaa54218207edb2e78f888/research/octavic-nearest-odd-pole-address-and-golden-trace.md). Keep its admissible numerator γ=q(β+1), with q=ℓ^n for an odd rational prime ℓ, γ integral and a unit at all places over ℓ, and γ−1 a unit over 2. At sufficiently large n the winners over a totally real cubic K are:

| K | Winning numerator (any roots lying in K) | Leading gap in units a/(3q) |
|---|---|---:|
| discriminant 49 | root of x³−5x²+6x−1 | 5 |
| discriminant 81 | root of x³−3x²+1 | 3+abs(negative root)/a |
| every other K | 2 | 6 |

The two exceptional fields are the real cubic subfields of the 7th and 9th cyclotomic fields. The second gap constant is approximately 5.87729. Thus the first genuinely new feature at degree three is that a mixed-sign numerator can win. The classification is about the fixed-level reciprocal chart, not about the generic Diophantine bound.

## Finite coefficient box and exact comparisons

Use the signed linear cost from the quadratic theorem, in units a/3: positive roots cost x, negative roots cost −kx, where k=(1−a)/a. From the displayed radical there, direct squaring gives 22/5<k<441/100. For checking these rational bounds one may use k+1=sqrt(22(2sqrt(11)+8))/2. A competitor to γ=2 must have cost at most six. Its three conjugates therefore have sum of absolute values at most six. The coefficients (t,s,n) of x³−tx²+sx−n satisfy |t|≤6, |s|≤12, |n|≤8, by the elementary symmetric bounds on three nonnegative magnitudes with sum at most six. The norm n is nonzero. The dyadic unit condition is exactly that the polynomial evaluated at 1 is odd. Rational numerators are ordinary integers, and 2 beats all others in that case. A nonrational numerator has degree three and so its polynomial must be irreducible.

The replay certifies the following entire shortlist, bracketing each root to a thousandth by Sturm variations. A polynomial with a root outside [−6,6] is discarded. Interval lower bounds use 22/5 for the negative slope, so no genuine competitor is discarded.

    (t,s,n)          polynomial discriminant
    (3,0,−1)          81
    (4,3,−1)          49
    (5,6,1)           49
    (6,5,1)           49
    (6,7,1)          257
    (6,8,2)          148
    (6,9,1)           81
    (6,9,3)           81

All trace-six entries have positive roots and merely tie γ=2 at first order. Strict positive-side convexity and Jensen then put them strictly behind 2 for sufficiently large n. In the field of discriminant 49 the mixed-sign candidate has cost above 5.27 already from its bracket, so the positive trace-five root wins. In the field of discriminant 81 the trace-three candidate beats 6 since its negative root lies between −0.54 and −0.53, and its cost is 3+(k+1) times the negative magnitude. Both winning polynomials have norm ±1 and value ±1 at x=1, so neither depends on the choice of ℓ. Their fields can also be identified by taking respectively γ=2+2cos(2π/7) and γ=1+2cos(2π/9): substitution gives the displayed polynomials. They are distinct (7 and 3 respectively ramify in the two degree-three real cyclotomic fields). The mixed-sign degree-49-discriminant entry also lies in the 7th cyclotomic real field: its roots are 1 minus the conjugates of 2cos(2π/7). For an explicit root, use 1+2cos(2π/7)+2cos(4π/7)+1 = 1−2cos(6π/7); the conjugates of 2cos(2π/7) have polynomial x³+x²−2x−1, and substituting x=1−γ gives x³−4x²+3x+1 in γ. No identification of the trace-six entries is needed.

The eventual optimizer step is justified exactly as in the parent theorem: an O(1/q) gap confines the numerator to a fixed finite lattice set, and all strict leading-cost differences persist there. For the trace-six ties strict convexity decides without a numerical Taylor comparison.

## Integer replay

For a cubic with positive discriminant, a Sturm list up to positive integer factors is f, f′, 2(t²−3s)x+9n−ts, 1. The linear term comes from division by f′, and the last sign is positive because the discriminant is positive.

```js

const out=[];
for(let t=-6;t<=6;t++)for(let s=-12;s<=12;s++)for(let n=-8;n<=8;n++){
 if(!n||(1-t+s-n)%2===0)continue;
 const D=t*t*s*s-4*s**3-4*t**3*n-27*n*n+18*t*s*n;
 if(D<=0||Array.from({length:17},(_,i)=>i-8).some(x=>x!==0 && n%x===0 && x**3-t*x*x+s*x-n===0))continue;
 const M=1000;
 const f=j=>j**3-t*M*j*j+s*M*M*j-n*M**3;
 const v=j=>{
  const p=[f(j),3*j*j-2*t*j*M+s*M*M,2*(t*t-3*s)*j+(9*n-t*s)*M,1].filter(x=>x!==0);
  return p.slice(1).reduce((v,x,i)=>v+ +(x*p[i]<0),0);
 };
 if(v(-6000)-v(6000)!==3)continue;
 const rr=[];
 for(let j=-6000;j<6000;j++)for(let k=v(j)-v(j+1);k>0;k--)rr.push(j);
 if(rr.length!==3)throw Error("wrong root count");
 const lo=rr.reduce((a,j)=>a+(j>=0?5*j:22*(-j-1)),0);
 if(lo<=30000)out.push([t,s,n,D,rr]);
}
const expected=[[3,0,-1,81,[-533,652,2879]],[4,3,-1,49,[-25,144,280]],[5,6,1,49,[19,155,324]],[6,5,1,49,[30,64,504]],[6,7,1,257,[16,134,449]],[6,8,2,148,[32,146,421]],[6,9,1,81,[12,234,353]],[6,9,3,81,[46,165,387]]];
if(JSON.stringify(out.map(x=>x.slice(0,4)))!==JSON.stringify(expected.map(x=>x.slice(0,4))))throw Error(JSON.stringify(out));
console.log(out);

```
