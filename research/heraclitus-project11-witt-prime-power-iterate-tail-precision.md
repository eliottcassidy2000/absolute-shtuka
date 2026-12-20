# Repeating a single Witt translation p^a times: the binary tail changes at a=2

[The one-prime-copy orbit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2d4bbe51fa5fcad1195526f931ceea085698fdce/research/heraclitus-project11-witt-prime-multiple-tail-exact-precision.md) computed the digits of the integer p in the p-typical Witt ring. For the p^a-fold iterate, write c_i=(p^a)_i and a≥1. The full depth law is
```
i≤a:                 v_p(c_i) = a−i
i>a, p odd:          v_p(c_i) = p−1
i>a, p=2, a≥2:      v_2(c_(a+r)) = min(r+1,4), r=i−a
i>a, p=2, a=1:      v_2(c_i) = 1+2^(i−2)   (the earlier case).
```
In particular, iterating a binary translation four times makes every sufficiently deep coordinate visible modulo 32. This does not follow by independently applying and discarding the one-double tail at each stage.

## Ghost valuation proof

The recurrence is p^i c_i = p^a−Σ_(k<i) p^k c_k^(p^(i−k)). For i≤a each earlier term has valuation k+(a−k)p^(i−k)>a. This gives the first line and also c_i/p^(a−i)≡1 mod p. At i=a+r, r>0, separate the term p^a(1−c_a^(p^r)). A lower index k=a−h has valuation relative to i equal to h(p^(r+h)−1)−r; the formula includes k=0 when h=a.

For odd p, the pivot c_a is 1−p^(p−1) modulo p^p: the h=1 term at i=a is p^(p−1) times a unit congruent to 1 mod p, and the terms h≥2 vanish to the next precision. Raising the pivot to p^r adds r to the valuation of its distance from 1, by the elementary binomial lifting rule. Its contribution therefore has relative valuation p−1. Lower indices have relative valuation at least p²−2, and previously known tail entries have relative valuation −s+(p−1)p^s for gap s≥1. Both classes are strictly larger. This proves the tail line inductively.

For p=2 and a≥2, c_(a−1)≡−6 mod 64: the leading term is 2, the previous coordinate is 4 times an odd unit giving 8 times an odd square, and the earlier terms are 0 mod 64. Consequently c_a≡1−(−6)^2/2≡−17 mod 64, as its lower terms beyond the preceding coordinate have valuation ≥6. Hence the pivot has v₂(c_a−1)=1 and v₂(c_a+1)=4; successive squaring gives the relative valuation 4 of the pivot contribution for every r≥1. At r=1 the earlier coordinate h=1 wins with valuation 2. At r=2 the first tail coordinate wins with valuation 3; lower coordinates have valuation ≥5. Starting at r=3 all nonpivot terms have valuation ≥5: the first two tail coordinates contribute −s+2·2^s or −s+3·2^s at gaps s≥2 or s≥1 respectively, and any later known one contributes −s+4·2^s. The pivot is now uniquely smallest and gives 4 permanently.

## Translation and what the source licenses

Write T_j(u) for the single-coordinate translation in digit j. In Witt length d, T_j(u)^(p^a) is the product of T_(j+i)(c_i u^(p^i)) over 0≤i<d−j, by additivity, Teichmüller scaling, and disjoint coordinate decomposition verified by the ghost maps. A factor disappears modulo p^h iff its valuation is at least h; evaluating at the zero vector in the relevant coordinate verifies sharpness. This concerns the full coordinate chart, not a restricted observation bank or a construction of global Frobenius descent.

[Original Project 11](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L230-L271) supplies w150186 (addition to translation composition), w111345 (truncation), w047974 (evaluation) and w308340 (base change). The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) was unchanged; the valuation theorem is independently proved here, not claimed as a released Lean declaration. [MIT verification](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) is the separate anchor for the release.

Replay: 2,256 exact modular ghost checks. Using earlier coordinates modulo p^K is valid before dividing by p^i, since a p^(i−j)-th power raises the congruence depth by at least i−j.

```js
function pow(a,n,m){let y=1n;a%=m;for(;n;n>>=1n,a=a*a%m)if(n&1n)y=y*a%m;return y}
function coords(p,a,L,K){const cs=[];for(let i=0;i<=L;i++){
 const d=p**BigInt(i),m=p**(BigInt(i)+K);let z=p**BigInt(a);
 for(let j=0;j<i;j++)z-=(p**BigInt(j))*pow(cs[j],p**BigInt(i-j),m);
 z=(z%m+m)%m;if(z%d)throw Error('integral');cs.push(z/d);}
 return cs;}
function v(x,p){if(!x)return '>=K';let n=0;while(x%p===0n){x/=p;n++}return n}
let tests=0;
for(const p of [2n,3n,5n,7n,11n,13n,17n,19n])for(let a=1;a<=12;a++){
 const L=a+16,K=p===2n&&a===1?32770n:p+20n,cs=coords(p,a,L,K);
 for(let i=0;i<=L;i++){
  const E=i<=a?a-i:p!==2n?Number(p)-1:a===1?1+2**(i-2):Math.min(i-a+1,4);
  if(v(cs[i],p)!==E)throw Error([p,a,i,E]);tests++;
 }
 if(p===2n&&a>=2&&cs[a]%64n!==47n)throw Error("pivotal residue");
}
if(tests!==2256)throw Error(tests);

```
