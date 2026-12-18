# The second saving in an unramified full Hasse packet

Take residue field size q=p^f for odd p, all q centers at common depth v≥1, and m=p^s reads per center (s≥1). Suppose f does not divide s and write e=s mod f, j=p^e. Write the normalized lift polynomial modulo p² as
```
Q(X) = X^q − X + p G(X),   deg G < q.
```
The coefficients of G below are read in F_q. If the normalized center at a residue a is its Teichmüller lift plus p λ_a modulo p², then G(a)=λ_a. Thus arbitrary first lift digits give an arbitrary polynomial G of degree <q.

The [prime-power packet law](https://github.com/eliottcassidy2000/abstract-structures/blob/27facd29f900e6c65f1f543719b06697e9406b70/abstract-concepts/witt-full-residue-packet-prime-power-hasse-digit-saving.md) proves that the saving D from the generic worst Smith loss v(qm−1) is at least s+1 in this range. The next question has an exact answer:

- If e=f−1, **D=s+1 for all lifts and all depths**. At depths v≥2, at least p^(f−1) named centers realize this worst loss. Any specified p^(f−1) labels can be made exactly the bottleneck set by choosing the first lift digits.
- If e<f−1 and v≥2, **D≥s+2 exactly when G^[j]=0**, with the superscript denoting a Hasse derivative. Equivalently, every exponent with nonzero coefficient in G has base-p digit e equal to zero. Otherwise D=s+1. For independent uniform first lift digits the probability of saving the extra digit is q^(-(q−q/p)).
- The same classification of the global saving holds at v=1, except when p=3 and e=1: in that case **D=s+1 regardless of lifts**, because a lower jet supplies the worst loss even when the top jet cancels.

These statements price a local inverse matrix, not a global shtuka gluing map.

## Top inverse coefficient

At center a define H(z)=Q(u_a+z)/(z Q'(u_a)); then H≡H_0=1−z^(q−1) mod p and H=H_0+pK. By the [marked inverse formula](https://github.com/eliottcassidy2000/abstract-structures/blob/35e3d7b6d8da4eeb12f8ad4ddf9bf33b76faf880/abstract-concepts/witt-many-center-hermite-worst-smith-precision.md), use b_r=[z^r]H^(−m). In the truncated series ring modulo p^(s+2),
```
H^(−m) = H_0^(−m) (1 − p^(s+1) K/H_0).
```
Indeed the higher terms have valuation at least s+l−v_p(l)≥s+2 for l≥2. Mod p and below degree m, H_0^(−m) is 1. Its exact coefficients are supported at multiples of q−1, but m−1 is not such a multiple. Since m−1≡j−1 mod q−1 and deg K≤q−1, the coefficient b_(m−1) divided by p^(s+1) reduces to −K_(j−1).

For j=p^e, the actual reduction of K_(j−1) is
```
−(binom(q,j)/p) a^(q−j) − G^[j](a).
```
Here Q'(u_a)≡−1 mod p, and the binomial coefficient is divisible by p. Its quotient by p is a unit exactly at e=f−1. In that case the fixed leading term has degree q−j, while G^[j] has degree at most q−1−j, so the obstruction cannot vanish at all q residues. At e=f−1 the Hasse derivative maps onto *every* polynomial of degree ≤q−1−j by Lucas, so one can arrange its sum with the fixed term to be a constant times the product of the q−j linear factors at the non-bottleneck labels. For e<f−1 only the derivative term remains. Its rank is q−q/p by exactly the nonzero digits in Lucas's rule, giving the probability.

## Why lower jets do not spoil the test

Write r=m−1−d. The logarithmic derivative gives valuation at least max(0,s−v_p(r)) for r>0. At v≥2 every d≥1 therefore pays at least s+2, using v_p(r)=v_p(d+1) for 0<r<m; the constant coefficient also pays at least s+2. At depth one, d≥3 still pays at least s+2. For d=1 the index m−2 is prime to p and not divisible by q−1, so the mod-p^(s+1) equality to H_0^(−m) supplies the missing digit. For d=2 only p=3 can tie: then r=m−3 has valuation 1 when s≥2 and q−1 divides r exactly when e=1. In that case the base binomial coefficient has valuation s−1 (use the product formula for binom(p^s+l−1,l), 0<l<p^s). When m=3 the constant coefficient gives the same tie. Otherwise the lower index supplies no competing s+1.

## Exact replay

The implementation uses truncated integer arithmetic in unramified rings, canonical lifts and two explicit perturbations, and checks whether the saving is exactly s+1 or at least s+2. The truncated valuations are not claimed as exact above the last precision digit.

```js

function audit(){
let total=0,rows=[];
for(const [p,f,F,s] of [[3,2,[1,0],1],[3,2,[1,0],3],[3,3,[1,2,0],1],[3,3,[1,2,0],2],[5,2,[2,0],1]]){
const q=p**f,m=p**s,n=p**(s+2),e=s%f,j=p**e;
const red=x=>(x%n+n)%n;
const z=()=>Array(f).fill(0),one=z();one[0]=1;
const add=(a,b)=>a.map((x,i)=>red(x+b[i])),scale=(a,t)=>a.map(x=>red(x*t));
const mul=(a,b)=>{const u=Array(2*f-1).fill(0);for(let i=0;i<f;i++)for(let j=0;j<f;j++)u[i+j]+=a[i]*b[j];for(let k=2*f-2;k>=f;k--)for(let i=0;i<f;i++)u[k-f+i]=red(u[k-f+i]-F[i]*u[k]);return u.slice(0,f).map(red);};
const pow=(a,h)=>{let r=one;while(h){if(h%2)r=mul(r,a);h=Math.floor(h/2);if(h)a=mul(a,a);}return r;};
const val=a=>{let k=0,b=a;while(k<s+2&&b.every(x=>x%p===0)){k++;b=b.map(x=>x/p);}return k;};
const inv=a=>pow(a,(q-1)*p**(s+1)-1);
const bin=(N,K)=>{let a=1n;for(let i=1;i<=K;i++)a=a*BigInt(N-i+1)/BigInt(i);return Number(a%BigInt(n));};
const canon=Array.from({length:q},(_,i)=>{let a=Array.from({length:f},(_,k)=>Math.floor(i/p**k)%p);for(let t=0;t<s+2;t++)a=pow(a,q);return a;});
for(let seed=0;seed<3;seed++){
 const U=canon.map((a,i)=>seed===0?a:seed===1?add(a,scale(pow(a,j),p)):add(a,[p*(i*i+1),...Array(f-1).fill(0)]));
 let minima=[Infinity,Infinity],seen=false;
 for(let i=0;i<q;i++){
  let H=[one];const factors=[];
  for(let k=0;k<q;k++)if(i!==k){
    const d=inv(add(U[i],scale(U[k],-1)));factors.push(d);
    if(H.length<=j-1)H.push(z());for(let h=H.length-1;h>0;h--)H[h]=add(H[h],mul(H[h-1],d));
  }
  if(val(H[j-1])===1)seen=true;
  let B=Array(m).fill(null).map(z);B[0]=one;
  for(const d of factors){let powD=one,col=[one];for(let h=1;h<m;h++){powD=mul(powD,scale(d,-1));col.push(scale(powD,bin(m+h-1,h)));}
    const out=Array(m).fill(null).map(z);
    for(let a=0;a<m;a++)for(let b=0;b+a<m;b++)out[a+b]=add(out[a+b],mul(B[a],col[b]));
    B=out;
  }
  for(let v=1;v<=2;v++)for(let k=0;k<m;k++)minima[v-1]=Math.min(minima[v-1],(m-1-k)*v+val(B[k]));
 }
 const expected=e===f-1||seed===1;
 if(seed<2&&seen!==expected)throw Error("H coefficient");
 for(let v=1;v<=2;v++){const hit=seen||(p===3&&e===1&&v===1);if((minima[v-1]===s+1)!==hit||minima[v-1]<s+1)throw Error(JSON.stringify({p,f,s,e,seed,minima,hit,v}));total++;}
 rows.push([p,f,s,seed,seen,...minima]);
}}
return {total,rows};
}
if(audit().total!==30)throw Error("audit count");
```
