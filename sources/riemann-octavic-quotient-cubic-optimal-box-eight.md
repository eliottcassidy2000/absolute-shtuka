# The octavic quotient cubic has optimal Möbius box eight

The [W-address has an optimal split cubic with box four](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f15b29cf16bb8dae0d6504cc5b4f6cdf5a37b21/sources/octavic-return-cubic-optimal-mobius-coefficient-box-20261216.md). For the **different** reciprocal quotient beta=W+2/W, the [natural cubic](https://github.com/eliottcassidy2000/absolute-shtuka/blob/70cd0f835dd65ceb5f499af53fd1f33c1d04b4f1/sources/riemann-octavic-common-exponent-dyadic-ramification-gate.md) starts with coefficient norm 72. Its optimal primitive integral coefficient norm among rational Möbius transforms of its marked divisor is **8**:
```
    U = (2 beta−2)/(2 beta−9),
    G(U) = (U−1)(7U²+4U−4) = 7U³−3U²−8U+4.
```
The marked divisor is {infinity, 9/2, +sqrt(8), −sqrt(8)}. This bound keeps the same arithmetic slope and does not assert a better final height estimate than the box-four W route.

## Why the box cannot be seven

Only one of the two rational marked points can become infinity under a rational map; the conjugate pair cannot map there. For a finite rational marked point r and a finite conjugate pair with center m and half-separation s, the quantity ((r−m)/s)^2 is unchanged by rational affine changes. If the original infinity stays at infinity this invariant is 81/32. If instead r=9/2 moves to infinity, apply 1/(beta−r) first: the old infinity goes to zero, and the center and half-separation become −r/(r²−8) and ±sqrt(8)/(r²−8). The same invariant is again 81/32. Every rational Möbius map placing either rational mark at infinity is one of those maps followed by a rational affine change.

For a candidate primitive cubic with rational root p/q and irreducible quadratic factor aU²+bU+c, the necessary invariant is the integer test
```
    32 (2 a p + b q)^2 = 81 q² (b²−4ac).
```
The rational root theorem and exact synthetic division give the complete small-box check below. At norm eight there are just the displayed example and its reflection U↦−U, up to overall sign. The explicit U certifies attainment, so no converse classification of the invariant is needed for the lower bound.

## The radical slope is unchanged

There are two useful marked identities, with J(U)=7U²+4U−4:
```
    U−1 = 7/(2 beta−9),
    J(U) = 28 (beta²−8)/(2 beta−9)^2.
```
Away from S and the primes over 2 and 7, poles of U are even, since zeros of 2 beta−9 are even on the original X,Y chart. Zeros of U−1 are exactly poles of beta and have sizes at least M_N=2N/gcd(N,8) in the generic common-exponent branch. Zeros of J(U) are even by the displayed identity and beta²−8=(W−2/W)^2. Apply the same [original degree-three height premise](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M03121.lean#L19-L26) with box 8. For the nonvanishing finite-address case the upper radical contribution is
```
    (3/2+1/M_N) h_1(U) + W(S)
      + d (log 14 + log(2)/M_N + (1/2)log 15),
```
since U−1 has coefficient sum 2 and J has sum 15. Exact branch points have bounded beta directly and are not put through the radical of a zero. Both inverse and forward rational linear maps have projective coefficient-norm bound 11, so switching between U and beta costs at most d log 11 in either direction. The slope subtraction retains at most 36/5 on W(S). The smaller box changes the field constant in the premise, not the coefficient of W(S). This is an arithmetic height-chart analysis, not a Lean build or a global shtuka construction.

## Exact finite certificate

~~~js
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const div=n=>Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0);
function scan(H){
 const D=Array.from({length:H+1},(_,i)=>div(i)), out=[];
 for(let A=1;A<=H;A++)for(let B=-H;B<=H;B++)
 for(let C=-H;C<=H;C++)for(let E=-H;E<=H;E++){
  if(gcd(gcd(A,B),gcd(C,E))!==1)continue;
  const roots=E?D[A].flatMap(q=>D[Math.abs(E)].flatMap(p=>gcd(p,q)>1?[]:[[p,q],[-p,q]])):[[0,1]];
  for(const [p,q] of roots){
   if(A*p*p*p+B*p*p*q+C*p*q*q+E*q*q*q!==0)continue;
   const a=A/q,b=(B+p*a)/q,c=(C+p*b)/q, disc=b*b-4*a*c;
   if(disc<=0||Math.floor(Math.sqrt(disc))**2===disc)continue;
   if(32*(2*a*p+b*q)**2===81*q*q*disc)out.push([A,B,C,E]);
  }
 }
 return out;
}
if(scan(7).length)throw Error("smaller box");
if(JSON.stringify(scan(8))!==JSON.stringify([[7,-3,-8,4],[7,3,-8,-4]]))throw Error("box 8");
~~~
