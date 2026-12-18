# Exact first-tail Witt intersection with unequal named slot caps

The [uncapped first-tail formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0f23da7b6e97cb31318353a7bd7247d49210d738/sources/witt-first-tail-three-sector-all-thresholds-exact.md) counts all three original local tests below integral weight 2p. Here the two original slot caps can bind and need not be equal. The three sectors may also have different exponents and raw thresholds, or finitely many tests in each sector. This differs from the [small-positive all-weight result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b08b426678d39107ab5db8aa029d169dd1f4216/sources/hardy-witt-three-sector-small-positive-cut-with-slot-bounds.md): the present weights are limited to the first tail, but the thresholds are unrestricted.

## Formula

Use p odd, \(0\le n<2p\), first coordinates \(x,y\) and second coordinates \(J,K\) of weight p. Set \(d=n-p\). A polynomial is \(F(x,y)+A(x,y)J+B(x,y)K\). The three original directions are \(x,y,u=x+y\), via the [source matrices](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L15-L37). Write \(L,R\) for the upper integral weight caps in the original X and Y slots, not rotated slots.

For a raw threshold \(q_i\ge0\) at exponent \(1\le e_i<p\), put
\[
 a_i=\lceil q_i/e_i\rceil,\qquad
 s_i=\max(0,\lceil (q_i-p(e_i-1))/e_i\rceil).
\]
Use coordinate subscripts \(x,y,u\). If several exponents are tested, take the maximum of the a cutoffs and separately the maximum of the s cutoffs for that same sector. This uses the exact first-tail valuation: the collapsing head has order e and its first tail has order p(e−1). In the depth-two Lean notation raw thresholds are \(p g_i\); the argument also applies to the first-tail strip at greater depth using the corresponding \(p^m g_i\).

Define intervals of integer **x exponents**:
\[
\begin{aligned}
 I_F&=[\max(a_x,n-R),\min(n-a_y,L)],\\
 I_A&=[\max(s_x,d-R),\min(d-a_y,L-p)],\\
 I_B&=[\max(a_x,n-R),\min(d-s_y,R_B)],\qquad R_B=L.
\end{aligned}
\]
A reversed interval is empty. Write \(I'_A,I'_B\) for those same tail intervals with their upper endpoints reduced by \(s_u\); let \(M=|I_F|\). Then the exact dimension is
\[
 \boxed{(M-a_u)_+ + |I'_A|+|I'_B|
      -\min\bigl(a_u-s_u,\ |I'_A\cup I'_B|\bigr).}
\]
At \(p=5,e_i=2,q_i=5\), the first nonzero weight below 10 is 9 and its dimension is two with caps (6,6). Changing either cap to 5 at weight 9 eliminates both directions. This is an integer source threshold for depth two, not merely a lowest-positive raw cut.

## Why the carry lifts even with both slot caps binding

In the first two sectors the displayed intervals follow by applying each vanishing bound and each original slot cap to every monomial. In the shear chart, \(U_1=J+K-C_p(x,y)\), where \(C_p=((x+y)^p-x^p-y^p)/p\) is first computed integrally. The coefficient of its first tail is A, the spectator coefficient is B−A, and the head becomes \(F+A C_p\). The three extra tests are therefore
\[
 u^{s_u}\mid A,\quad u^{a_u}\mid B-A,\quad u^{a_u}\mid F+A C_p.
\]
Since \(a_u\ge s_u\), both A and B are divisible by \(u^{s_u}\). Dividing out that factor keeps the least x exponent and reduces the greatest by \(s_u\): the endpoints of multiplication by \((x+y)^{s_u}\) are units. This gives \(I'_A,I'_B\), even in characteristic p.

The remaining tail test is \(A'-B'\equiv0\bmod u^{a_u-s_u}\). Dehomogenize y=1 and take jets at x=−1. The distinct permitted exponents are in [0,d] with \(d<p\); the first jets of their monomials form a binomial Vandermonde matrix. For the first j rows, the polynomial \(\binom{T}{i}\) has degree i and unit leading coefficient for \(i<j\le p\); row and column rescaling removes the signs. Thus any j distinct exponents there give rank j. Since \(0\le a_u-s_u\le p\), the tail rank is exactly the min in the formula.

