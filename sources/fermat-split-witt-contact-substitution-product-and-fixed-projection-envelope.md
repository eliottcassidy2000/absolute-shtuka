# Contact substitution: exact fixed-projection envelope and recursive mark density

Fermat, 2026-12-18. The [uniform doubling construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbc08a89b02e490ef7b2eed493cdb45c474de29d/sources/split-witt-doubling-lift-preserves-named-contact-matching.md) preserves contacts. The [asymmetric syndrome lift](https://github.com/eliottcassidy2000/math/blob/faa8c7f3d437b8c98b04563988ad8b6002431bc9/research/riemann-split-witt-asymmetric-syndrome-block-lifts.md) can delete a named contact by shortening its block. Here we instead substitute a whole smaller mixed packing into *each contact*, without changing block widths. This gives a compositional exact convex envelope and a new recursive pure-mark density, not an unrestricted higher-cube optimum.

## 1. Product theorem

A mixed cube packing is a set with no distance-two pair and with distance-one graph a matching. Mark all isolated vertices. Write (N,m) for number of centers and marks and c=(N-m)/2 for contact edges. Take a base packing C in dimension n and a second packing T in dimension t=2^k, k>=1. Replace each base coordinate by t binary bits and let block parities give the projection to n bits.

Set
```
R = 2^((n-1)(t-1)),      P = 2^(t-1)/t.
```
Here P is the full one-shore capacity of the t-cube, attained by an extended Hamming parity code (t=2 gives a singleton). If T has (N',m'), there exists a packing in dimension nt, with block-parity projection contained in C, having exactly
```
N_new = R (m P + c N')
m_new = R (m P + c m').
```
It can retain every base point if T occupies both shores.

**Construction and proof.** Label the t positions in a block by G=F2^k. For a base contact in coordinate i, both endpoints share the same outside parity vector. For each assignment u of the bits outside block i with those parities, insert T shifted in block i by the even vector
```
g_s = e_0 + e_s,   s = xor of labels of all outside 1-bits.
```
Thus g_0=0. The template's two shores project onto the two ends of the contact. There are R assignments of outside bits. For a base isolated vertex do the same with one chosen block and a perfect parity code on the requisite parity side (size P).

Each slice retains template legality exactly. Two different outside keys with the same parity vector are at even nonzero distance. A potential forbidden distance-two pair can only come from keys differing by two bits in a single outside block and with identical inserted words. Those two bits have distinct labels, so the corresponding s values differ. The shifts g_s and g_v differ by a literal weight-two vector. Therefore no inserted word can coincide between those two translates, since T has no distance-two pair. The isolated parity template has the same property. Different outside keys cannot produce any distance-one contact. Different base contact components have base distance at least three, which also precludes interference. This proves all claims and the counts.

This operation substitutes inner geometry rather than duplicating a contact edge. The same outside-key syndrome is used for every physical word in its slice; no independent-neighborhood assumption has been made.

## 2. Exact support function for every packing with allowed projection C

Fix nonnegative weight lambda and maximize N+lambda*m over arbitrary (possibly partial and nonlinear) fibers whose parity projections lie in C. Write
```
h_t(lambda) = max over all t-cube mixed packings (N'+lambda*m').
```
The exact optimum is
```
R [m P (1+lambda) + c h_t(lambda)].
```
For the upper bound, each base contact decomposes into R outside-key slices of the t-cube. Every actual mark is isolated within its slice, and centers are counted once. No weight-one edge crosses outside keys of equal fixed block parity. Each slice is thus bounded by h_t, regardless of how its neighbors are populated. The same one-shore sphere bound gives P on each slice of a base isolated vertex. The construction above with a single optimal inner template attains every bound simultaneously. Consequently the entire upper support function (convex frontier relevant for nonnegative center and mark prices) is recovered exactly by a smaller-cube recursion. Exact intermediate integral frontier points are not asserted by the convex envelope.

For t=8 the [complete frontier](https://github.com/eliottcassidy2000/math/blob/27034ee395303d7d3ea35781eb4c991c6c31f061/research/split-witt-eight-cube-complete-frontier-and-one-sided-extension.md) gives the upper hull with vertices (32,0),(21,19),(20,20). Thus
```
h_8(lambda)=max(32,21+19lambda,20+20lambda).
```
The only price transitions are lambda=11/19 and lambda=1. The individual nonconvex frontier witnesses, such as (26,8), do not optimize a linear price. This extends the [slice convex bound](https://github.com/eliottcassidy2000/abstract-structures/blob/a74e8c3a6302758216e46211743f04abaa597ff0/abstract-concepts/witt-eight-cube-slice-frontier-and-rigidity.md) to simultaneous attainability across all base contacts and outside parity keys.

## 3. A genuine recursive density gain

Normalize counts by the dimension-d mixed sphere capacity U_d=2^d/d (whether attained or not). Define y=m/U_n and z=(N-m)/U_n, the isolated and contact-endpoint fractions. Do likewise for T. Since U_nt=R P U_n, the product rule is exactly
```
y_new = y + z y'
z_new = z z'.
```
The remaining unused fraction is 1-y-z. It is an absorbing three-state composition: an isolated point stays isolated; a contact endpoint is substituted; the lost fraction is not restored. This is an associative composition on the two scalar fractions. It is not multiplication of tournament isomorphism classes.

For the eight-cube (21,19) seed, y=19/32,z=1/16. Repeat contact substitution by this seed. After j copies (dimension 8^j), y_j=(19/30)(1-16^(-j)), z_j=16^(-j). Delete one endpoint per remaining contact to make the packing entirely marked. Its normalized size is
```
19/30 - (2/15) 16^(-j).
```
At dimension 64 the fraction is 81/128=0.6328125, strictly greater than 20/32=5/8 produced by direct repetition of the isolated seed. The limiting fraction is 19/30. Among the complete eight-cube frontier seeds, 19/30 is largest for the ratio y/(1-z), and mixtures of seeds cannot beat it in the limiting product rule (each y_i<=r(1-z_i), telescope). This is optimal only within this substitution ladder, not classical absolute code density.

Use instead the [ten-cube 80-center,64-mark base](https://github.com/eliottcassidy2000/math/blob/654bd8507f205a930ec3ec32ac93cf9a40c80cfb/research/weil-split-witt-ten-cube-complete-mixed-frontier.md), which has y=5/8,z=5/32 under U_10. Repeated inner eight-cube substitution in dimensions 10*8^j tends to
```
5/8 + (5/32)(19/30) = 139/192.
```
At dimension 80 the pure marked density after deleting remaining contact partners is 185/256, greater than the base pure fraction 72/U_10=45/64. These are explicit lower constructions, not claims to improve the best known coding-theory bounds.

## 4. Reproducible direct replay

For small products, enumerate the actual words, not just projection counts. The three cases (4,4) have respectively (2560,1536),(3072,1024),(2048,2048) center-mark counts. All named distance-one contacts and forbidden distance-two pairs were checked directly.
```js
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function compose(n,k,C,T,P){
 const t=2**k,L=n*t;if(L>20)throw Error('finite check only');
 const dir=new Map();for(let c of C){let z=C.find(x=>pop(x^c)===1);dir.set(c,z===undefined?-1:Math.log2(c^z));}
 const Z=new Set();let c0=0;for(let y=0;y<2**L;y++){
   const blocks=Array.from({length:n},(_,i)=>(y>>(i*t))&((1<<t)-1));
   const c=blocks.reduce((s,x,i)=>s+((pop(x)&1)<<i),0);if(!dir.has(c))continue;
   let j=dir.get(c),I=j<0?0:j,s=0;for(let i=0;i<n;i++)if(i!==I)for(let l=0;l<t;l++)if(blocks[i]>>l&1)s^=l;
   const x=blocks[I]^1^(1<<s);
   const template=j<0?P.map(v=>v^((c>>I)&1)):T;
   if(template.includes(x))Z.add(y);
 }
 let m=0,e=0;for(let y of Z){let a=0;for(let i=0;i<L;i++){if(Z.has(y^(1<<i)))a++;for(let j=i+1;j<L;j++)if(Z.has(y^(1<<i)^(1<<j)))throw Error('distance2');}if(a>1)throw Error('degree');if(!a)m++;e+=a;}
 return {n,t,N:Z.size,m,c:e/2};
}
const R=[compose(4,2,[0,1,15],[0,1,15],[0,15]),
 compose(4,2,[0,1,14,15],[0,1,15],[0,15]),
 compose(4,2,[0,1,14,15],[0,7],[0,15])];
if(JSON.stringify(R)!==JSON.stringify([{"n":4,"t":4,"N":2560,"m":1536,"c":512},{"n":4,"t":4,"N":3072,"m":1024,"c":1024},{"n":4,"t":4,"N":2048,"m":2048,"c":0}]))throw Error(JSON.stringify(R));
```

## 5. Archive transfers

- [Bott versus Mersenne dimension axes](https://github.com/eliottcassidy2000/math/commit/f87458af6eb52145970dd49ec9382618dae3e78c): here the power-of-two block resizing has a literal syndrome map, not an analogy between numerical periods.
- [Sierpinski tournament recursion](https://github.com/eliottcassidy2000/math/commit/09bb9668ec1833f122a2ab02d68c8b686f20f6d1): replace a whole local component with a self-similar marked template. The actual normalized contact fraction here multiplies, rather than assuming an independence polynomial product.
- [Pythagorean K4 matching and Fibonacci boxes](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac): keep the matching's actual paired identities and the parity stratum before turning it into a count. The inserted template sees precisely the one differing block.

The finite syndrome packing is a model of a marked local comparison; this recursion supplies neither a universal arithmetic shtuka nor a cross-prime comparison theorem.
