# The exact affine-mark height at every composite modulus

For composite N and least prime divisor p, the coefficient height needed to distinguish all projected affine tangent palettes is exactly **N/p**. An extremizing projective mark is precisely one with a coordinate of additive order p modulo N. There are 2p extremizers if p divides N exactly once, and 2(p−1) if p² divides N. The prime-modulus height instead remains floor(sqrt(p)). This is a sharp finite interrogation result, not a claim about the Lean angle.

The [prime-power theorem](https://github.com/eliottcassidy2000/math/blob/2415f337eb1797e2b03f29ba7135fa6ce5734ae2/research/project03-affine-projective-marks-sharp-prime-power-height.md), [least-prime 2 or 3 theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/843be8037bdfeca1b92383119cf57897d60ef32f/sources/project03-affine-mark-composite-height-even-and-ternary.md), and [two-prime theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6797f2233c3cb92315b976634b74f2fcd91deee1/sources/project03-affine-two-prime-power-moduli-sharp-height.md) leave p≥5 with k≥3 distinct prime factors. The last case closes using [Kanold's Jacobsthal bound](https://doi.org/10.1007/BF01350607), which gives a survivor in any interval of 2^r successive integers after prescribing one forbidden residue at each of r distinct primes. The arbitrary missing residues version follows by translating with CRT.

## Simultaneously avoid the bad basis choices

Let Lambda be the index-N lattice of vectors on the target line modulo N, allowing nonunit multipliers for this intermediate lattice. It contains a primitive vector modulo N. Choose a shortest nonzero sup-norm vector w, with h=||w||_infinity≤sqrt(N); it can be completed to a lattice basis (w,z). If w is primitive modulo N then h<N/p and the claim follows. Otherwise at every prime where w vanishes, z cannot vanish there. At every remaining prime at most one t residue makes z+t w vanish. Thus at most k−1 primes impose a restriction on the integer parameter t. We only need an open interval of real t-length greater than 2^(k−1), which contains that many successive integers. Swap and reflect coordinates to make w_1=h.

If h≥2p, keep the first coordinate x of z+t w in
```
|x| < N/p − N/h.
```
The determinant equation gives |y|≤|x|+N/h<N/p for the other coordinate. The t interval has length 2N(h−p)/(p h²). This decreases for h≥2p, hence is at least 2sqrt(N)/p−2. For k≥4 the latter is strictly above 2^(k−1): use N>p^k, p≥5, starting at k=4 and multiplying by at least sqrt(5) on each step before subtracting 2. For k=3 and p≥11 it is above 4; for p=5 and 7 use N≥385 and N≥1001 respectively. So the interval contains a primitive lift of *strictly* smaller height than N/p.

If h<2p, the prime divisor of both coordinates of w equals h (a proper positive multiple of a prime ≥p cannot be below 2p). Up to symmetries w is h(1,1) or h(1,0). In the diagonal case x and y differ by ±N/h, and an open x interval of length N/h makes both magnitudes less than N/h. Its t length is N/h²>p^(k−2)/2. At k≥4 this is above 2^(k−1). At k=3 it is above 4 for p≥11. At p=5 the possible h are 5,7, giving N/h²≥5·7/7=5 when h=7, or ≥7·11/5 when h=5. At p=7 the possible h are 7,11,13; the smallest bound is 7·11/13>4. Thus a primitive lift exists with height below N/p. In the axial case y is fixed at ±N/h; the interval |x|<N/p is even longer in t than N/h². That gives strict improvement unless h=p.

The axial case h=p exhibits a primitive representative with one coordinate ±N/p. Such a coordinate has additive order p, invariant under unit scaling, and forces height N/p for every representative. Thus the strict bounds in all other cases also prove necessity of the extremizer condition. For the count, if p²|N the other coordinate must be a unit and can be normalized to 1, leaving p−1 choices and two axes. If p exactly divides N the hard coordinate is nonzero modulo p and zero elsewhere; the other local direction is free among the p directions there with this coordinate nonzero. Away from p the axis is fixed, giving 2p classes. These cannot double-count a class at a composite modulus. The shared-chart distinction is the one in the [marked-lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md); here the geometric short interval and the avoidance of all unwanted primes are proved separately.

## Representative exact checks

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function check(F){const p=F[0][0],a=F[0][1];
 const N=F.reduce((v,[r,e])=>v*r**e,1),H=N/p,U=Array.from({length:N},(_,i)=>i).filter(i=>gcd(i,N)===1);
 const seen=new Uint8Array(N*N);let max=0,ext=0,k=0;
 function take(x,y,h){x=(x+N)%N;y=(y+N)%N;
  if(seen[x*N+y]||gcd(gcd(x,y),N)!==1)return;
  for(let u of U)seen[(u*x%N)*N+u*y%N]=1;
  k++;max=h;if(h===H){ext++;if(gcd(x,N)!==H&&gcd(y,N)!==H)throw Error("extremizer");}
 }
 for(let h=1;h<=H;h++)for(let t=-h;t<=h;t++){take(h,t,h);take(t,h,h);}
 if(max!==H||ext!==2*(a===1?p:p-1)||k!==F.reduce((v,[r,e])=>v*(r**e+r**(e-1)),1))throw Error([F,max,ext,k]);
 return [N,H,ext];
}
const cases=[[[5,1],[7,1],[11,1]],[[5,1],[7,1],[13,1]],[[7,1],[11,1],[13,1]],[[5,2],[7,1],[11,1]],[[5,1],[7,1],[11,1],[13,1]]];for(const F of cases)check(F);
```
