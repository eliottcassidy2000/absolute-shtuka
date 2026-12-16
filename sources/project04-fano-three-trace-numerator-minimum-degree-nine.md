# Project 04: the binary three-trace obstruction starts at degree nine

In the [signed clearing-ideal model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8454cefdcc39b000a27dade0e2b92bd3b51a149e/sources/project04-finite-field-signed-ideal-primitive-obstruction.md), let V be the span of the three coordinates of a primitive polynomial vector over F_2, with polynomial denominator 1. Two input-selected linear probes fail exactly if all seven two-dimensional subspaces of V have nontrivial gcd. This asks for the degree of the entire vector, before selecting the first probe. It is distinct from the [threshold for a fixed first read](https://github.com/eliottcassidy2000/abstract-structures/blob/62716c9c4d075d00ff4f95ecc5cdb3ed88cc989c/translations/absolute-shtuka/project04-first-full-pole-trace-sharp-numerator-degree-threshold.md).

**Exact threshold: 9.** The three coordinates must be linearly independent, or two recover their gcd. The seven nonzero elements of V are the points of the Fano plane, and its seven two-dimensional subspaces give its lines. If all seven line gcds are nontrivial, pick one monic irreducible f_L from each. These factors are distinct: two different lines span V, so a repeated factor would divide all of V, contradicting primitivity. With w_L=deg(f_L) and B=sum_L w_L, each point-polynomial is divisible by the product of the three factors on its incident lines. Their degree sum s_P is no larger than the original coordinate degree D.

The degrees of the seven cheapest distinct binary irreducibles are 1,1,2,3,3,4,4, so B>=18. Since sum_P s_P=3B, D<=8 would force B=18, and sum_P (8-s_P)=2. For each line L, Fano incidence gives sum_{P in L} s_P=B+2w_L, since every other line meets L once. The left side is at least 24-2=22. Thus every w_L>=2. But sum 18 can only be attained by taking both degree-one factors (without either, the seven cheapest distinct degrees already sum to more than 18). Contradiction. This proves degree at least nine without enumeration.

For equality use the span of three polynomials with binary coefficient masks 72,398,645 (bit i is the coefficient of T^i). Thus
- a=T^6+T^3;
- b=T^8+T^7+T^3+T^2+T;
- c=T^9+T^7+T^2+1.

The seven gcds of (a,b), (a,c), (b,c), (a+b,c), (a,c+b), (b,c+a), (a+b,c+a), in that order, have masks 2,3,13,11,7,19,25. The first two are relatively prime, so the whole vector is primitive. Every two independent probes see a common factor anyway. The seven masks are actual divisors, and this example has no ground poles to certify.

**Classification at equality (exact replay).** The only two spans at degree nine have descending-pivot reduced bases (72,398,645) and (90,429,527), written in increasing order of degree. They are exchanged by T↦T+1. These are spans, not just two choices of coordinate basis. This extra classification uses enumeration; the sharp threshold itself follows from incidence and the example above.

```js
const D=x=>31-Math.clz32(x);
function gcd(x,y){
 while(y){let d=D(y);while(x&&D(x)>=d)x^=y<<(D(x)-d);[x,y]=[y,x]}
 return x;
}
const N=512,M=Array.from({length:2*N},()=>new Uint16Array(2*N));
for(let a=1;a<2*N;a++)for(let b=1;b<=a;b++)M[a][b]=M[b][a]=gcd(a,b);
let pairs=0,primitive=0;const hits=[];
for(let b=2;b<N;b++){
 const p=1<<D(b);
 for(let a=1;a<p;a++){
  let g=M[a][b]; if(g===1||((b>>D(a))&1))continue;
  let e=a^b,mask=(1<<D(a))|p;pairs++;
  for(let c=N;c<2*N;c++){
   if((c&mask)||M[g][c]!==1)continue;
   primitive++;
   if(M[a][c]!==1&&M[b][c]!==1&&M[e][c]!==1&&
      M[a][c^b]!==1&&M[b][c^a]!==1&&M[e][c^a]!==1)hits.push([a,b,c]);
  }
 }
}
if(pairs!==21590||primitive!==1381760||
   JSON.stringify(hits)!=="[[72,398,645],[90,429,527]]")throw Error("census");
```

The high coefficient chooses the pivot for c. Its two lower pivot coefficients are zero; b's coefficient at a's pivot is also zero. This visits the unique reduced basis of each dimension-three span of maximum degree nine. The first gcd check and the primitive check are necessary filters; the six remaining line tests are precisely the remaining unordered two-spaces. This is a local degree bound for numerator-origin cancellation, not a bound on the height of a global chart.
