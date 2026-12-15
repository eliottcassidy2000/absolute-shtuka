# Exact ray census for the Project 11 slack rectangle

This extends the [floor-sum error-locator decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/52b6d0981068f1dce4953852552ecbca998a0f87/sources/project11-slack-error-locator-floor-sum-decoder.md). Keep its notation: L=mM, a=(1−mr) mod L, K=BX, Y=B(m−1). Assume 0≤Y<L, which is all that the floor-sum indicator needs. Write Λ={(q,z): z≡aq mod L} and C(N)=#(Λ∩([1,N]×[0,Y])). In particular, *do not* assume KY<L.

**Exact ray test.** If C(K)>0, find the first hit (q₀,z₀) as in the original decoder. The intersection of Λ with its span is a rank-one lattice. The first hit generates its positive ray: a smaller positive generator would have smaller q and no larger z and would have been counted first. Therefore the count on the first ray through width N is
```
R(N) = min(floor(N/q₀), floor(Y/z₀)),
```
omitting the second term if z₀=0. C(K)=R(K) is necessary and sufficient for exactly one represented slope in the rectangle. C(N)−R(N) is monotone, so a second binary search returns the first off-ray point or certifies that none exists. This uses the same asymptotic number of Euclidean-floor-sum operations as the original decoder. It is an exact *rectangle* test, not an if-and-only-if test for arithmetic identifiability.

**Arithmetic validation.** For any one ray, reduce (q−z)/(mq) to c/Q with Q>0. In the relaxed source model of the original decoder, that ray has an eligible normalized chart precisely when Q≤X, gcd(Q,M)=1, 0≤Q−mc<m, and the product of whole packet moduli Rᵢ with c≢rQ mod Rᵢ is ≤B. Necessity follows by reducing a permissible pair: reduction decreases the denominator and the nonnegative remainder, and its scaling factor is a unit at all packet primes. Sufficiency follows by using the reduced pair. If the source needs a prime-power denominator or another original constraint, check it separately. To enumerate a small number of rays, subtract every already found ray count before finding the first uncovered point; each ray generator is minimal for the same reason. This is output-sensitive, not a polynomial-time claim for arbitrarily many rays.

**Replay.** For m=17, B=49, M=4,352,425 and r=3,066,473, L=73,991,225 and Y=784. The uniform area bound stops at X=1926. The first vector is (11907,245); exactly its first three multiples remain at X=6317. The first off-ray point is (309538,155), admitted at X=6318. It proposes 18199/309538, which is rejected by Q≤X even though it fits all CRT packets. The first ray passes validation (reduced denominator 243, remainder 5, bad modulus 49). Thus even the first failure of the rectangle test does not lose arithmetic uniqueness here.

```js
function fs(n,m,a,b){
 let s=0n;
 for(;;){
  s+=n*(n-1n)/2n*(a/m)+n*(b/m);
  a%=m; b%=m;
  const y=a*n+b;
  if(y<m)return s;
  [n,b,a,m]=[y/m,y%m,m,a];
 }
}
const L=73991225n,Y=784n,a=((1n-17n*3066473n)%L+L)%L;
const C=N=>N+fs(N,L,a,a)-fs(N,L,a,a+L-1n-Y);
for(const [q,c] of [[11906n,0n],[11907n,1n],[309533n,3n],[309537n,3n],[309538n,4n],[309582n,4n]])
 if(C(q)!==c)throw Error("census mismatch");
if(a*11907n%L!==245n||a*309538n%L!==155n)throw Error("bad residue");
```

Three archive perspectives helped separate the steps: [Zeckendorf shear](https://github.com/eliottcassidy2000/abstract-structures/commit/2b195b4f8261c550ab0801deea6d2b74135a5237) keeps a marked orbit distinct from its height budget; [frieze idempotent diamonds](https://github.com/eliottcassidy2000/abstract-structures/commit/81a4c8afe7fb23e64da2d6ec6314363fc1b318df) keep prime-power blocks intact; the [Gilbreath tangent](https://github.com/eliottcassidy2000/abstract-structures/commit/24473d0cd941b977dcb33b4a10cb64a4c29fba5d) distinguishes an actual integer breakpoint from agreement of modular summaries. This is a local normalized-coordinate decoder, not a simultaneous Project 11 cutoff, raw-slot reconstruction, or an absolute shtuka.
