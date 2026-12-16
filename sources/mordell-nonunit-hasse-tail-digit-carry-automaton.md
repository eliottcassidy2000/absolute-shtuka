# The nonunit Hasse tail is a two-register carry clock

The [full jet comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/745a8cb8f6d89c582aa9f90301c6accdc141c1e2/sources/mordell-marked-prefix-jet-fibers-all-unramified-charts.md) characterizes the finite nonunit tail by binomial valuations. It can be evaluated without scanning the depth, even when (D) is huge. The two necessary binary registers are the carry of (j+\ell) and the borrow of (D-j); a third register counts the carries against the valuation budget. This directly joins the Hasse read to the carry/borrow dictionary, rather than collapsing a nonunit into a unit period.

For (a=v_p(q)>0), a coefficient of the (n)-th power of (q+X) survives mod (p^k) iff for some (0\le j\le D), writing (n=j+\ell), we have
```
a ell + number of carries in j+ell (base p) <= k−1.
```
The carry count is Kummer's binomial valuation; it includes the carry from the last processed digit. Beyond that digit both inputs are zero so no further carry is possible. Only (0\le\ell\le\lfloor(k-1)/a\rfloor) need be tried. For each ell, maximize j by scanning least significant digits first. At each digit retain just the largest partial j per state (carry, borrow, spent). Future transitions see only the state and position, so a smaller prefix in the same state can never help. The borrow must end zero. Within each digit, the output registers are constant between the two transitions (x=p-\ell_i-\mathrm{carry}) and (x=D_i-\mathrm{borrow}+1). Only the largest digit in each interval need be tested, at most three candidates. Return the maximum j+ell. This is the first *prefix index* at which the tail starts, since (P_i) has reached the tail when power (i+1) vanishes, and vanishing powers stay zero.

The arithmetic operation count is (O(k(1+\lfloor(k-1)/a\rfloor)\log_p(D+k+2))); there is no factor D or p. For (q=0) the index is just D. At precision two and a=1 the answer simplifies to (D+\mathbf{1}_{p\nmid(D+1)}): the only extra candidate has ell=1 and requires no carry. For example, at D=1,000,000,000, p=3, a=1, k=24 the exact index is 1,000,000,022. The replay compares 11,040 small cases with direct expansion. Use BigInt for depths or digit products beyond the exact JS integer range.

This is an exact local finite-tail algorithm. It does not compare unrelated Mordell charts or prove the global height estimate.

```js
function tail(D,k,p,a){
 if(a===Infinity)return D;
 function digits(n){const d=[];do{d.push(n%p);n=Math.floor(n/p)}while(n);return d;}
 const dd=digits(D);let best=D;
 for(let l=1;l<=Math.floor((k-1)/a);l++){
   const ll=digits(l),w=Math.max(dd.length,ll.length),B=k-1-a*l;
   let state=new Map([[0,0]]),pow=1;
   for(let i=0;i<w;i++,pow*=p){
     const next=new Map(),d=dd[i]??0,c=ll[i]??0;
     for(const [key,v] of state){
       const carry=key&1,borrow=(key>>1)&1,r=key>>2;
       for(const x of new Set([p-1,d-borrow,p-c-carry-1].filter(x=>x>=0&&x<p))){
         const cy=+(x+c+carry>=p),by=+(d-x-borrow<0),nr=r+cy;
         if(nr>B)continue;
         const K=4*nr+2*by+cy,V=v+x*pow;
         if(!next.has(K)||next.get(K)<V)next.set(K,V);
       }
     }
     state=next;
   }
   for(const [key,j] of state)if(!(key&2))best=Math.max(best,j+l);
 }
 return best;
}
function brute(D,k,p,a){
 for(let n=1;;n++){
  let c=1n,live=false;
  for(let j=0;j<=Math.min(D,n);j++){
   if(j)c=c*BigInt(n-j+1)/BigInt(j);
   let r=0,t=c;
   while(t%BigInt(p)===0n){r++;t/=BigInt(p);}
   if(r+a*(n-j)<k)live=true;
  }
  if(!live)return n-1;
 }
}
let checks=0;
for(const p of [2,3,5,7,13])for(let D=0;D<=45;D++)for(let a=1;a<=4;a++)for(let k=1;k<=12;k++){
 const T=tail(D,k,p,a);if(T!==brute(D,k,p,a))throw Error([D,k,p,a,T]);
 if(k===2&&a===1&&T!==D+Number((D+1)%p!==0))throw Error('two-digit law');
 checks++;
}
if(checks!==11040)throw Error('checks');
```
