# Sixteen norm shells disappear on a whole precision grid

The [two-sided shifted norm test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a6a2b597e1724256d00466d0629035e96773e9c2/sources/three-point-eisenstein-two-sided-shifted-norm-shell-test.md) converts bounded height for the determinant-N kernel mark (2ω,1) into representability of N t ± 6, where t is the positive norm of a multiplier γ. There is a uniform two-dimensional family where all sixteen shells through t=37 are ruled out before any angle or lattice-coset optimization.

Put N=7^n·349^m. At depths (n,m)=(263,391), the following primes have valuation exactly one in N t−6 and N t+6 respectively:

| t | minus | plus |
| --- | ---: | ---: |
| 1 | 4073 | 11 |
| 3 | 5 | 389 |
| 4 | 2 | 2 |
| 7 | 59 | 5 |
| 9 | 41 | 47 |
| 12 | 2 | 2 |
| 13 | 5 | 1487 |
| 16 | 2 | 2 |
| 19 | 191 | 1097 |
| 21 | 11 | 17 |
| 25 | 2843 | 23 |
| 27 | 599 | 5 |
| 28 | 2 | 2 |
| 31 | 5981 | 269 |
| 36 | 2 | 2 |
| 37 | 3467 | 5 |

Every listed prime is 2 mod 3. An Eisenstein norm has even valuation at such a prime: modulo that prime, x²−xy+y² can vanish only when both x and y vanish. For odd inert primes this follows from the absence of a nontrivial cube root of unity; the direct check at 2 says the same. Dividing out both coordinates removes exactly two powers at a time. The replay verifies all 32 valuations with modular exponentiation and checks that the t list exhausts all positive Eisenstein norms through 37.

Let L be the least common multiple of p(p−1) over the finitely many listed primes p. None divides 7·349. If n≡263 and m≡391 mod L, both powers retain their values modulo every listed p². Thus all sixteen obstructions persist simultaneously on the entire arithmetic depth grid, even as either or both depths grow. This is not a claim that every bounded shell bank fails somewhere.

There is an explicit matrix-height consequence. Write the final matrix as M=(a b; c d), with max-entry height H. In the fixed coordinates ψ(x,y)=(2+ω)x+y, conjugate transport gives exactly

    γ = conjugate(ψ)(M(2ω,1)) / N.

Here conjugate(ψ) conjugates the form's coefficients, not the vector. The numerator is (1−ω)(2ω a+b)+2ω c+d. Its squared absolute value is bounded by 49H²: up to scaling, the convex quadratic has its maximum over the real unit box at a corner, and the sixteen corners give 49 as the maximum. The same check is in the replay. The next possible positive norm after 37 is 39, so on this infinite depth grid

    H ≥ sqrt(39) N / 7.

This certifies the constant for the actual marked matrix, rather than using the multiplier norm as a proxy for the exact optimum. It also keeps the determinant fixed at N; allowing the previously exhibited determinant-2N repair gives a fundamentally different square-root-scale result.

```js

const rows=[[1,4073,11],[3,5,389],[4,2,2],[7,59,5],[9,41,47],[12,2,2],[13,5,1487],[16,2,2],[19,191,1097],[21,11,17],[25,2843,23],[27,599,5],[28,2,2],[31,5981,269],[36,2,2],[37,3467,5]];
const pm=(a,e,m)=>{let y=1n;while(e){if(e&1n)y=y*a%m;a=a*a%m;e>>=1n}return y};
const prime=p=>p>=2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d);
const shells=new Set();
for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++){let t=a*a-a*b+b*b;if(t>0&&t<=39)shells.add(t)}
if(JSON.stringify([...shells].sort((a,b)=>a-b))!==JSON.stringify([...rows.map(r=>r[0]),39]))throw Error("shells");
let count=0;
for(const [t,minus,plus]of rows)for(const [s,p] of [[-6,minus],[6,plus]]){
 if(!prime(p)||p%3!==2)throw Error("not inert");
 const d=BigInt(p),q=d*d,X=(BigInt(t)*pm(7n,263n,q)*pm(349n,391n,q)+BigInt(s))%q;
 if(X===0n||X%d!==0n)throw Error("valuation");count++;
}
let max=0;
for(let m=0;m<16;m++){
 const [a,b,c,d]=Array.from({length:4},(_,j)=>m>>j&1?1:-1);
 const x=3*b-2*c+2*d,y=4*a-b+2*c;
 max=Math.max(max,(x*x+3*y*y)/4);
}
if(max!==49||count!==32)throw Error("norm support");
console.log({count,max});

```
