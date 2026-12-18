# All-weight single-tail Witt rank with the real carry and named slot caps

Consider the original three local vanishing tests in any homogeneous weight D, but restrict the polynomial to heads and **at most one first-tail factor**. The [first-weight-strip interval theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/476089576a590a1fc86c8df2bd5d9ff91940ee4c/sources/witt-first-tail-three-sector-unequal-thresholds-and-slot-caps.md) needed D<2p. In this linear-tail slice that bound on D can be removed: after passing to residue classes, the exact real-carry rank has a closed formula for every pair of named slot caps. Arbitrary raw thresholds, different exponents between sectors, and p-divisible exponents are allowed.

## Formula

Use odd p, heads x,y, tails J,K of weight p, and \(F(x,y)+A(x,y)J+B(x,y)K\) of total weight D, with \(d=D-p\). Let L,R be the original inclusive slot caps. For sector i of cut \(q_i\) and exponent \(e_i>0\), define
\[
 a_i=\lceil q_i/e_i\rceil,\qquad s_i=\left\lceil (q_i-p(e_i-\epsilon_i))/e_i\right\rceil_+,\qquad
 \epsilon_i=\begin{cases}0&p\mid e_i,\\1&p\nmid e_i.\end{cases}
\]
Take componentwise maxima if the same sector has multiple gates. The exact first-tail orders are e and \(p(e-\epsilon)\): in the p-divisible case the first binomial contribution moves past this tail, while its coefficient of the independent second Witt digit of the product partner is a unit after normalization. For the other case see the [source valuation calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/044fe39d1814ea6151dd117dcacbbbd2d04f08cb/sources/heraclitus-original-witt-local-jet-valuation-and-first-cancellation.md) and [p-divisible check](https://github.com/eliottcassidy2000/math/blob/7a9100e6b6003149ab36024752767e8506d2d32d/research/witt-p-divisible-three-sector-exact-cauchy-carry-loss.md).

Set u=x+y. Use the following x-exponent intervals, **after subtracting \(s_u\) from all upper endpoints**:
\[
\begin{aligned}
 F_0&=[\max(a_x,D-R),\min(D-a_y,L)-s_u],\\
 A_0&=[\max(s_x,d-R),\min(d-a_y,L-p)-s_u],\\
 B_0&=[\max(a_x,D-R),\min(d-s_y,L)-s_u].
\end{aligned}
\]
Reversed intervals are empty. Write \(\overline F,\overline A,\overline B\) for their sets of residue classes mod p, and \(r=a_u-s_u\). Then the exact dimension is
\[
 \boxed{|F_0|+|A_0|+|B_0|
 -\min(r,|\overline F|+|\overline A\cap\overline B|)
 -\min(r,|\overline A\cup\overline B|).}
\]
In particular the true carry can contribute an extra rank exactly when both tail intervals overlap in residue classes and the head interval alone does not fill the r-jet space.

## Derivative dual to the real carry

The first two sector tests produce the original intervals before shortening. In the third,
\[
 u^{s_u}\mid A,\qquad u^{a_u}\mid B-A,\qquad u^{a_u}\mid F+A C_p(x,y).
\]
Thus A, B **and F** are all divisible by \(u^{s_u}\). Dividing them shortens their upper endpoints: multiplication by \(u^{s_u}\) preserves the least x exponent and adds \(s_u\) to the greatest. The conditions that remain are the pair of r-jets \((F+A C_p,B-A)\), now using the divided polynomials with the displayed intervals. Here \(0\le r\le p\) by the formula for the orders (and the bound persists under maxima).

In the affine chart y=1, \(x=u-1\); hence after removing column signs head monomials are \((1-u)^i\). The carry in this chart is
\[
 C_p=\log(1-u)\pmod {u^p}
    =-\sum_{j=1}^{p-1}u^j/j.
\]
This is an identity of truncated polynomials over the field, not a characteristic-zero logarithm operation. The coefficient of \(u^j\) in \((1-u)^i\) is the degree-j polynomial \((-1)^j\binom{i}{j}\) in i, valid as a polynomial for \(j<p\). Multiplying by \(C_p\) gives its formal derivative with respect to i: this follows first over the rationals and then by reduction, with all denominators units through the r-jet. The dual nullspace of the pair of r-jets therefore consists of pairs of polynomials \(P(T),Q(T)\) of degree <r satisfying
\[
 P|_{\overline F}=0,\qquad Q|_{\overline B}=0,\qquad P'|_{\overline A}=Q|_{\overline A}.
\]

There is a key named-slot containment: \(A_0+p\subset F_0\) and \(B_0\subset F_0\) since \(a_i\le s_i+p\). So \(\overline A\cup\overline B\subset\overline F\) even if many actual exponents collide mod p. If \(|\overline F|\ge r\), necessarily P=0, and Q vanishes on the union. If \(|\overline F|<r\), the interpolation conditions on Q are independent: they prescribe values at fewer than r points. The only compatibility condition on P is \(P'=0\) at \(\overline A\cap\overline B\), already among its specified zeroes. Thus those points are genuine double roots of P. Their multiplicities add and the dual nullity is
\[
 (r-|\overline F|-|\overline A\cap\overline B|)_+
 +(r-|\overline A\cup\overline B|)_+ .
\]
Subtract the resulting jet rank from the polynomial carrier dimension. This proof retains the actual lower-order carry; replacing it by zero drops the derivative and can give a wrong count.

## Order 75: the complete small-cap single-tail ledger

At p=5, e_i=2 and q_i=75, caps (75,75) and (75,76) give zero at every weight in this slice. The positive dimensions for nearby caps are:

| Original caps | Positive weights and dimensions |
|---|---|
| (75,77) | 115: 1 |
| (76,76) | 114: 2; 115: 1; 116: 1 |
| (76,77) | 114: 2; 115: 3; 116: 2; 117: 1 |
| (77,77) | 114: 2; 115: 5; 116: 4; 117: 3; 118: 1 |

Interchanging the two caps gives the same dimensions. This recovers the [equal-cap floor and free module result](https://github.com/eliottcassidy2000/math/blob/f8d91564da3caac0933da1e24071af04636d775c/research/heraclitus-witt-order75-single-tail-free-module-cap-floor.md), and shows that increasing just one cap by two instead of both by one buys a single asymmetric direction. All unlisted weights vanish in this slice, not necessarily in the full six-coordinate problem. No assertion is made about either quadratic first tails or the actual second tail.

## Finite replay

The code builds the head and tail conditions before dividing by \(u^{s_u}\) and performs rank tests using the actual carry. This independently checks the residue formula at 14,000 slices, and prints a small order-75 table.
~~~js
function bin(n,k){
 if(k<0||k>n)return 0n;let u=1n;for(let i=1;i<=k;i++)u=u*BigInt(n+1-i)/BigInt(i);return u;
}
function test(p,n,e,q,L,R){
 const d=n-p, mod=x=>(x%p+p)%p, cs=Array.from({length:p+1},(_,i)=>i===0||i===p?0:Number((bin(p,i)/BigInt(p))%BigInt(p)));
 const binv=(i,j)=>Number(bin(i,j)%BigInt(p))*((i-j)&1?-1:1);
 const a=e.map((v,i)=>Math.ceil(q[i]/v)), s=e.map((v,i)=>Math.max(0,Math.ceil((q[i]-p*(v-Number(v%p!==0)))/v)));
 const ints=(l,r)=>l>r?[]:Array.from({length:r-l+1},(_,i)=>l+i);
 const H=ints(Math.max(a[0],n-R),Math.min(n-a[1],L));
 const A=ints(Math.max(s[0],d-R),Math.min(d-a[1],L-p));
 const B=ints(Math.max(a[0],n-R),Math.min(d-s[1],L));
 const A0=A.slice(0,Math.max(0,A.length-s[2])),B0=B.slice(0,Math.max(0,B.length-s[2]));
 const H0=H.slice(0,Math.max(0,H.length-s[2]));
 const regs=X=>new Set(X.map(i=>i%p));
 const f=regs(H0),aa=regs(A0),bb=regs(B0),ar= a[2]-s[2];
 const expect=H0.length+A0.length+B0.length-Math.min(ar,f.size+[...aa].filter(i=>bb.has(i)).length)-Math.min(ar,new Set([...aa,...bb]).size);
 const rows=[],N=H.length+A.length+B.length;
 for(let j=0;j<a[2];j++) {
  rows.push(H.map(i=>mod(binv(i,j))).concat(A.map(i=>mod(cs.reduce((x,c,t)=>x+c*binv(i+t,j),0))),B.map(()=>0)));
  rows.push(H.map(()=>0).concat(A.map(i=>mod(-binv(i,j))),B.map(i=>mod(binv(i,j)))));
  if(j<s[2]) rows.push(H.map(()=>0).concat(A.map(i=>mod(binv(i,j))),B.map(()=>0)));
 }
 let k=0;
 for(let j=0;j<N;j++){
  const t=rows.findIndex((x,i)=>i>=k&&x[j]);if(t<0)continue;
  [rows[t],rows[k]]=[rows[k],rows[t]];
  let v=1;while(mod(v*rows[k][j])!==1)v++;
  for(let i=k+1;i<rows.length;i++)if(rows[i][j]){const a=mod(v*rows[i][j]);for(let h=j;h<N;h++)rows[i][h]=mod(rows[i][h]-a*rows[k][h]);}
  k++;
 }
 if(N-k!==expect)throw Error(JSON.stringify({p,n,e,q,L,R,N,k,expect}));
 return expect;
}
let seed=5520;const next=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
let checked=0;
for(const p of [3,5,7,11,13,17,19])for(let i=0;i<2000;i++){
 const e=Array.from({length:3},()=>1+next(2*p)),q=e.map(v=>next(5*p*v+1));
 const D=next(6*p),L=next(6*p+1),R=next(6*p+1);
 test(p,D,e,q,L,R);checked++;
}
const row=(p,n,e,q,L,R)=>test(p,n,[e,e,e],[q,q,q],L,R);
console.log({checked,order75:Array.from({length:5},(_,j)=>[114+j,row(5,114+j,2,75,75,75),row(5,114+j,2,75,76,76),row(5,114+j,2,75,150,150)])});~~~
