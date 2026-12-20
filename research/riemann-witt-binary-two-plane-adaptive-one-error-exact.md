# Four-dimensional binary two-plane recovery still needs 14 reads with feedback

The [fixed-bank optimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/73335bd89f67c8675117cf2ac97ce8732a2a9c8d/research/riemann-witt-two-plane-fixed-one-error-budget.md) is 14. An exact finite minimax certificate shows that in F₂⁴ even adaptive membership reads, with arbitrary repeats and one wrong report, need **14**. This contrasts with the noiseless 9-versus-10 adaptive/fixed split.

Record (A,B), the disjoint candidate sets with zero or one mismatch respectively. If Y is the set of planes containing the queried point, the yes successor is (A∩Y,(B∩Y)∪(A\Y)); the no branch swaps Y and its complement. A state wins iff some query has both successors winning, except a state with at most one viable candidate already wins. With d reads remaining, (d+1)|A|+|B|>2^d forbids winning: a zero-mismatch candidate yields d+1 distinct possible transcripts (truthful or one flip at a chosen position) and a one-mismatch candidate yields one. A shorter decision tree may be padded to length d without losing correctness. At the initial state all nonzero points are equivalent under GL(4,2), so only the first is necessary. In a later state all 15 points, including repeats, are tried.

The depth 13 branch is false, while 14 is true, agreeing with the analytic fixed construction. Replay in JavaScript:
```js
function replay(){
const planes=[];for(let a=1;a<16;a++)for(let b=a+1;b<16;b++)if((a^b)>b)planes.push([a,b,a^b]); const cols=Array.from({length:15},(_,i)=>planes.reduce((m,P,j)=>P.includes(i+1)?m|1n<<BigInt(j):m,0n));const ALL=(1n<<35n)-1n;function c(x){let i=0;while(x){x&=x-1n;i++;}return i;} const memo=new Map();let calls=0;function f(A,B,d){if((A|B)===0n||((A|B)&((A|B)-1n))===0n)return true;if(!d||c(A)*(d+1)+c(B)>2**d)return false;const key=(A|(B<<35n)|(BigInt(d)<<70n));if(memo.has(key))return memo.get(key);calls++;let rs=[];for(let i=0;i<15;i++){if(A===ALL&&i)break;let Y=cols[i],N=ALL^Y, ay=A&Y,an=A&N,by=(B&Y)|an,bn=(B&N)|ay;
let w=c(ay)*d+c(by),z=c(an)*d+c(bn);if(Math.max(w,z)<=2**(d-1))rs.push([ay,by,an,bn,Math.max(w,z)]);}rs.sort((a,b)=>a[4]-b[4]);for(const [ay,by,an,bn] of rs)if(f(ay,by,d-1)&&f(an,bn,d-1)){memo.set(key,true);return true;}memo.set(key,false);return false;}const result=[];for(let d=8;d<=14;d++){const yes=f(ALL,0n,d);result.push([d,yes,calls,memo.size]);if(yes)break;}return result;
}
const result=replay();
if(result.find(a=>a[0]===13)[1] || !result.find(a=>a[0]===14)[1])throw Error("budget");
console.log(result);
```
The search visits 239,649 memo states through depth 13 with the included pruning and ordering. This certifies the one-error time bound in dimension four, not a lower bound for adaptive reads in all dimensions.
