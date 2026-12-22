# Project03: coefficient-bounded recurrence Hermite radius via quotient-ring replay

We improve the degree-10, M=2 nonzero-constant monic integer characteristic-polynomial interface of [M24575](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M24575.lean). For the global multiplier of [the pair-multiplier note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/56f25ce8ee5a2bd0c740c0d5fda0ebfbb8211e50/research/nemenyi-project03-global-hermite-pair-multiplier-height-bound.md), **all coefficient houses and multiplier house are at most 11,123,890,752,600 (<1.12e13)**. This improves the [realizability screen's 10^19](https://github.com/eliottcassidy2000/absolute-shtuka/blob/99de6abcc6c64587d0ea38ded997c70eb0e947b8/research/heraclitus-project03-characteristic-profile-realizability-screen-n10-m2.md) without assuming that any angular extremizer is realizable. Not a new original recurrence proof, no Lean rebuild, and no global shtuka conclusion.

## Exhaustive split

If f has a repeated root, some monic irreducible g has g² | f, with degree d<=5 and g(0)=±1. Mahler(g)<=41^(1/4), so each coefficient satisfies |g_j|<=binom(d,j)41^(1/4); the integer bounds are decided by fourth powers. Enumerate all monic g of degree 1..4 (reducible candidates harmless), then enumerate quotient coefficients from the high end: choosing one high coefficient of f in [-2,2] fixes the next quotient coefficient uniquely. At the end test the full product and deduplicate. This gives 2,089,800 candidates, 36,150 accepted before deduplication, 34,822 distinct f; the counts per degree are (781250,34222), (343750,1656), (281250,202), (683550,70). Degree 5 forces f=g²; here each high coefficient of f fixes the next g coefficient via twice that coefficient plus an already known sum. Exactly 42 square polynomials survive, 18 already in the previous list. Thus 34,846 distinct repeated polynomials in total.

## Exact quotient-ring calculation

Let g_m be the monic squarefree factor containing precisely the roots with multiplicity m. Repeated gcd with derivative recovers these layers by integral polynomial arithmetic. Then our common multiplier has exact modulus squared

    D²= ((max m−1)!)² prod_m |g_m(0)|^(2m−2)
         * prod_m |disc(g_m)|^(2m−1)
         * prod_(m<n) |Res(g_m,g_n)|^(2(m+n−1)).

The factors are exactly the squared pair factors of the old multiplier, grouped by actual multiplicity; compute them by Sylvester determinants. For each m work in the rational quotient algebra R=Q[A]/(g_m). It is a product of fields and evaluation at each root of g_m is a homomorphism. Since g_m has exactly those roots with multiplicity m, both A and Q(A) are units, where Q(X)=f(X)/(X−A)^m in R[X]. Synthetic division computes Q, with zero-remainder assertions. Write t_l=[Y^l]1/Q(A+Y) by triangular series inversion in R. The Hermite cardinal polynomials are

    H_h(X)=Q(X) sum_(0<=l<m−h) t_l (X−A)^(h+l).

With b the first N initial values and L_b(X^k)=b_k, the ordinary interpolant is P_A(k)=sum_h L_b(H_h) A^(−h) binom(k,h). Thus, for each ordinary coefficient j and every monomial X^k, compute its coefficient U_jk(A)=sum_(h>=j) s(h,j)/h! * A^(−h)[X^k]H_h(X) in R. Multiplication by an invertible u is represented by the matrix whose columns are u*A^j reduced modulo g_m; Cramer's rule for image 1 gives its inverse without factoring g_m further.

All roots of f have modulus at most 3 by the monic coefficient bound. If U(A)=sum_u c_u A^u has rational coefficients, its modulus at every embedding is at most sum_u |c_u|3^u. Hence

    |[k^j] Delta P_A| <= 2 (floor(sqrt(D²))+1)
                           sum_(k,u) |[A^u]U_jk|3^u.

This is a conservative bound for every permitted initial vector, using exact rational coefficients throughout. Integrality follows from the pair-multiplier theorem, not from approximation. The maximum upper bound among the 34,822 first-branch polynomials is 10,870,389,293,011; attained as a computed bound at f with ascending coefficients (2,2,−2,−1,−1,−1,−2,2,−2,2,1). The 42 square polynomials have maximum bound 348,547,433. The high-multiplicity >=3 branch alone has maximum 841,395,469,865, agreeing with the independent 586-polynomial enumeration.

## Squarefree branch without enumeration

For simple roots, the multiplier is the Vandermonde only. A row's cardinal polynomial is Q(X)/f'(A) with Q=f/(X−A). Multiplying by Delta cancels all differences incident to A; the remaining nine-root Vandermonde is at most 9^(9/2)*41^4 by Hadamard and the shared Mahler bound. Independently, the actual bounded coefficients of f give **||Q||_1<=100**: for |A|<=1 use descending synthetic division from leading coefficient 1, giving successive bounds 1,3,...,19; for |A|>=1 ascend from the constant coefficient using q_k=(q_(k−1)−f_k)/A, with q_(−1)=0 and q_9=1, giving bounds 2,4,...,18,1. This removes the root-house product for Q entirely. The numerator bound is therefore 200*19683*41^4=11,123,890,752,600. Delta itself is at most 10^5*41^(9/2), smaller. Together with the repeated census this proves the uniform claimed radius.

## Integer replay

The following JavaScript uses only exact BigInt arithmetic for all comparisons. Run the first block for the degree ≤4 repeated-factor census; the second is a standalone degree-five-square check. No floating root estimates are used.

```javascript
const abs=a=>a<0n?-a:a,gcd=(a,b)=>b?gcd(b,a%b):abs(a),fact=n=>{let z=1n;for(let i=2;i<=n;i++)z*=BigInt(i);return z},C=(n,k)=>fact(n)/fact(k)/fact(n-k);
const trim=a=>{while(a.length&&a.at(-1)===0n)a.pop();return a},mul=(a,b)=>{let c=Array(Math.max(0,a.length+b.length-1)).fill(0n);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));return trim(c)},der=a=>a.slice(1).map((x,i)=>x*BigInt(i+1));
function prim(a){trim(a);if(!a.length)return a;let g=a.reduce((g,x)=>gcd(g,x),0n);if(a.at(-1)<0)g=-g;return a.map(x=>x/g)}
function pgcd(a,b){while(b.length){let r=a.slice();while(r.length>=b.length){let s=r.length-b.length,k=r.at(-1),l=b.at(-1);r=r.map(x=>x*l);b.forEach((x,i)=>r[s+i]-=k*x);r=prim(r)}a=b;b=r}return prim(a)}
function div(a,b){let r=a.slice(),c=Array(a.length-b.length+1).fill(0n);while(r.length>=b.length){let s=r.length-b.length,k=r.at(-1)/b.at(-1);c[s]=k;b.forEach((x,i)=>r[s+i]-=k*x);trim(r)}if(r.length)throw Error("remainder");return trim(c)}
function layers(f){let l=[],g=f;while(g.length>1){let d=pgcd(g,der(g));l.push(div(g,d));g=d}return l.map((p,i)=>i+1<l.length?div(p,l[i+1]):p)}
function det(A){let B=A.map(r=>r.slice()),n=B.length,old=1n,s=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!B[i][k])i++;if(i===n)return 0n;if(i!==k){[B[i],B[k]]=[B[k],B[i]];s=-s}let q=B[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)B[i][j]=(B[i][j]*q-B[i][k]*B[k][j])/old;old=q;for(let i=k+1;i<n;i++)B[i][k]=0n}return n?s*B[n-1][n-1]:1n}
function res(a,b){let n=a.length-1,m=b.length-1,A=Array.from({length:n+m},()=>Array(n+m).fill(0n));for(let i=0;i<m;i++)a.forEach((x,j)=>A[i][i+n-j]=x);for(let i=0;i<n;i++)b.forEach((x,j)=>A[m+i][i+m-j]=x);return det(A)}
function sqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
function deltaSq(l){let v=fact(l.length-1)**2n;for(let i=0;i<l.length;i++){if(l[i].length<2)continue;v*=abs(l[i][0])**BigInt(2*i)*abs(res(l[i],der(l[i])))**BigInt(2*i+1);for(let j=0;j<i;j++)v*=abs(res(l[i],l[j]))**BigInt(2*(i+j+1))}return v}
let polys=new Map(),candidates=0,accepted=0;let counts=[];
function go(g){let b=mul(g,g),degree=10-(b.length-1),q=Array(degree+1).fill(0n);q[degree]=1n;
function rec(j){if(j<0){candidates++;let f=mul(q,b);if(f[0]&&f.slice(0,-1).every(x=>abs(x)<=2n)){accepted++;polys.set(f.join(),f)}return}
let k=j+b.length-1,y=0n;for(let i=j+1;i<=degree;i++)if(k-i>=0&&k-i<b.length)y+=q[i]*b[k-i];for(let t=-2;t<=2;t++){q[j]=BigInt(t)-y;rec(j-1)}}rec(degree-1)}
for(let d=1;d<=4;d++){let prev=candidates,oldacc=accepted;for(let c of [-1n,1n]){let g=Array(d+1).fill(0n);g[0]=c;g[d]=1n;function rec(j){if(j===d){go(g);return}let lim=0n;while((lim+1n)**4n<=41n*C(d,j)**4n)lim++;for(let i=-lim;i<=lim;i++){g[j]=i;rec(j+1)}}rec(1)}counts.push([d,candidates-prev,accepted-oldacc,polys.size])}
console.log(counts);const s1=(h,j)=>{let a=[1n];for(let i=0;i<h;i++){let b=Array(a.length+1).fill(0n);for(let k=0;k<a.length;k++){b[k]-=BigInt(i)*a[k];b[k+1]+=a[k]}a=b}return a[j]??0n};
function bound(f,l){
let N=f.length-1,Dsq=deltaSq(l),D=sqrt(Dsq)+1n,top=D;
for(let idx=0;idx<l.length;idx++){let g=l[idx],d=g.length-1,m=idx+1;if(!d)continue;
function mod(a){a=a.slice();while(a.length>d){let k=a.pop(),s=a.length-d;for(let i=0;i<d;i++)a[s+i]-=k*g[i]}while(a.length<d)a.push(0n);return a}
function norm(a,b=1n){if(!b)throw Error("zero denom");a=mod(a);let z=a.reduce((s,t)=>gcd(s,t),abs(b));if(b<0n)z=-z;return [a.map(x=>x/z),b/z]}
const k=a=>norm([BigInt(a)]),zero=k(0),one=k(1),x=norm([0n,1n]),add=(a,b)=>norm(a[0].map((v,i)=>v*b[1]+b[0][i]*a[1]),a[1]*b[1]),times=(a,b)=>norm(mul(a[0],b[0]),a[1]*b[1]),scale=(a,b,c=1n)=>norm(a[0].map(v=>v*b),a[1]*c);
function inv(a){let cols=Array.from({length:d},(_,j)=>mod(mul(a[0],[...Array(j).fill(0n),1n]))),A=Array.from({length:d},(_,i)=>cols.map(c=>c[i])),den=det(A);return norm(Array.from({length:d},(_,j)=>a[1]*det(A.map((r,i)=>r.map((v,k)=>k===j?(i===0?1n:0n):v)))),den)}
let X=f.map(k);for(let j=0;j<m;j++){let out=Array(X.length-1);out[out.length-1]=X.at(-1);for(let i=out.length-2;i>=0;i--)out[i]=add(X[i+1],times(x,out[i+1]));let end=add(X[0],times(x,out[0]));if(end[0].some(Boolean))throw Error("synthetic divide");X=out}
let xp=[one];for(let i=1;i<=N;i++)xp.push(times(xp.at(-1),x));
let t=[];for(let j=0;j<m;j++){let a=zero;for(let i=j;i<X.length;i++)a=add(a,scale(times(X[i],xp[i-j]),C(i,j)));t.push(a)}
let t0=inv(t[0]),u=[t0];for(let j=1;j<m;j++){let a=zero;for(let i=1;i<=j;i++)a=add(a,times(t[i],u[j-i]));u.push(scale(times(t0,a),-1n))}
let G=[X];for(let j=1;j<m;j++){let old=G.at(-1),next=Array(old.length+1).fill(zero);for(let i=0;i<old.length;i++){next[i]=add(next[i],scale(times(x,old[i]),-1n));next[i+1]=add(next[i+1],old[i])}G.push(next)}
let xi=inv(x),xip=[one];for(let j=1;j<m;j++)xip.push(times(xip.at(-1),xi));
for(let j=0;j<m;j++){let rows=Array(N).fill(zero);for(let h=j;h<m;h++){let z=scale(xip[h],s1(h,j),fact(h));for(let s=0;s<m-h;s++)for(let i=0;i<G[h+s].length;i++)rows[i]=add(rows[i],times(times(z,u[s]),G[h+s][i]))}let A=0n,B=1n;for(let row of rows){let n=row[0].reduce((z,v,i)=>z+abs(v)*3n**BigInt(i),0n);let a=A*row[1]+n*B,b=B*row[1],g=gcd(a,b);A=a/g;B=b/g}let v=(2n*D*A+B-1n)/B;if(v>top)top=v}
}return top}
let top=0n,tf=null,profileMax={},count=0;for(let f of polys.values()){let l=layers(f),v=bound(f,l);let p=l.map((g,i)=>Array(g.length-1).fill(i+1)).flat().join();if(!profileMax[p])profileMax[p]=[0,0n];profileMax[p][0]++;if(v>profileMax[p][1])profileMax[p][1]=v;if(v>top){top=v;tf=f}count++}console.log({count,top:String(top),f:tf.map(String),profiles:Object.entries(profileMax).map(([p,[n,v]])=>[p,n,String(v)])})
if(count!==34822||top!==10870389293011n)throw Error("unexpected exact repeated-factor radius");
```

```javascript
const abs=a=>a<0n?-a:a,gcd=(a,b)=>b?gcd(b,a%b):abs(a),fact=n=>{let z=1n;for(let i=2;i<=n;i++)z*=BigInt(i);return z},C=(n,k)=>fact(n)/fact(k)/fact(n-k);
const trim=a=>{while(a.length&&a.at(-1)===0n)a.pop();return a},mul=(a,b)=>{let c=Array(Math.max(0,a.length+b.length-1)).fill(0n);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));return trim(c)},der=a=>a.slice(1).map((x,i)=>x*BigInt(i+1));
function prim(a){trim(a);if(!a.length)return a;let g=a.reduce((g,x)=>gcd(g,x),0n);if(a.at(-1)<0)g=-g;return a.map(x=>x/g)}
function pgcd(a,b){while(b.length){let r=a.slice();while(r.length>=b.length){let s=r.length-b.length,k=r.at(-1),l=b.at(-1);r=r.map(x=>x*l);b.forEach((x,i)=>r[s+i]-=k*x);r=prim(r)}a=b;b=r}return prim(a)}
function div(a,b){let r=a.slice(),c=Array(a.length-b.length+1).fill(0n);while(r.length>=b.length){let s=r.length-b.length,k=r.at(-1)/b.at(-1);c[s]=k;b.forEach((x,i)=>r[s+i]-=k*x);trim(r)}if(r.length)throw Error("remainder");return trim(c)}
function layers(f){let l=[],g=f;while(g.length>1){let d=pgcd(g,der(g));l.push(div(g,d));g=d}return l.map((p,i)=>i+1<l.length?div(p,l[i+1]):p)}
function det(A){let B=A.map(r=>r.slice()),n=B.length,old=1n,s=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!B[i][k])i++;if(i===n)return 0n;if(i!==k){[B[i],B[k]]=[B[k],B[i]];s=-s}let q=B[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)B[i][j]=(B[i][j]*q-B[i][k]*B[k][j])/old;old=q;for(let i=k+1;i<n;i++)B[i][k]=0n}return n?s*B[n-1][n-1]:1n}
function res(a,b){let n=a.length-1,m=b.length-1,A=Array.from({length:n+m},()=>Array(n+m).fill(0n));for(let i=0;i<m;i++)a.forEach((x,j)=>A[i][i+n-j]=x);for(let i=0;i<n;i++)b.forEach((x,j)=>A[m+i][i+m-j]=x);return det(A)}
function sqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
function deltaSq(l){let v=fact(l.length-1)**2n;for(let i=0;i<l.length;i++){if(l[i].length<2)continue;v*=abs(l[i][0])**BigInt(2*i)*abs(res(l[i],der(l[i])))**BigInt(2*i+1);for(let j=0;j<i;j++)v*=abs(res(l[i],l[j]))**BigInt(2*(i+j+1))}return v}
let polys=new Map(),g=Array(6).fill(0n);g[5]=1n;function rec(j){if(j<0){let f=mul(g,g);if(f[0]&&f.slice(0,-1).every(x=>abs(x)<=2n))polys.set(f.join(),f);return}let t=0n;for(let i=j+1;i<5;i++){let k=5+j-i;if(k>j&&k<5)t+=g[i]*g[k]}for(let c=-2;c<=2;c++){let u=BigInt(c)-t;if(u%2n===0n){g[j]=u/2n;rec(j-1)}}}rec(4);const s1=(h,j)=>{let a=[1n];for(let i=0;i<h;i++){let b=Array(a.length+1).fill(0n);for(let k=0;k<a.length;k++){b[k]-=BigInt(i)*a[k];b[k+1]+=a[k]}a=b}return a[j]??0n};
function bound(f,l){
let N=f.length-1,Dsq=deltaSq(l),D=sqrt(Dsq)+1n,top=D;
for(let idx=0;idx<l.length;idx++){let g=l[idx],d=g.length-1,m=idx+1;if(!d)continue;
function mod(a){a=a.slice();while(a.length>d){let k=a.pop(),s=a.length-d;for(let i=0;i<d;i++)a[s+i]-=k*g[i]}while(a.length<d)a.push(0n);return a}
function norm(a,b=1n){if(!b)throw Error("zero denom");a=mod(a);let z=a.reduce((s,t)=>gcd(s,t),abs(b));if(b<0n)z=-z;return [a.map(x=>x/z),b/z]}
const k=a=>norm([BigInt(a)]),zero=k(0),one=k(1),x=norm([0n,1n]),add=(a,b)=>norm(a[0].map((v,i)=>v*b[1]+b[0][i]*a[1]),a[1]*b[1]),times=(a,b)=>norm(mul(a[0],b[0]),a[1]*b[1]),scale=(a,b,c=1n)=>norm(a[0].map(v=>v*b),a[1]*c);
function inv(a){let cols=Array.from({length:d},(_,j)=>mod(mul(a[0],[...Array(j).fill(0n),1n]))),A=Array.from({length:d},(_,i)=>cols.map(c=>c[i])),den=det(A);return norm(Array.from({length:d},(_,j)=>a[1]*det(A.map((r,i)=>r.map((v,k)=>k===j?(i===0?1n:0n):v)))),den)}
let X=f.map(k);for(let j=0;j<m;j++){let out=Array(X.length-1);out[out.length-1]=X.at(-1);for(let i=out.length-2;i>=0;i--)out[i]=add(X[i+1],times(x,out[i+1]));let end=add(X[0],times(x,out[0]));if(end[0].some(Boolean))throw Error("synthetic divide");X=out}
let xp=[one];for(let i=1;i<=N;i++)xp.push(times(xp.at(-1),x));
let t=[];for(let j=0;j<m;j++){let a=zero;for(let i=j;i<X.length;i++)a=add(a,scale(times(X[i],xp[i-j]),C(i,j)));t.push(a)}
let t0=inv(t[0]),u=[t0];for(let j=1;j<m;j++){let a=zero;for(let i=1;i<=j;i++)a=add(a,times(t[i],u[j-i]));u.push(scale(times(t0,a),-1n))}
let G=[X];for(let j=1;j<m;j++){let old=G.at(-1),next=Array(old.length+1).fill(zero);for(let i=0;i<old.length;i++){next[i]=add(next[i],scale(times(x,old[i]),-1n));next[i+1]=add(next[i+1],old[i])}G.push(next)}
let xi=inv(x),xip=[one];for(let j=1;j<m;j++)xip.push(times(xip.at(-1),xi));
for(let j=0;j<m;j++){let rows=Array(N).fill(zero);for(let h=j;h<m;h++){let z=scale(xip[h],s1(h,j),fact(h));for(let s=0;s<m-h;s++)for(let i=0;i<G[h+s].length;i++)rows[i]=add(rows[i],times(times(z,u[s]),G[h+s][i]))}let A=0n,B=1n;for(let row of rows){let n=row[0].reduce((z,v,i)=>z+abs(v)*3n**BigInt(i),0n);let a=A*row[1]+n*B,b=B*row[1],g=gcd(a,b);A=a/g;B=b/g}let v=(2n*D*A+B-1n)/B;if(v>top)top=v}
}return top}
let T=0n;for(let f of polys.values()){let b=bound(f,layers(f));if(b>T)T=b}console.log([polys.size,String(T),String(200n*19683n*41n**4n)])
if(polys.size!==42||T!==348547433n)throw Error("unexpected pure-square radius");
```

## Historical bridges

- [March S112 Cayley/x-Tribonacci collision](https://github.com/eliottcassidy2000/math/blob/e1650026a66627a0ccd1e00699c413b016d067dd/04-computation/collision_s112.py): a recurrence's companion register retains the actual transition rather than just its spectrum. Here multiplication in the actual quotient algebra retains the characteristic coefficients. No claimed equality to tournament deletion-contraction.
- [July THM-605 forced-overlap Bézout certificate](https://github.com/eliottcassidy2000/math/commit/4a3fa258555cb4f5503b11b7ba93eab443c7dbe7): inverse existence must be backed by an explicit certificate. Here the Cramer inverse is a literal unit witness in the quotient, even for a reducible squarefree g_m.
- [July THM-1715 trinomial constant-term recurrence and resultant separation](https://github.com/eliottcassidy2000/math/blob/3f3839991b504dd76a65aad6ed9571df1747fb8e/01-canon/theorems/THM-1715-tnc-positivity-recurrence-roots-of-unity.md): symmetric equal-multiplicity collisions and asymmetric pair factors need separate handling. Here discriminants price the first class and cross-resultants the second exactly.

Further improvements could bound the rational quotient coefficients by their actual embedding values, or replace the common multiplier by a smaller integral witness. The present result is rigorous at this fixed input budget only.
