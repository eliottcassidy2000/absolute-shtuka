# A degree-39 primitive binary numerator forces four traces

The [flag-incidence lower bound and degree-40 witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a21b16da49e500abc055702899fe23a8d350b68/sources/project04-binary-four-trace-numerator-degree-30-to-40.md) and [independent CRT construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/72d79c58369e8a49fb65349f25e560fee8ff5254/sources/project04-binary-four-trace-numerator-degree-bracket.md) gave 30≤D≤40. Here **30≤D≤39**. The denominator is one; degree is the maximum coordinate degree in the original marked binary frame.

In little-endian coefficient masks one witness is
```
C = 68376198375, 176231751563, 30964257170, 650732211662
f_v for v=1,…,15: 59, 37, 2, 19, 3, 61, 55, 31, 47, 13, 25, 103, 7, 41, 11
```
The displayed coordinate gcd is 1. The fifteen marked moduli are distinct irreducibles. Modulo f_v the vector is a nonzero scalar multiple of v. Any list of at most three binary trace rows has a nonzero common kernel vector v, and therefore every output is divisible by its f_v. Four coordinate rows have gcd 1. Degrees 30–38 are not excluded.

To find the witness, put F=∏ f_v. For the factor f_v, allow a scalar polynomial b_v of degree <deg f_v and add v·b_v·(F/f_v) to the coordinate vector. This restricts to the desired projective point as long as b_v is nonzero. Imposing degree ≤39 amounts to killing all higher coefficient positions in each of the four coordinates, a homogeneous binary system in the b_v coefficients. Permuting which factors own the marked directions changes this kernel; a candidate from it is verified directly rather than relying on the search. The March [pair-stabilizer orbit accounting](https://github.com/eliottcassidy2000/math/commit/f14122f48d3b7e22576f96968c07fc5b00ce2549) motivates varying the labeled assignment, the [projective Fano/Golay chart](https://github.com/eliottcassidy2000/math/commit/5bf996ed956d37058abeb59d2ac946b5b76bc702) motivates retaining the residue directions, and the [Leech/Golay tournament minima](https://github.com/eliottcassidy2000/math/commit/8c6ae7f34c26142c2665dc793093b6227a0da287) motivate verifying the explicit vector separately from search statistics.

```js
const C=["68376198375","176231751563","30964257170","650732211662"].map(BigInt), F=[59,37,2,19,3,61,55,31,47,13,25,103,7,41,11].map(BigInt);
const deg=x=>x===0n?-1:x.toString(2).length-1;
function rem(a,b){const k=deg(b);while(deg(a)>=k)a^=b<<BigInt(deg(a)-k);return a;}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a;}
if(Math.max(...C.map(deg))!==39||C.reduce(gcd,0n)!==1n||new Set(F).size!==15)throw Error('degree, primitive, or distinct');
for(let v=1;v<=15;v++){
 const f=F[v-1];
 for(let a=2n;2*deg(a)<=deg(f);a++)if(!rem(f,a))throw Error('reducible '+v);
 const r=C.map(c=>rem(c,f)), a=r[31-Math.clz32(v&-v)];
 if(!a||r.some((x,j)=>x!==((v>>j&1)?a:0n)))throw Error('wrong residue '+v);
}
```

This improves a finite coefficient-chart witness, not the global shtuka.
