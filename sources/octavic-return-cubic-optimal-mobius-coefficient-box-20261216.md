# The octavic return cubic has optimal Möbius coefficient box 4, not 9

This refines the [return-address radical route](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2cf09d4e3e664cf47c9ee606dae8684203b95d97/sources/heraclitus-octavic-common-exponent-return-address-radical-20261216.md) without changing its height slope. Its original cubic in W was W(W−4)(2W−1), with coefficient bound 9. Use instead
`U=1/W−1,qquad F(U)=(U+1)(U−1)(4U+3)=4U³+3U²−4U−3.`
This is a single rational projective chart, not a different polynomial hypothesis. The four marked points 0, 1/2, 4, infinity are now infinity, 1, −3/4, −1 respectively.

## Radical bound

At an odd place outside S, positive orders of U−1 and 4U+3 are even: they are (1−2W)/W and (4−W)/W, and at either zero W is a unit. The square relations already proved for 1−2W and W−4 apply. The pole of U is a zero of W; a zero of U+1 is a pole of W. In the common-exponent case both types have order at least M=2N/gcd(N,8). Collision at 7 does not invalidate summing support weights. In the mixed version one can use two rates, the minimum applicable M in the first reciprocal pair and in the second, respectively.

For the normalized common-exponent branch write h_1 for the unnormalized height and d for the field degree. The elementary linear height bounds and [dyadic ramification gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aaf9db02c65c8ab4f07db00037eec3435a45bfdd/sources/octavic-dyadic-common-exponent-exact-ramification-gate-20261216.md) give
`rad_F ≤ (1+2/M) h_1(U) + W(S) + d[(log 2)/M + (log 14)/2 + (log 2)/4].`
Indeed charge poles at h_1(U)/M, zeros of U+1 at h_1(U+1)/M, and the other two factors at half their heights. This uses H=4 in the [original degree-three height premise](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M03121.lean#L19-L26). The marginal gain remains 8/9−2/M. Combine h_1(W)≤h_1(U)+d log2 with the sharp joint profile comparison. The coefficient of W(S) stays at most 36/7, now with A(3,4,d,8) instead of A(3,9,d,8) in the field term. No new checked Lean build or final public bound is claimed.

## Exact optimality for this four-point chart

If a rational Möbius transform makes this divisor the roots of a cubic plus infinity, then that cubic splits into three distinct rational roots. For a coefficient box at most 3, the rational root theorem puts every reduced root p/q in |p|≤3, 1≤q≤3, including zero (factor it out first if needed). The unordered four-point cross-ratio orbit must contain 8. Since one root is infinity, this is equivalent to an ordering x,y,z of the finite roots with (z−x)/(y−x)=8. The following exact integer check covers the entire box; it includes nonprimitive cubics and is therefore also sufficient for primitive ones.

```js
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
const candidates=[];
for(let q=1;q<=3;q++)for(let p=-3;p<=3;p++)
  if(gcd(p,q)===1)candidates.push([p,q]);
let split=0, hits=0;
for(let a=1;a<=3;a++)for(let b=-3;b<=3;b++)
for(let c=-3;c<=3;c++)for(let d=-3;d<=3;d++){
  const roots=candidates.filter(([p,q])=>a*p**3+b*p*p*q+c*p*q*q+d*q**3===0);
  if(roots.length!==3)continue;
  split++;
  const num=(u,v)=>roots[u][0]*roots[v][1]-roots[v][0]*roots[u][1];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
    const k=3-i-j;
    if(num(k,i)*roots[j][1]===8*num(j,i)*roots[k][1])hits++;
  }
}
if(split!==35 || hits!==0)throw Error({split,hits});
```

The box 4 is attained by F above, so this is the exact minimum within the rational Möbius orbit of this four-point divisor (not a lower bound for other choices of divisor).
