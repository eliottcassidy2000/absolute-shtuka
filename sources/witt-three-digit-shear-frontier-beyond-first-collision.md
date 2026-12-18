# A finite shear frontier through the first Witt collision

The [three-digit jet frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7c58a527579ca904976370008acd531f6cc51b99/sources/witt-original-three-digit-shear-jet-frontier.md) keeps the two original highest coordinates free below the first collision. This same choice works at **every raw cut** for depth three and e=2, provided the raised-order coordinate is retained and the second carry is put back into the monic reduction. The deadline is still one scalar key. This is a finite elimination bound, not a new full rank for the large multi-exponent rung.

## Free highest digits and a monic reduction

In the source shear chart write \(X=U+_W V,\ Y=V\), with \(U=(s,t,U_2)\), \(V=(y,w,Y_2)\). Write \(C_1(s,y)\) for the first carry and \(C_2(s,y,t,w)\) for the second, so
\[
 X_0=y+s,\quad X_1=w+t+C_1,\quad X_2=U_2+Y_2+C_2.
\]
Use the [depth-three no-cancellation coordinates](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md) with \(R=s^{p^2}U_2-c t^{2p}\), \(c=1/4\). Instead of \(U_2,Y_2\) keep \(X_2,Y_2\), and reduce by
\[
 t^{2p}=c^{-1}\bigl(s^{p^2}(X_2-Y_2-C_2)-R\bigr).
\]
The second carry has t-degree at most p−1: in the integer ghost formula its pure \(t^p\) term cancels before dividing by \(p^2\), as the first carry is independent of t. It is weighted homogeneous of degree \(p^2\), and vanishes when \(s=t=0\). Thus reduction is monic and terminates. In the new basis the exponent \(j\) of t is <2p and the raw order is \(2i+pj+3p^2r\), where i is the exponent of s and r the exponent of R. Indeed the associated-graded substitution for the free degree-p² variables is \(X_2\mapsto U_2+Y_2,\ Y_2\mapsto Y_2\), an invertible triangular change of the original independent leading-coefficient basis with j<2p. No hidden cancellation is introduced. This is the same original source valuation in different residual coordinates.

## Why the deadline survives collisions

