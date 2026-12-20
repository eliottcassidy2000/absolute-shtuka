# Optimal two-jet precision near a radix power, with no separation threshold

**Proved.** Take the [two-site Hasse reading menu](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a413b7e261efaa84d3253cfffed17c8122ba3363/research/fermat-project11-two-witt-jets-pascal-carry-precision.md) at nodes \(x,y\in\mathbb Z_p\) with \(J=v_p(y-x)\ge1\). Put \(N=k+l-2=P+s\), \(P=p^m\), \(m\ge1\), \(0\le s<p\), and set \(A=k-1,\ B=l-1=N-A\). Then the minimum possible largest Smith exponent among all splits is
\[
(N+1)J-\min\bigl((s+1)J,\ m-\mathbf1_{s=p-1}\bigr).
\]
This holds even when \(J\le\lfloor\log_p(N)\rfloor\) and the final Pascal coefficient alone gives the wrong answer.

If the optimal saving is \(D>0\), there are exactly \(P-(s+1)p^{D-1}\) optimal ordered splits. To count them, use the central interval \([s+1,P-1]\) and exclude each block of \(s+1\) choices starting at a nonzero multiple of \(p^{m-D+1}\) below \(P\). The excluded blocks are disjoint. When \(D=0\), all \(N+1\) splits tie. The pure-power case \(s=0\) also appears in the [independent radix-power calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5e08db8a3d1137ce83ae06f6c806a49c838e45f2/research/euclid-two-witt-jets-optimal-splits-at-all-separations.md).

More precisely, a noncentral split \(A\le s\) or \(B\le s\) has loss \((N+1)J\). A central split \(s<A<P\) has loss
\[
(N+1)J-\min\left((s+1)J,\ m-\max_{0\le i\le s}v_p(A-i)\right).
\]
So all optimal splits can be read off from a single marked interval of low digits, not a search through the inverse columns.

## The two controlling rows

Write the exact inverse-column formula as the maximum of \((n+1)J-v_p\binom nA\) for \(A\le n\le N\) and the analogous \(B\)-list. At a central split row \(P-1\) occurs in both lists. Its binomials are units, since every digit of \(P-1\) equals \(p-1\); hence it contributes \(PJ\). No earlier row can beat it.

For \(n=P+t,\ 0\le t\le s\), dividing the product formula for \(\binom{P+t}{A}\) by that for \(\binom PA\) gives
\[
v_p\binom{P+t}{A}=m-\sum_{i=0}^{t}v_p(A-i).
\]
Indeed \(v_p\binom PA=m-v_p(A)\); every new numerator \(P+i\), \(1\le i\le t\), is a unit; and \(v_p(P+i-A)=v_p(A-i)\). Since \(t<p\), at most one term in that sum is nonzero. The same formula holds at \(B\). For the two lists together the cost at these rows is nondecreasing in \(t\), because the linear depth reward increases and the valuation cannot increase. Therefore the only other controlling row is \(N\). There its two binomials agree by symmetry. For a noncentral split the final binomial is a unit directly by Lucas, proving the separate edge formula.

If \(s<p-1\), the central interval can avoid multiples of \(p\), e.g. \(A=s+1\). If \(s=p-1\), it must include one but can have maximum valuation exactly one at \(A=p\) when \(m\ge2\). The remaining case \(m=1,s=p-1\) has no central split and no carry discount. This yields the optimum stated above.

## What goes wrong with maximizing carries alone

For \(p=2,N=16,J=1\), the final row has a split with four carries, which would predict 13 lost digits. Row 15 is carry-free for every central split and raises the optimum to **16 lost digits**. More generally at \(N=p^m\) the carry saving saturates at \(\min(J,m)\). Both physical separation and the named earlier row survive as separate budgets, like the [older residue-tree precision split](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652599f5f2b884fe56a005). The inverse columns price actual supplied Hasse derivatives, not derivatives derived from unsplit values or global descent.

## Exact replay

14,580 split comparisons over \(p=2,3,5,7\), using integer factorial valuations.

```js
function val(n,k,p){let v=0;for(let q=p;q<=n;q*=p)v+=Math.floor(n/q)-Math.floor(k/q)-Math.floor((n-k)/q);return v;}
function E(N,A,p,J){
 const B=N-A;let best=0;
 for(let t=0;t<=B;t++)best=Math.max(best,(A+1+t)*J-val(A+t,t,p));
 for(let t=0;t<=A;t++)best=Math.max(best,(B+1+t)*J-val(B+t,t,p));
 return best;
}
let checks=0;
for(const p of [2,3,5,7])for(let m=1;p**m<=250;m++)for(let s=0;s<p;s++)for(let J=1;J<=5;J++){
 const P=p**m,N=P+s,wantBest=(N+1)*J-Math.min((s+1)*J,m-Number(s===p-1));let best=Infinity;
 for(let a=0;a<=N;a++){
  let expect=(N+1)*J;if(s<a&&a<P){
   let M=0;for(let i=0;i<=s;i++){let b=a-i,j=0;while(b%p===0){b/=p;j++}M=Math.max(M,j);}
   expect-=Math.min((s+1)*J,m-M);
  }
  const got=E(N,a,p,J);if(got!==expect)throw Error([p,m,s,J,a,got,expect]);best=Math.min(best,got);checks++;
 }
 if(best!==wantBest)throw Error('optimum');
}
console.log(checks);
```
