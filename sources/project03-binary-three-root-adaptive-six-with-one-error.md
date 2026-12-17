# The binary three-root exception needs exactly six adaptive reads for one error

Three distinct odd 2-adic roots, clean precision t+D, one adversarial wrong reply and h flagged erasures: the exact universal **adaptive budget is 6+h** for every t≥1. The [fixed budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/da09b153c4b7a566590daf8c54eb441977447a0e/sources/project03-binary-cluster-all-noise-optimal-residue-balancing.md) is seven with no erasures; the generic repeat-three-coordinates strategy also needs seven. The extra time-four recurrence distinguishes candidates in a finer way than repeating one of the first four classes.

## The useful time is 4, not another initial-coordinate repeat

Write the recurrence as `y_3=c_0 y_0+c_1 y_1+c_2 y_2`, with all c_i odd. Read times 0,1,2,3, ignoring any erasures by retrying each at a fresh exponent in a common exact unit period modulo the reporting precision. If the recurrence holds, one isolated wrong value cannot have occurred: each coefficient in this check, including that of y_3, is a unit. Use the clean initial inverse.

Otherwise let δ be the nonzero reported y_3 minus the recurrence prediction. The error has already been spent. There are at most four corrected words; candidate j in {0,1,2} changes the reported y_j by δ/c_j, while candidate 3 keeps the first three values. It does not matter that some of these words might have no integral preimage. Here are their predictions for y_4 relative to candidate 3, as multiples of δ:
```
j=0: c_2;   j=1: c_0/c_1+c_2;   j=2: c_1/c_2+c_2;   j=3: 0.
```
Since the roots are odd, c_1≡1 mod 4 and c_0+c_2≡0 mod 4. The multipliers of candidates 1 and 2 are therefore respectively 0 and 2 mod 4, while that of candidate 0 is odd.

If 2δ is nonzero at reporting precision, time 4 separates candidates 0 and 2 from all others. At most candidates 1 and 3 can remain tied; a fresh exact-period repeat of time 1 separates them. If δ has order two, time 4 still separates candidate 0. In the remaining group, candidates 1 and 3 have **the same coefficient target modulo 2^t**. Indeed the middle column of the inverse initial Vandermonde has denominator depth at most D−1: its Lagrange numerator is the negative sum of two odd roots, divisible by two. Multiplication by the order-two reporting discrepancy therefore vanishes modulo the target. The only remaining distinction is candidate 2 versus that common target, and a fresh repeat of time 2 supplies it. This is why trusting a rank or sampling mod 4 alone misses the adaptive improvement: the same finer read first screens by parity and then uses the surviving inverse column.

## Five reads cannot suffice

For roots (1,3,5), D=3. At t=1 the observation modulus is 16, and all time rows have period four because odd fourth powers are one mod 16. Enumerating the initial coefficient classes modulo 16 gives 256 different words, each with a well-defined coefficient target mod 2. The replay below rules out a five-read strategy with one lie. A state separates words with no disagreements from words with one disagreement, and updates them exactly for each reply, trying all four possible time classes. The first class can be time zero by shifting coefficients by powers of the roots. Its first reply can be zero by translating by a valid constant word, which preserves equality or inequality of candidate targets. Both symmetries preserve the physical fault budget. A false result is a complete adaptive lower bound, not a search over fixed banks.

Scale the hard words and every adversarial reply by 2^(t−1) to obtain the lower bound for arbitrary t at the same D=3. Prefixing h flagged erasures gives the h additional necessary reads; the exact-period retry strategy gives the matching upper bound.

```js
const A0=new Map();
for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
 const y=[a+b+c,a+3*b+5*c,a+9*b+25*c,a+27*b+125*c].map(x=>x%16),t=a%2+2*(b%2)+4*(c%2),old=A0.get(y.join());
 if(old&&old.t!==t)throw Error("unclean target");
 A0.set(y.join(),{y,t});
}
const A=[...A0.values()],bit=i=>1n<<BigInt(i),ALL=bit(A.length)-1n;
const Q=Array.from({length:4},(_,j)=>Array.from({length:16},(_,r)=>A.reduce((m,a,i)=>a.y[j]===r?m|bit(i):m,0n)));
const C=Array.from({length:8},(_,r)=>A.reduce((m,a,i)=>a.t===r?m|bit(i):m,0n));
const memo=new Map();
function win(a,b,L){
 const s=a|b;
 if(C.some(c=>(s&c)===s))return true;
 if(!L)return false;
 const key=L+":"+a+":"+b;if(memo.has(key))return memo.get(key);
 const ok=Q.some(U=>U.every(u=>win(a&u,(b&u)|(a&~u),L-1)));
 memo.set(key,ok);return ok;
}
if(A.length!==256||win(Q[0][0],ALL&~Q[0][0],4))throw Error("five-read policy");
```

The [prime-power adaptive budgets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8fc324663774a9d3a83c22e0b1cf237265cf7d3b/sources/project03-prime-power-cluster-exact-fixed-and-adaptive-fault-budgets.md), [sharp middle-column cancellation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/49559db16086ab2260de01f6a93e4f93aefd0bf9/sources/project03-cluster-one-wrong-sample-at-clean-precision.md), and [actual adaptive seam probes](https://github.com/eliottcassidy2000/math/blob/b14a5298c6064b0ed5106bb61d9cbcb84e436f8a/research/lonely-runner-four-coset-seam-adaptive-four-probes.md) jointly suggest the proof move: buy the cross-recurrence read before choosing which precise coefficient is still needed. This concerns finite fault-tolerant reconstruction, not noise in the Lean proof or the arithmetic rank of its actual roots.