For an original monomial with first-tail exponents b,B and highest exponents d,D, its chain key is \(k=b+B+2p(d+D)\). The same key applies to every monomial of one fixed opposed tensor-chain column. For a normalized output row, use
\[
 k'= w_{\mathrm{exp}}+j+2p(d'+D'+r),
\]
where \(d',D'\) are the exponents of the free highest digits. Before t-reduction each disappearance of a tail factor in \(X_1\) spends at least one s, so \(0\le k-k'\le i\).

In a reduction step replacing \(t^{2p}\) by the two highest-digit terms or by R leaves \(k'\) unchanged. A second-carry term decreases \(k'\) by between p and 2p: its t,w degree is at most p by its weight. That term spends at least \(p^2\) powers of s, so the same inequality is preserved. Induction yields the **exact** output band \(k'\le k\le k'+i\) for every term. Unlike the pre-collision bound, this proof includes arbitrarily iterated reductions and their genuine second carry.

Give the row deadline \(k'+i\), order pivots by deadlines, and process increasing k. Each input group touches only deadlines \(k,\ldots,k+i\) for the given row type. After finishing group k, pivots of deadline k cannot be used later and can be counted and evicted. For fixed total weight W and cut \(G\) the number of live row coordinates is at most
\[
 \binom{\lfloor W/p^2\rfloor+2}{2}
 \sum_{\substack{i,j,r\ge0\\j<2p,\ 2i+pj+3p^2r<G}}(i+1).
\]
For fixed i,j,r and the two highest-digit exponents the row key determines the w exponent and W determines the remaining y exponent. One may replace the highest-digit factor by a tighter cap-dependent count: each free exponent is at most \(\lfloor C_X/p^2\rfloor+\lfloor i/p^2\rfloor\) or \(\lfloor C_Y/p^2\rfloor+\lfloor i/p^2\rfloor\), respectively, because any reduction adding one such factor spends \(p^2\) head powers. These are upper bounds, not observed pivot counts.

## First raw order where the *second* carry matters

In these free coordinates the second carry can affect a normalized column only through a term \(s^{p^2}C_2\); its raw order is at least \(2p^2+2\). Thus it may be dropped for **cuts \(G\le2p^2+2\)** in this residual algorithm, but not in general. To see sharpness of the threshold on arbitrary source columns, take \(t^{2p}\) (t is the first coordinate above the head in the collapsing Witt difference). Its normalized true-minus-carry-free value is \(-c^{-1}s^{p^2}C_2\). At \(t=0\) the coefficient of s in \(C_2\) is
\[
 -y^{p^2-1}+w^{p-1}y^{p-1},
\]
by differentiating the integral ghost expression
\((s^{p^2}+y^{p^2}-(s+y)^{p^2}+p(t^p+w^p-X_1^p))/p^2\) at s=0. The polynomial is nonzero, and the t-degree of the entire correction is already <2p. This proves exact raw order \(2p^2+2\); at p=5 the first potentially affected cutoff is **53**, not 51. This explicit witness need not satisfy the two opposed certificate gates, so it does not claim that their joint rank already changes at 53.

The replay checks the deadline on 6,544 normalized residual terms in characteristics 3 and 5, and compares the new coordinates against the original normal form on 72 column/cut pairs, including terms using R. No prime-side or absolute descent assertion follows.

~~~js
function check(p){
 const W=9*p*p, wt=[1,1,p,p,p*p,p*p,2*p*p], rad=wt.map(w=>Math.floor(W/w)+1), s=[1];
 for(let i=1;i<7;i++)s.push(s[i-1]*rad[i-1]);
 const dec=n=>s.map((v,i)=>Math.floor(n/v)%rad[i]), md=x=>(x%p+p)%p;
 const add=(M,k,x,mod)=>{let v=(M.get(k)||0)+x;if(mod)v=md(v);if(v)M.set(k,v);else M.delete(k);};
 const sum=(A,B,t=1,mod=true)=>{let M=new Map(A);for(const[k,x]of B)add(M,k,t*x,mod);return M;};
 const mul=(A,B,mod=true)=>{let M=new Map;for(const[i,a]of A)for(const[j,b]of B)add(M,i+j,a*b,mod);return M;};
 const one=new Map([[0,1]]), pow=(A,n,m=true)=>{let R=one;while(n--)R=mul(R,A,m);return R;};
 const v=i=>new Map([[s[i],1]]), [u,y,t,w,H,F,R]=s.map((_,i)=>v(i));
 const X0=sum(u,y);let X1=sum(t,w);
 for(let j=1,b=1;j<p;j++){b=b*(p+1-j)/j;add(X1,j*s[0]+(p-j)*s[1],-b/p,false);}
 let K2=sum(sum(pow(u,p*p,false),pow(y,p*p,false),1,false),pow(X0,p*p,false),-1,false);
 let q=sum(sum(pow(t,p,false),pow(w,p,false),1,false),pow(X1,p,false),-1,false);
 K2=sum(K2,q,p,false);const pairs=[];
 for(const[i,a]of K2){if(a%(p*p))throw Error("integer carry");const b=md(a/(p*p));if(b)pairs.push([i,b]);}
 K2=new Map(pairs);for(const i of K2.keys()){const[a,_,j]=dec(i);if((a===0&&j===0)||j>=p)throw Error("carry support");}
 const X2=sum(sum(H,F),K2), U2=sum(sum(H,F,-1),K2,-1), raw=(i,j,f)=>2*i+p*j+3*p*p*f;
 let inv=1;while(md(4*inv)!==1)inv++;const sc=(A,c)=>new Map([...A].map(([i,a])=>[i,md(a*c)]).filter(e=>e[1]));
 // For e=2 the coefficient of t^(2p) in R is -(1/4).
 const old=sc(sum(mul(pow(u,p*p),H),R,-1),4),fresh=sc(sum(mul(pow(u,p*p),U2),R,-1),4);
 const NF=(M,D,G)=>{const Q=new Map;const move=(k,v)=>{
  const [i,_,j,__,___,____,r]=dec(k);
  if(j<2*p){if(raw(i,j,r)<G)add(Q,k,v,true);return;}
  for(const[h,c]of D)move(k-2*p*s[2]+h,md(v*c));
 };for(const[k,v]of M)move(k,v);return Q;};
 const same=(A,B)=>A.size===B.size&&[...A].every(([i,v])=>B.get(i)===v);
 let checks=0,rows=0,crossed=0;
 for(const [a,b,d,A,B,D] of [[0,2*p,0,0,0,0],[3,2*p+1,1,0,3,1],[1,4*p,0,1,1,0],[0,p,1,1,2,0],[1,3*p,1,5,3,0],[0,2*p+2,0,0,1,1]]){
  const left=mul(mul(pow(X0,a),pow(X1,b)),mul(pow(y,A),pow(w,B)),true);
  const free=mul(left,mul(pow(H,d),pow(F,D))), orig=mul(left,mul(pow(X2,d),pow(F,D)));
  const key=b+B+2*p*(d+D);
  for(const G of [p,2*p*p,2*p*p+1,3*p*p,3*p*p+1,4*p*p+1]){
   const N=NF(free,fresh,G), O=NF(orig,old,G);let T=new Map;
   for(const [j,v] of N){
    const [i,_,t,w,d,f,r]=dec(j), k=t+w+2*p*(d+f+r);
    if(key-k<0||key-k>i)throw Error("deadline");
    if(r&&G>3*p*p)crossed++;
    for(const[h,c]of pow(X2,d))add(T,j-d*s[4]+h,v*c,true);rows++;
   }
   if(!same(NF(T,old,G),O))throw Error("changed normal form");
   checks++;
  }
 }
 return {p,checks,rows,crossed};
}
console.log([check(3),check(5)]);~~~
