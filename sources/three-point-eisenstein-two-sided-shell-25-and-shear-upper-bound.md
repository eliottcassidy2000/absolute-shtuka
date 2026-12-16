# Ten small shifted norm shells can all fail

In the [shifted-norm test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a6a2b597e1724256d00466d0629035e96773e9c2/sources/three-point-eisenstein-two-sided-shifted-norm-shell-test.md) for the index-two kernel (2ω,1), take N=7^76·349^35. Every multiplier norm below 25 fails, before applying the named congruences. This means the first possible shell is **at least 25**, not that shell 25 works. The same failures hold on an infinite rectangular progression of depth pairs.

Each column lists an inert prime q≡2 mod 3 with valuation exactly 1 on the indicated shifted integer.

| shell s | Ns−6 | Ns+6 |
|---:|---:|---:|
| 1 | 113 | 5 |
| 3 | 257 | 71 |
| 4 | 2 | 2 |
| 7 | 2339 | 11 |
| 9 | 5 | 89 |
| 12 | 2 | 2 |
| 13 | 29 | 239 |
| 16 | 2 | 2 |
| 19 | 83 | 173 |
| 21 | 59 | 5 |

These are all positive norms below 25, since a²−ab+b²≥3a²/4 and likewise for b. An inert prime dividing an Eisenstein norm divides both Eisenstein coordinates, so its valuation in the norm is even. The 2-obstructions here actually hold at all depth pairs: N is odd and the three shells are divisible by 4. Periodicity for the whole table follows by choosing T=lcm(q(q−1)) over the displayed primes. Neither 7 nor 349 occurs in the table, so (76+iT,35+jT) with i,j nonnegative preserves all residues modulo every q². This is not a proof of unbounded minimal shells.

```js
const S=[1,3,4,7,9,12,13,16,19,21]
const P=[[113,5],[257,71],[2,2],[2339,11],[5,89],[2,2],[29,239],[2,2],[83,173],[59,5]]
const out=new Set()
for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++){
  const z=a*a-a*b+b*b;if(z>0&&z<25)out.add(z)
}
if([...out].sort((a,b)=>a-b).join()!==S.join())throw Error("shell list")
const N=7n**76n*349n**35n
for(let i=0;i<S.length;i++)for(let j=0;j<2;j++){
 const p=P[i][j],q=BigInt(p),X=N*BigInt(S[i])+BigInt(j?6:-6)
 if(p%3!==2||Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0)||
   X%q!==0n||X%(q*q)===0n)throw Error("inert certificate")
}
```

## Uniform upper bound without deciding any fixed shell

For every depth pair, the named ideal quotient O/(Δ) is Z/N, so choose the centered lift x of the integer satisfying x+1+ω≡0 mod Δ. In the basis Λ=Z·2ω+Z set u=1, v=x+2ω. These form a basis (determinant −1 in the given order); κu+v=x+1+ω, so they solve the named domain condition. Equivalently apply U with columns (0,1) and (1,x) to the native multiplication matrix.

With the unit-rotated Δ=A+Dω, 0≤D≤A, the multiplication matrix in ψ coordinates has columns (A+D,−3D) and (D,A−2D). The second has max-entry height at most √N, and the first at most 3√N. Thus the constructed two-sided frame has height at most ((N+5)/2)√N at determinant −N. Together with the [linear lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aaaef1534925d54868741a80e74428854a5f737b/sources/three-point-eisenstein-two-sided-jets-height-dichotomy.md) this gives a uniform N-to-N^(3/2) bracket, without allowing the [determinant repair factor 2](https://github.com/eliottcassidy2000/absolute-shtuka/blob/063fe3907ecca1174f813c9c181b67274a93d2bd/sources/weil-eisenstein-kernel-exact-determinant-multiplier.md). It does not show the linear scale is attainable uniformly.
