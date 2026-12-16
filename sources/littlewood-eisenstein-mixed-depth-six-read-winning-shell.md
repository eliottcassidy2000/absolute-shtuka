# The Eisenstein winning shell takes six reads with mixed depth increments

Use the [Eisenstein angular shell](https://github.com/eliottcassidy2000/absolute-shtuka/blob/04f6662e0051d89630f0b9b7c58ab2577fb15d0c/sources/bombieri-lang-eisenstein-winning-shell-lag-correlations.md). On a circle of length (ell=pi/3), the rational norm-three witness beats the norm-one witness exactly in (I=(0,eta)), for (eta=arctan(sqrt3/7)). A one-digit precision raise at 7 (step A) rotates the angle by (u=arctan(sqrt3/5)). A one-digit raise at 349 (step B) rotates by (-w=-arctan(3sqrt3/37)).

**Exact:** test the initial depth, then raise exactly one of the two precisions between tests. To force a strict norm-three win for every unknown initial angle, the least worst-case number of tests is **six**. The only optimal five-step words are **AABAA, ABAAB, BAABA**. The first has the best mean time among worst-case optimal policies: exactly (5-9eta/ell), about **2.9153** tests for a uniform initial phase. On pure 7 and pure 349 rails the corresponding worst cases are ten and seven tests. Taking one digit at both primes between tests, which is a different price convention, also gives six tests.

## Proof by a circle cover

For a word of depth steps, take partial angles from the empty prefix through the whole word. The starting phases hit by at least one test are a union of translates of (I) by the negatives of these partial angles. Negating all partial angles leaves the circular gap multiset unchanged. If those gaps are (d_i), coverage measure is (sum_imin(d_i,eta)), and *every phase* is covered precisely when the largest gap is strictly less than (eta). Equality would leave an uncovered endpoint because the winning arc is open.

The finite comparison below checks all depth words of lengths 0–5. In particular the best possible maximum gap at four steps is (u>eta), so five tests are not enough. Every shorter cover could be extended to four steps, hence it is enough to rule out those sixteen four-step words. A positive uncovered gap also contains genuinely attainable starting phases because a single prime rail is dense (as in the cited angular frequency proof). An adaptive policy cannot improve the worst case: before the first win, it receives only the same loss report, so its failure path is one of these words.

For AABAA the covered lengths after the first five tests are (eta,2eta,3eta,2eta+u,eta+ell-u). Their sum is (9eta+ell). The expected number of tests is the sum of the five intermediate loss probabilities plus one. The other attaining words have means about 3.1066 (ABAAB) and 3.2032 (BAABA). The replay also tests the pure rails, the both-precision rail, and the formal (u+w) rail (forward at 7 and backward at 349 where defined), whose maximum gap closes on test nine.

## Certified comparisons

The replay uses integer approximations to each angle in units of (10^{-9}), with absolute errors less than one unit. It certifies these input bounds with rational arithmetic: square-root bracketing, the alternating arctangent series, and Machin's identity for (pi). In at most ten tests, a normalized partial angle has at most 18 appearances of (u,w) and at most five copies of (ell), so its error is at most 23 units. All order and gap comparisons are separated by at least 200 units, and the mean comparison has a still larger margin. The decimal means are illustrations, not what establishes optimality.

The result is about the choice of a marked rational shell as precision grows. It does not give a descent process for the original pinned affine coefficient, a projective matrix basis optimum, or a shtuka identification.

```js

const Q=10n**15n;
function arctan(x){
 let l=0n,h=0n;
 for(let j=0;j<20;j++){
  let n=x**BigInt(2*j+1),d=BigInt(2*j+1)*Q**BigInt(2*j),a=n/d,b=(n+d-1n)/d;
  if(j%2){l-=b;h-=a;}else{l+=a;h+=b;}
 }
 let n=x**41n,d=41n*Q**40n;
 return [l,h+(n+d-1n)/d];
}
const root=[1732050807568877n,1732050807568878n];
if(root[0]**2n>=3n*Q**2n||root[1]**2n<=3n*Q**2n)throw Error("sqrt");
function at(a,b){return [arctan(a*root[0]/b)[0],arctan((a*root[1]+b-1n)/b)[1]]}
const [b0,b1]=at(1n,7n),[a0,a1]=at(1n,5n),[c0,c1]=at(3n,37n);
const xy=arctan(Q/5n),zzlo=arctan(Q/239n),zzhi=arctan((Q+238n)/239n);
const L0=(16n*xy[0]-4n*zzhi[1])/3n,L1=(16n*xy[1]-4n*zzlo[0]+2n)/3n;
const K=10**9,L=1047197551,B=242563874,A=333473172,W=139524076;
for(const [l,h,v] of [[L0,L1,L],[b0,b1,B],[a0,a1,A],[c0,c1,W]]){
 const e=BigInt(v)*10n**6n;
 if(e-10n**6n>l||e+10n**6n<h)throw Error("certified angular error");
}
const mod=x=>(x%L+L)%L;
function stats(seq){
 let x=0,S=[0];for(const a of seq){x+=a;S.push(mod(x));}
 S.sort((a,b)=>a-b);
 if(S.some((v,i)=>i>0&&(v-S[i-1]<200||L-v<200)))throw Error("unstable circle ordering");
 const gaps=S.map((x,i)=>(S[i+1]??S[0]+L)-x), g=Math.max(...gaps);
 if(Math.abs(g-B)<200)throw Error("unstable coverage");
 return [g,gaps.reduce((a,b)=>a+Math.min(b,B),0)];
}
function words(n){return n===0?[""]:words(n-1).flatMap(w=>[w+"A",w+"B"])}
const reps=w=>[...w].map(c=>c==="A"?A:-W);
for(let n=0;n<5;n++)if(words(n).some(w=>stats(reps(w))[0]<B))throw Error("shorter path");
const ok=words(5).filter(w=>stats(reps(w))[0]<B);
if(ok.join()!=="AABAA,ABAAB,BAABA")throw Error("optimal words");
for(const a of [A,-W,A-W,A+W]){
 let n=1;while(stats(Array(n-1).fill(a))[0]>B)n++;
 if(n!==new Map([[A,10],[-W,7],[A-W,6],[A+W,9]]).get(a))throw Error("rail");
}
const E=ok.map(w=>[w,L*6-Array.from({length:5},(_,i)=>stats(reps(w.slice(0,i)))[1]).reduce((a,b)=>a+b)]);
if(!(E[0][1]+6000<E[1][1]&&E[0][1]+6000<E[2][1]))throw Error("mean ordering");

```
