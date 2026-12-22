# Complete two-aligned-difference law: exceptional 1-to-4 hop and the period-eight tail basis

This extends [Neményi's Pascal diagonal](https://github.com/eliottcassidy2000/absolute-shtuka/blob/893e8c9def05868db70515d6ab0ebf793aa135e8/research/nemenyi-project03-apex-cross-start-pascal-dyadic-valuation.md) from power-of-two forward differences to **every two aligned physical differences**. It supplies a small exact menu family for [Shannon's new 5/24 compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4374d46eca414520d3a53a1582b48174e91043a6/research/shannon-project03-adaptive-apex-five-per-twenty-four.md), not an improved density certificate.

Work in F2[[t]], with H_l=G_(l+1)+G_l and L_l=t^(-l-2)H_l for l>=1. Set U=t²/(1+t), D=1+U, A=1+tU. The normalized recurrence is L_(l+2)=D L_(l+1)+t L_l, L1=A/(1+t), L2=D L1+U. For arbitrary l,d>=1 put q=2^v2(d). Then
```
v_t(L_l+L_(l+d)) =
  min(l,q)              if q != l;
  l+1                   if q=l>=2;
  3                     if l=d=1;
  9                     if l=1,d=3;
  2                     if l=1,d>=5, d=1 mod 4;
  4                     if l=1,d>=5, d=3 mod 8;
  5                     if l=1,d>=5, d=7 mod 8.
```
In the last five lines d is necessarily odd. In particular the seemingly ordinary three-hop from port 1 to port 4 hides **nine** normalized degrees, more than any other separation from port 1, and has an exact periodic tail.

## Proof

Use the two formal roots lambda1,lambda0 of z²+Dz+t, with valuations 0,1 respectively, and v(lambda1+1)=1. In the preceding proof L_l=P lambda1^(l-1)+Q lambda0^(l-1) with v(P)=0, v(Q)=1. The two terms of L_l+L_(l+d) have valuations q and l: the first follows from repeated squaring and odd-power expansion of the unit lambda1, and the second from 1+lambda0^d being a unit. Unequal valuations prove the first line.

For q=l>=2, necessarily l is a power of two and d/l is odd. If d=l, Neményi's Pascal diagonal theorem gives l+1. Otherwise compare L_l+L_(l+d) with L_l+L_(2l). The difference L_(l+d)+L_(2l) has both eigencomponent valuations at least 2l: for lambda1 the exponent difference d-l is divisible by 2l; for lambda0 both indices are at least 2l. Hence these sums agree below 2l. Since l+1<2l, the same valuation holds.

When l=1 and q=1, any two d,e>=5 congruent modulo 8 have eigencomponent differences of valuation at least 6 (unit branch at least 8, small-root branch at least min(d,e)+1). Thus below degree 6 only d mod 8 matters. A literal recurrence calculation on d=5,7,9,11 gives respectively valuations 2,5,2,4. Separately the d=1 and d=3 rational differences are exactly
```
L1+L2 = (t³+t⁴+t⁵)/(1+t)³
L1+L4 = t⁹/(1+t)^5.
```
This completes every case.

## Period-eight neutral-tail basis

For any s>=3 the four actual columns of the aligned hop give
```
t^s H1 + t^(s-3) H4
 = t^(s+3)(L1+L4)
 = t^(s+12)/(1+t)^5
 = t^(s+12)(1+t+t²+t³)/(1+t^8).
```
Its normalized tail is 11110000 repeating, not just a depth-nine vanishing estimate. Thus the two *two-edit* presentations consisting of (G1 at start s, G4 at start s-3) and (G2 at start s, G5 at start s-3) agree through degree s+11. They differ by exactly the displayed infinite tail. This is literal physical data, with no assumption that a five-edit repair can be rewritten into either presentation.

For prefix length p>=15 and successor width w, choose s=p-12+j for j=0,...,w-1. They preserve the first p coefficients and give a full basis of the w-bit successor quotient: shifted multiples of (1+t)^(-5), a unit. The first min(w,9) are genuinely linked substitutions (their separate H contributions begin below degree p and only cancel jointly). In Shannon's 22+26 decoder these are s=10,...,18; all 26 generators use starts s=10,...,35 and s-3=7,...,32 inside the 54-port chart's start range. The latter count is a formal linear basis; using a generator needs four physical columns or switching the two marked edits in an eligible menu. No arbitrary menu is guaranteed to contain the required pair.

On this fixed basis, the exact number of marked two-edit substitutions required to realize a desired tail B mod t^w is the Hamming weight of
```
(1+t)^5 B = (1+t+t^4+t^5) B mod t^w.
```
Distinct generators' physical columns are disjoint (different start at each fixed port), so this count is also the exact weight over those chosen generator relations, not a lower bound for all possible repairs. Adding the relation at s+8 cancels the entire periodic tail except the first consecutive four ones. This is an eight-column realization of a compact four-bit tail, not a five-edit rescue. Next use the nine linked substitutions as literal candidates inside the conditioned guard search; the present theorem does not certify them for the 75 residual inputs.

## Three archived mechanisms

- [May two-model staircase](https://github.com/eliottcassidy2000/math/commit/c81ebafa90713acb2c8c7dca53184c89490f6f94): a fixed HP marks the physical arcs, unlike the unlabeled metagraph. The analogous distinction here is between a literal pair of physical column presentations and a mere successor vector.
- [Hardy's period-three/period-eight seam poles](https://github.com/eliottcassidy2000/math/commit/258c55c439fb65906b702d160b10bdc63da7d861): a long aggregate period can split into smaller supported denominator factors. Here the exact denominator (1+t)^5 becomes (1+t)^8, producing a primitive eight-step periodic tail.
- [Fixed-budget sparse Hamilton interlacement polynomials](https://github.com/eliottcassidy2000/math/commit/db1220b0480699003926d221fed1db3bc2bfd154): sparse components have an exact named legal budget and rational generating function. The present weight is over named substitutions, not every tail vector's arbitrary physical repair cost.

## Replay

131,072 pairs (l<=256,d<=512) checked at 900-bit precision, including the exceptional d=3, and 850 exact periodic-tail bits.
```js
const W=900n,M=(1n<<W)-1n;
function mul(a,b){let r=0n;while(b){let q=b&-b;b^=q;r^=a<<BigInt(q.toString(2).length-1)}return r&M}
function v(a){return a?(a&-a).toString(2).length-1:Number(W)}
let U=M^3n,D=1n^U,A=(1n^(U<<1n))&M,L=[0n,mul(A,M)];L.push(mul(D,L[1])^U);for(let i=3;i<=1024;i++)L.push(mul(D,L[i-1])^((L[i-2]<<1n)&M));
let checks=0,exceptions=0;
for(let l=1;l<=256;l++)for(let d=1;d<=512;d++){let q=d&-d,e;if(q!==l)e=Math.min(l,q);else if(l>1)e=l+1;else if(d===1)e=3;else if(d===3)e=9;else e=d%4===1?2:d%8===3?4:5;
if(v(L[l]^L[l+d])!==e)throw Error([l,d,e,v(L[l]^L[l+d])]);checks++}
let T=L[1]^L[4];for(let j=0;j<850;j++)if(((T>>BigInt(j))&1n)!==BigInt(j>=9&&(j-9)%8<4))throw Error(j);text({checks,tail:850})
```
