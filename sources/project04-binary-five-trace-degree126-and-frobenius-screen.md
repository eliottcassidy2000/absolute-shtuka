# Five binary traces: a degree-126 witness and a Frobenius screen at degree 82

The denominator-one Project 04 bracket narrows to **82–126**. The [two-affine-slice exclusion of degree 81](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ecc1df7d632a789a00909ac6332c4e6868807ba/sources/project04-binary-five-trace-numerator-degree-82-to-127.md) still supplies the lower endpoint. Here the upper endpoint is a primitive tuple with coordinate degrees (124,125,126,126,125). Separately, a hypothetical degree-82 tuple must have a vanishing Frobenius tangent determinant and a square dual of degree at most 37 after taking the square root. That screen is not an exclusion of 82.

## Upper witness

Use the 31 cheapest marked factors. For each chosen bijection into nonzero binary directions, represent the numerator as a sum of CRT terms consisting of the scalar coefficient block at each factor times its marked direction. Force the five high tails to vanish in binary linear algebra. A nonzero kernel vector need not occupy every block; the independent verifier checks all 31 nonzero residues and the coordinate gcd. The displayed assignment is one complete witness, not a claim that the randomized search exhausted any smaller degree.

```js
const F=[2,3,7,11,13,19,25,31,37,41,47,55,59,61,67,73,87,91,97,103,109,115,117,131,137,143,145,157,167,171,185].map(BigInt);
const dir=[1,2,28,22,20,26,5,18,16,17,19,30,3,8,25,14,7,6,24,27,21,13,12,15,11,23,29,4,10,9,31];
const P=["0x19c8b0a0800d80b3dac9375b1e154c87","0x20a7d49174f39f63dc1ccf98b4b2357c","0x55f9c7ce4d515d1d300cca8e25d67326","0x678b783a1f4af1089bd97fd482c571b8","0x2f3328dc74e059b4beadea2aa474051c"].map(BigInt);
const dg=x=>x?x.toString(2).length-1:-1;
function md(a,b){for(let d;(d=dg(a)-dg(b))>=0;)a^=b<<BigInt(d);return a;}
function gcd(a,b){while(b)[a,b]=[b,md(a,b)];return a;}
if(P.map(dg).join()!=="124,125,126,126,125"||P.reduce(gcd)!==1n||new Set(dir).size!==31||new Set(F).size!==31)throw Error("degree/content");
for(let i=0;i<31;i++){
 const f=F[i],v=dir[i];if(v<1||v>31)throw Error("mark");
 for(let a=2n;2*dg(a)<=dg(f);a++)if(md(f,a)===0n)throw Error("irreducible");
 const c=md(P[31-Math.clz32(v&-v)],f);
 if(!c||P.some((x,j)=>md(x,f)!==(v>>j&1?c:0n)))throw Error("residue");
}
```

## Leading-degree and Frobenius restrictions at the lower endpoint

Let P be any degree-at-most-82 witness, choose one irreducible at each direction, and write B for the sum of the marked degrees (so B≥162). Row-reduce in degree to impose the caps 78,79,80,81,82 on the five coordinate polynomials. Summing the 31 caps gives 2516≥15B, forcing both linear irreducibles into the ledger. On the eight-point slice where the two linear-factor labels each read 1, the degree sum is at least 4B−8+4w, where w is the degree at their sum. Thus B+w≤166, and w≥2 gives B≤164. The unique quadratic must occur, since replacing it would cost at least five extra degrees.

In fact **B≤163**. If B=164, then w=2 and that first eight-point slice saturates. The top coefficient is one of the two marked linear labels, say u. In the slice where u reads 0 and the other label reads 1, the degree sum is at least 4B−4w=648, exactly eight times the cap 81. The same two Fourier equalities as in the original exclusion force all weights outside the normal plane to come in pairs. Relative to the cheapest multiset, this means toggling just the odd quartic and sextic counts at total increment two. Whether by one +2 move or by two +1 moves along 4→5→6, the resulting multiset would require ten degree-six irreducibles. There are only nine.

Now consider A=det(P,P^[2],P^[4],P^[8],P′), with bracketed powers taken coordinatewise. The degree-reduced frame gives deg A≤16D−16: match powers 8,4,2,1,1 to the five descending degrees and subtract one for differentiation.

At each geometric root α of a marked f, change target basis over F₂ and normalize the unit coordinate to write P=(1,Q) in the local parameter s=T−α, with Q(0)=0. Normalization changes the determinant by a unit, since the additional derivative term is proportional to the first column. Subtract the eighth-power column from the other three point columns. Then subtract sQ′ from Q−Q^[8]. The four transverse columns have orders at least 2,2,4,0, so ord_α A≥8. If deg f=1, the first Taylor coefficient of Q satisfies c²=c, and subtracting s²Q′ and s⁴Q′ from the second and third transverse columns raises their orders to at least 4 and 6. If deg f=2, c⁴=c, so the third column alone improves to order at least 6. The Taylor derivative Q′ has no term of degree one in characteristic two. Consequently deg A≥8B+12≥1308 if nonzero, whereas its degree cap at 82 is 1296. Thus A=0. This is the five-dimensional counterpart of the [ternary Frobenius tangent screen](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bab4dc45a4ed0ccf0cec63890ddb378bce207be/sources/project04-ternary-exact-degree-twelve-frobenius-dual-certificate.md).

Let U be the nonzero cofactor vector of P,P^[2],P^[4],P^[8]. The rows are independent by the Moore determinant criterion. Since A=0, U also annihilates P′. Differentiating the four annihilation identities makes U′ proportional to U. Therefore all its ratios are in F₂(T²), and the primitive dual is W^[2] for some primitive polynomial vector W. Each cofactor has degree at most 15D−11. It is the product of fifteen nonzero binary combinations in a trace hyperplane, by the Moore determinant factorization.

At every selected f, at least seven factors in each cofactor vanish, since two hyperplanes in dimension five overlap in dimension at least three. At each linear f the higher-jet hyperplanes contribute at least three further factors at the second order and one at the third; at the quadratic at least one further factor vanishes at the second order. Thus deg gcd(U)≥7B+10. It follows that
`
2 deg W ≤ 15·82−11−7·162−10 = 75,   hence deg W ≤ 37.
`
The low-degree branch now has genuine square identities on its actual irreducibles, not just degree capacities. It remains to rule it out or find a witness. This concerns neither a global estimate nor the existence of absolute shtukas.
