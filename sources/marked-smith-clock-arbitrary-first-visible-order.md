# First visible Smith-clock comparison term can be arbitrarily late

[Euler's cyclic cubic example](https://github.com/eliottcassidy2000/math/blob/5830ae470d693f3e81c0bae6e00235601d5ca18b/research/marked-smith-clock-third-order-cubic-phase.md) gives a first difference at order three; [Lagrange's reduced orders](https://github.com/eliottcassidy2000/math/blob/11da2202bd22b61a6c93f81407dcbe594f5d1700/research/marked-smith-clock-first-fourth-order-in-reduced-orders.md) give order four. For **every** L≥2, one can realize first difference at order L in actual orders of the same reduced rational algebra with the same multiplication mark. At every positive power not divisible by three the order is exactly L, and at multiples of three the entire spectra agree. This gives no uniform fixed moment depth as the rank grows.

## Realizing the three-slot clocks

Fix p and m≥2L. Work in the reduced algebra A=Q[z]/(z³−p^(3m)). For nonnegative nondecreasing weights w=(w_0,w_1,w_2) of sum 3m, put s_0=0,s_1=w_0,s_2=w_0+w_1 and O_w=Σ_j Z p^(−s_j)z^j. This is a unital order. Indeed each prefix of length j is a smallest cyclic interval sum of that length (it uses the j smallest values), so s_i+s_j≤s_(i+j mod 3)+3m floor((i+j)/3). That is exactly closure under multiplication. Away from p the orders become the same. Multiplication by z is the weighted cyclic permutation, so its kth Smith exponents at p are mk plus the individual weight offsets at k≡1, their negatives at k≡2 (up to permutation), and zeros at k≡0.

For a=0,…,L use two block types, described by their offsets from m:
- L even: U_a=(−a,0,a), V_a=(0,0,0).
- L odd: U_a=(−2a,a,a), V_a=(−a,−a,2a).

Let c_a=(−1)^(L−a) binom(L,a). Put |c_a| copies of U_a in the first order and of V_a in the second when c_a>0, and switch the choices when c_a<0. Take their direct products with the single common rational mark (z,…,z). Both orders have rank 3·2^L.

## Proof of the exact first differing term

For power residue 1 the difference of the unnormalized dth moments is
```
K_d · Σ_(a=0)^L c_a a^d,
K_d = sum(U_1^d) − sum(V_1^d).
```
The zeroth moments agree by equal rank. The Lth forward difference kills a^d for 1≤d<L and gives L! at d=L. Moreover K_L=2 for even L and K_L=4−2^(L+1) for odd L, so the first difference is exact. For residue 2 multiply each dth difference by (−1)^d. If F(t)=log(mean exp(t·offset)), equality of all lower moments makes the leading coefficient of F_1(t)−F_2(t) the difference of Lth moments divided by L! times the rank denominator. Thus it is K_L/(3·2^L) at residue 1 and (−1)^L times that at residue 2. The corresponding local comparison uses t=τ log(p)/k for exponent k. At residue zero F_1=F_2 exactly.

A smaller order-four example uses two symmetric blocks on each side: U_0,U_5 versus U_3,U_4, with the same m≥5. The squared scales agree, 0²+5²=3²+4², and all odd moments vanish. The fourth-moment difference is exactly 576 at either nonzero residue, in rational rank six.

## Replay

```js
const choose = (n,k) => k===0 ? 1n : choose(n,k-1)*BigInt(n-k+1)/BigInt(k);
const powers = (clock,r,d) => clock.reduce((sum,[w,m]) =>
 sum+m*w.reduce((s,_,i)=>s+BigInt(r===1?w[i]:w[i]+w[(i+1)%3])**BigInt(d),0n),0n);
function check(L){
 const A=[],B=[];
 for(let a=0;a<=L;a++){
  const w=L%2?[-2*a,a,a]:[-a,0,a];
  const v=L%2?[-a,-a,2*a]:[0,0,0];
  const m=choose(L,a);
  ((L-a)%2 ? B:A).push([w,m]);
  ((L-a)%2 ? A:B).push([v,m]);
 }
 const ans=[];
 for(const r of [1,2]){
  for(let d=0;d<L;d++)if(powers(A,r,d)!==powers(B,r,d))throw Error("lower order");
  const u=powers(A,r,L)-powers(B,r,L);
  if(u===0n)throw Error("missing exact order");
  ans.push(String(u));
 }
 return ans;
}
console.log(Array.from({length:10},(_,i)=>[i+2,check(i+2)]));
```

## Crosswalk

- [Homometric cyclic self-Gram](https://github.com/eliottcassidy2000/math/blob/9f80e754ded6c63b4ecaf569dac90d565cfb2f8d/01-canon/theorems/THM-2439-cyclic-marker-replica-degree-and-homometric-gram-boundary.md) retains every second-order phase overlap without recovering the marked word. Here signatures can agree at all powers through more than any prescribed fixed order, even after retaining the rational mark. The construction does not require homometry of the blocks.
- [Cayley target torsor](https://github.com/eliottcassidy2000/math/blob/9f80e754ded6c63b4ecaf569dac90d565cfb2f8d/01-canon/theorems/THM-2579-socle-flat-target-torsor-and-integral-difference-filling.md) distinguishes the integrally null differences from the nonzero absolute class. Here cancellation similarly applies only after combining reads with signs. It does not identify individual cyclic blocks or erase their different local orders.
- [Rule 30 cyclic arc rank](https://github.com/eliottcassidy2000/math/blob/9f80e754ded6c63b4ecaf569dac90d565cfb2f8d/01-canon/theorems/THM-3481-rule30-cyclic-arc-norm-rank-and-marked-innovation-spectrum.md) treats each power as an interval operator whose phase is part of the observable. In the three-slot construction the nonzero length-two interval is an exact negative of length one after recentering. This does not import a Rule 30 phase or an actual prime-gap constraint.

The December 14 matrix comparison can in principle read the later Taylor term, but matching any fixed jet across powers is not sufficient for these varying ranks. This result does not change the CRT short-numerator criterion, give a lower bound in fixed rank, or show that Project 11 has this defect. In particular, a common cap on its actual rank would remain actionable information.

**Parallel number-field result and sharpness in this model.** [Gauss's parallel proof](https://github.com/eliottcassidy2000/math/blob/3226b6021d3d8eb244f71edba23e268e759b1741/research/marked-smith-clock-arbitrary-order-single-number-field.md) uses a single offset family for both parities, halves the binomial factor count, and descends to a single number field with a primitive common mark. The rank-six explicit quartic pair above has the smallest possible rank in the equal-mean product-of-three-slots model: on one block the first three power sums determine the unordered triple by Newton's identities, hence also its complement phase and full clock.
