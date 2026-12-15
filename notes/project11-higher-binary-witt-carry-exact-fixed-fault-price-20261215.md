# Exact fixed read budget for the higher binary Witt carry

Continue the [first-carry phase calculation](https://github.com/eliottcassidy2000/math/commit/cbd34dc23bd20a563f3f683067844b5ab5b000b8) and [its fault analysis](https://github.com/eliottcassidy2000/math/commit/5646bf079582c873c87bb8b8cdc2244bfd29f9a3). Let L=2^j, j≥1. On m free binary inputs, a reliable report gives the low residue |x|≡s mod L; determine bit j of the Hamming weight |x| by separately faultable fixed XORs. A known additive offset from higher coordinates can be removed, changing the recorded residue and adding a known correction to the target.

**Theorem.** For m≥max(L,3L−5) and distance demand D=2e+f+1≤L (e errors, f erasures), the exact cost is **m−L+D−1** in the special phase m even and s≡m/2 mod L, and **m−L+D** otherwise. For eight free bits and L=4, the clean costs are 4 and 5; against one lie they are 6 and 7. At L=2 this reproduces the first-carry clean phase split without claiming coverage of one lie there.

## Exact forbidden differences

A shift of weight t is forbidden if some opposite-output promises differ by that shift. Put i ones on its support and b off it. The two weights are i+b, t−i+b. Their residues agree and the next bit differs exactly if t−2i≡L mod 2L and b≡s−i mod L. The first congruence admits i∈[0,t] iff t is even and t≥L; all such i have residue (t−L)/2 mod L. The second admits b∈[0,m−t] iff the least residue of s−(t−L)/2 mod L is ≤m−t. This gives the exact forbidden weights for any width. In particular every even weight from L to m−L+1 is forbidden.

## Clean lower bound and special phase

The kernel of any clean linear bank avoids those differences. Its even part E accounts for all constraints; adjoining one odd direction raises dimension by one without creating an even difference. Let k=L−2. Every vector in E is low (weight ≤k) or high (complement weight ≤k). Two low vectors sum to weight at most 2k < m−L+2, below the high band, so the low vectors U form a subspace. Two high vectors differ by a low vector, so E has at most one high coset over U. Also dim U≤k, by setting all information coordinates of a systematic basis to one.

For equality dim U=k, that same all-ones test forces the sum of the tail rows of a systematic generator to vanish. Omitting one information bit then leaves room for at most one tail bit; even parity forces exactly one. Each used tail column is assigned an even number of basis rows. Thus U is the direct sum of even-weight codes on disjoint odd blocks, with total (block size minus one) equal to k, and zeros on unused coordinates. This also covers U=0 when k=0.

To obtain dim E=k+1, complement its high coset so that every resulting weight is ≤k. On each odd block the maximum is either the full block size (odd block parity) or block size minus one (even block parity). Any odd block parity or any 1 outside the blocks would exceed k. Hence the high coset is exactly the all-ones vector plus U. It requires even m, and contains every weight m−2u, 0≤u≤L/2−1, since the disjoint even blocks attain all even weights through k. Writing δ=(s−(m−L)/2) mod L, the forbidden test on these weights becomes ((δ+u) mod L)≤2u. Avoiding that at u=L/2−1 forces δ=L/2, which suffices for every smaller u. Equivalently s≡m/2 mod L. Conversely use U even on any L−1 sites (zero outside), add the all-ones vector only in that special phase, then add an odd vector outside the even space. The resulting clean ranks are m−L and m−L+1.

## Sharp construction with faults

Any successful bank must separate opposite outputs by distance D. Puncture arbitrary D−1 reads to obtain a clean bank, giving the lower bound “clean rank + D−1.”

In the ordinary phase omit L−D coordinates and read the rest. All forbidden shifts weigh at least L. In the special phase the all-ones complement preserves both the promised phase and the target: m−2s≡0 mod 2L. Pick one anchor, read each other coordinate relative to it, and again omit L−D of those reads. The anchor-normalized difference for opposite outputs has weight t or m−t, both ≥L and all away from the anchor. Both banks retain distance D and attain the lower bound. The decoder need not recover the individual input bits.

The replay tests 294,624 exact forbidden-weight predictions, searches 56 small kernel charts, and checks 300,200 distance inequalities for the fault constructions. This is a local calculation of marked binary carry information in W(F₂)=Z₂, not the cost with adaptive probes, odd characteristic, or a cross-prime construction.

```js
const assert=require('node:assert/strict');
const mod=(x,d)=>((x%d)+d)%d;
const pop=x=>{let w=0;for(;x;x&=x-1)w++;return w;};
function forbidden(m,L,s,t){
 return !(t&1)&&t>=L&&mod(s-(t-L)/2,L)<=m-t;
}
let weightTests=0,charts=0,kernelChecks=0;
for(const L of [2,4,8,16,32])for(let m=1;m<=96;m++)for(let s=0;s<L;s++){
 const seen=Array(m+1).fill(false);
 for(let a=s;a<=m;a+=L)for(let b=s;b<=m;b+=L){
  if(((a-b)/L)%2===0)continue;
  for(let k=Math.max(0,a+b-m);k<=Math.min(a,b);k++)seen[a+b-2*k]=true;
 }
 for(let t=0;t<=m;t++){assert.equal(seen[t],forbidden(m,L,s,t));weightTests++;}
 if(m<Math.max(L,3*L-5))continue;
 const extra=!(m&1)&&s===mod(m/2,L),u=L-2;
 for(let i=0;i<=u;i+=2){
   assert(!seen[i]);
   if(extra)assert(!seen[m-i]);
 }
 charts++;
}
function maxEven(m,L,s){
 const allowed=Array.from({length:1<<m},(_,i)=>i).filter(x=>!(pop(x)&1)&&!forbidden(m,L,s,pop(x)));
 let candidates=allowed.slice(1), best=0;
 function rec(U,d,start){
   best=Math.max(best,d);
   for(let j=start;j<candidates.length;j++){
    let x=candidates[j];if(U.includes(x)||!U.every(y=>!forbidden(m,L,s,pop(x^y))))continue;
    rec([...U,...U.map(y=>x^y)],d+1,j+1);
   }
 }
 rec([0],0,0);return best;
}
for(const [L,lim] of [[2,13],[4,11]])for(let m=L;m<=lim;m++)for(let s=0;s<L;s++){
 const d=maxEven(m,L,s);
 if(m>=Math.max(L,3*L-5))assert.equal(d,L-2+ +(!(m&1)&&s===mod(m/2,L)));
 kernelChecks++;
}
console.log({weightTests,charts,kernelChecks});
let noiseChecks=0;
for(const L of [2,4,8,16])for(let m=Math.max(L,3*L-5);m<=80;m++)for(let s=0;s<L;s++){
 const extra=!(m&1)&&s===mod(m/2,L);
 for(let t=0;t<=m;t++)if(forbidden(m,L,s,t))for(let D=1;D<=L;D++){
  const weight=extra?Math.min(t,m-t):t;
  assert(weight-(L-D)>=D);
  noiseChecks++;
 }
}
console.log({noiseChecks});
```
