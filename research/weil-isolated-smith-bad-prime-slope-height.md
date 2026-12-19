# How large must a minimally sized Smith bank be to isolate one bad prime?

Use the [positive slope bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/16ce75e5c6be876e59768c9b8c2477a386c58427/research/weil-rank-one-smith-prescribed-bad-primes.md): forward marks e₁,e₂ and (1,d) for positive slopes d. Let h(p) be the minimum largest slope of a bank with exactly p−1 added marks and with p its only bad prime. Then, for odd p,
```
p log p ≪ h(p) ≪ p⁵.
```
In particular the optimal number of columns does not admit a linear slope-height bound. Here slope height measures the *input bank*, not the height of a projection tested on it.

## Lower bound: a variable-residue sieve

The p−1 slopes must be distinct, since they realize every nonzero residue mod p. For each prime l<p choose one missing nonzero class mod l; every slope avoids it. If their maximum H is at least p², the desired lower bound is immediate. Otherwise apply the [Selberg upper-bound sieve](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/) to integers from 1 to H, with one excluded class per prime up to z=H^(1/10)<p. For any squarefree d supported on these primes the simultaneous excluded classes form one residue class mod d, by CRT, and hence have count H/d+O(1) with a uniform error. The sieve denominator is at least the sum of μ²(d)/φ(d) over d≤z, of order log z; the remainder over d≤z² is O(z² log² z). Thus at most O(H/log H) integers survive, uniformly in the selected classes. Since H≥p−1 and the bank has p−1 survivors, H≫p log p.

## Upper bound: the same missing class at all other places

For each r=1,…,p−1 choose a slope d=L−1 with L prime, L≡r+1 mod p. If r=p−1 use L=p. In the remaining classes choose L>p. Then every shifted value d+1 is prime at least p, so no d≡−1 modulo any smaller prime. Every larger prime lacks at least one nonzero residue by counting. For p≥5, each remaining class of L mod p has at most one positive representative ≤p. Impose a nonzero class mod 3 differing from that representative mod 3. The combined invertible class mod 3p has no positive representative ≤p and the [least-prime bound with Linnik exponent five](https://www.mpim-bonn.mpg.de/node/3781) supplies the required L≪p⁵. The case p=3 is explicit.

## Exact small minima

An exhaustive cover test gives h(3),h(5),h(7),h(11),h(13),h(17),h(19),h(23),h(29) = 4,14,22,50,62,86,90,124,164. In particular {2,6,8,14} is an optimal four-mark bank isolating five, improving the simple multiples-of-six example.

```js
const ps=[2,3,5,7,11,13,17,19,23,29];
const expected=[4,14,22,50,62,86,90,124,164];
for(const [j,p] of ps.entries()) if(j){
  let H;
  for(H=2*(p-1);H<=expected[j-1];H+=2){
    const small=ps.slice(0,j);
    const C=Array.from({length:p-1},(_,i)=>
      Array.from({length:H/2},(_,r)=>2*(r+1))
        .filter(d=>d%p===i+1)).sort((a,b)=>a.length-b.length);
    function visit(i,missing){
      if(i===C.length)return true;
      return C[i].some(d=>{
        const next=missing.map((m,s)=>m&~(1<<(d%small[s])));
        return !next.includes(0)&&visit(i+1,next);
      });
    }
    if(visit(0,small.map(q=>(1<<q)-2)))break;
  }
  if(H!==expected[j-1]) throw Error([p,H]);
}
```

The archive's [marked-lattice bank](https://github.com/eliottcassidy2000/abstract-structures/blob/493fc9c8e1ccd431125261b7dacc4839f689abcd/concepts/marked-integral-lattice/paired-projection-spreads-and-smith-gluing.md) distinguishes optimizing the input labels from optimizing a projection; the [Gilbreath wheel work](https://github.com/eliottcassidy2000/math/blob/e7f18cfffd75bec818080a9f6d9bce963e94cf8a/research/weil-chan-pak-tribonacci-five-slot-zero-stencil.md) similarly needs a named missing residue or ordered mark before it can make a uniform exclusion; and the [first-42 CRT index](https://github.com/eliottcassidy2000/numerology/blob/main/first-42-structural-cross-index.md) illustrates the unconstrained residuewise construction whose size is avoided here by using shifted primes. The bounds are not sharp in order and do not give a consecutive-prime gap estimate.