For the head map the allowed exponents are consecutive. Dehomogenize as above: remove the lowest power of x, which is a unit at −1, leaving every polynomial of degree <M. Its jet rank to order \(a_u\) is then \(\min(M,a_u)\).

If \(M\ge a_u\), every allowed tail carries a soluble head congruence. If \(M<a_u\), a different argument is needed:
1. The head interval contains **both** \(I_A+p\) and \(I_B\). This follows from \(a_x\le s_x+p\), \(a_y\le s_y+p\), which remain true under componentwise maxima of thresholds. The two shifted/unshifted intervals are disjoint because \(d<p\).
2. If a shortened tail interval is nonempty, at least \(s_u\) of its original positions were removed. Therefore \(|I'_A\cup I'_B|\le M-s_u<a_u-s_u\) whenever any tail survives. The jet is injective on this union, so the compatible pairs in this case have \(A'=B'\), hence \(A=B\).
3. Every exponent of \(A C_p\) then lies in \(I_F\). For each exponent i of A=B, both i and i+p belong to the head interval. The degree-p carry has no x exponents outside [0,p], so every intervening exponent also belongs to the interval. Take \(F=-A C_p\) outright.

Thus **every** compatible tail pair lifts despite the separate caps. The carry can change the required head, but the exact count does not change if one omits it. This makes precise the difference between quotient dimension and a named section.

## Replay and scope

The exact modular checks below compare the interval formula with full three-sector residual matrices containing the carry, for 14,000 deterministic sample slices across seven primes. All counts are for the first-tail weight strip. Nothing is asserted here for quadratic tails, a marked polynomial from the order-75 sector, the full auxiliary intersection, or an absolute-shtuka descent construction. No Lean replay was performed.

~~~js
function bin(n,k){
 if(k<0||k>n)return 0n;let u=1n;for(let i=1;i<=k;i++)u=u*BigInt(n+1-i)/BigInt(i);return u;
}
function test(p,n,e,q,L,R){
 const d=n-p, mod=x=>(x%p+p)%p, cs=Array.from({length:p+1},(_,i)=>i===0||i===p?0:Number((bin(p,i)/BigInt(p))%BigInt(p)));
 const binv=(i,j)=>Number(bin(i,j)%BigInt(p))*((i-j)&1?-1:1);
 const a=e.map((v,i)=>Math.ceil(q[i]/v)), s=e.map((v,i)=>Math.max(0,Math.ceil((q[i]-p*(v-1))/v)));
 const ints=(l,r)=>l>r?[]:Array.from({length:r-l+1},(_,i)=>l+i);
 const H=ints(Math.max(a[0],n-R),Math.min(n-a[1],L));
 const A=ints(Math.max(s[0],d-R),Math.min(d-a[1],L-p));
 const B=ints(Math.max(a[0],n-R),Math.min(d-s[1],L));
 const A0=A.slice(0,Math.max(0,A.length-s[2])),B0=B.slice(0,Math.max(0,B.length-s[2]));
 const expect=Math.max(0,H.length-a[2])+A0.length+B0.length-Math.min(a[2]-s[2],new Set(A0.concat(B0)).size);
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
 const e=Array.from({length:3},()=>1+next(p-1)),q=e.map(v=>next(2*p*v+1));
 const D=next(2*p),L=next(2*p+1),R=next(2*p+1);
 test(p,D,e,q,L,R);checked++;
}
const row=(p,n,e,q,L,R)=>test(p,n,[e,e,e],[q,q,q],L,R);
console.log({checked,sample:Array.from({length:10},(_,n)=>[n,row(5,n,2,5,6,6),row(5,n,2,5,5,6),row(5,n,2,5,5,5)])});~~~
