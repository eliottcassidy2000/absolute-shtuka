# Project03: exact weighted circle equilibrium for a single heavy Hermite root

This sharpens the [global pair-multiplier bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/56f25ce8ee5a2bd0c740c0d5fda0ebfbb8211e50/research/nemenyi-project03-global-hermite-pair-multiplier-height-bound.md) and [shared Mahler budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a8b6476ee669dae78d47b06ac5f0315eee42fff/research/heraclitus-project03-hermite-mahler-shared-root-budget.md). For degree 10, coefficient bound 2, the maximum of the certified scalar bounds over all 42 multiplicity partitions is now at most 121712695750753942038 (less than 1.24e20). This is an upper bound, not an attained optimal Hermite radius.

## Weighted angular lemma

Let V(a,n) maximize prod_{i<j}|z_i-z_j| prod_i|1-z_i|^a on the unit circle, with n simple positions and one fixed heavy position. V(a,0)=1 and V(0,n)=n^(n/2) by ordinary Vandermonde Hadamard, with equality at equally spaced points.

For arbitrary complex roots alpha_i and H_i=max(1,|alpha_i|), normalize their homogeneous pairs as (alpha_i/H_i,1/H_i). Any weighted pair product with nonnegative integral exponents is the modulus of a holomorphic polynomial in these pairs. Iterated maximum modulus on the unit polydisk puts all coordinates on the unit circle, where each normalized determinant is a difference of unit phases. Rotate the heavy phase to 1. Thus V(a,n) bounds the pair product after division by the named H_i powers; no independent root-house maxima are needed.

For a>0 order 0<theta_1<...<theta_n<2pi. The logarithm of the objective is strictly concave since each log sin of a half-gap has negative second derivative, and the individual heavy terms enforce strict concavity. It tends to minus infinity on the boundary, so the stationary point is unique. Put x_i=cot(theta_i/2), and P(x)=prod_i(x-x_i). The squared objective is

    V(a,n)^2 = 2^(n(n-1)+2an) disc(P)/(P(i)P(-i))^(a+n-1).

Stationarity gives sum_{j != i} 1/(x_i-x_j)=(a+n-1)x_i/(1+x_i^2). The monic P therefore satisfies

    (1+x²)P'' - 2(a+n-1)xP' + n(2a+n-1)P = 0.

Indeed its left side has degree at most n-1 and vanishes at each root. Comparing coefficients gives c_n=1, c_(n-1)=0, and

    c_k = -(k+2)(k+1)c_(k+2)/((n-k)(2a+n-1-k)).

It follows that V² is exactly rational, computable by a Sylvester determinant. Example a=6,n=4: P=(65x⁴−30x²+1)/65, V²=9243014727546783447265625/1586874322944. No numerical critical-point solver is involved.

## Applying to the multiplier and numerators

Let m=(a,1,...,1), N=a+n, r=n+1, F=(a−1)!, mu=Mahler ≤ sqrt(1+NM²). The pair exponent of the common multiplier is m_i+m_j−1; put d_i=(r−1)m_i+N−r, theta=max d_i/m_i. For row i, put theta_i=max((d_i−(N−m_i))/m_i, max_{s != i}d_s/m_s). These are the unchanged named-root exponent bounds from the shared Mahler ledger. M bounds the jet data. The multiplier is bounded by F V(a,n) mu^theta. A simple-root numerator is bounded by M F 2^(N−1) V(a,n−1) mu^theta_i, since its incident difference factors cancel and the remaining monic polynomial has coefficient l1 norm bounded by the product of (1+|alpha|).

For the heavy root, expand the inverse local Taylor product. For jet coefficient j, h ranges j..a−1 with unsigned first-kind Stirling |s(h,j)|/h!, and l ranges 0..a−1−h. Each weak composition u of l over n simple roots occurs with coefficient of modulus one; the number of compositions is binom(n+l−1,l). After clearing denominators the star edges have exponents a−1−u_s, and the low clique edges all have exponent one. Retain common star exponent a−1−l and the low clique. The remaining star exponents sum to (n−1)l and cost at most 2 per unit after extracting H powers. Cardinal polynomial coefficient cost is at most 2^(n+h+l), so the coefficient numerator bound is

    M mu^theta_i sum_(h,l) (F/h!) |s(h,j)| binom(n+l−1,l)
         * 2^(n+h+nl) V(a−1−l,n).

For the other profiles use the nested Ferrers bound: strip the all-root Vandermonde once, then the twice repeated Vandermonde on every subset with multiplicity >= ell, ell>=2. If v(k)=k^(k/2)/2^binom(k,2), this saves a factor v(r) prod_(ell>=2) v(n_ell)^2 over the unconstrained pair bound. The same factor is available on the other-root subset for each numerator. No assumption that the independently maximized nested Vandermondes attain their maxima simultaneously.

## Exact replay

All arithmetic below is integer. The root upper bounds use denominator Q=10^20, then products are scaled by Q². The higher-multiplicity profiles take the minimum of the two certified bounds. The five largest bounds (rounded upwards) are 121712695750753942038, 76690766614692152543, 45194626309661302352, 40565582770323208973, 34210765320547334954. This is only an archimedean coefficient radius; the local p-adic contraction, integral comparison and Lean transfer are independent obligations.

```javascript
const Q=10n**20n,abs=a=>a<0n?-a:a,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function rat(a,b=1n){if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
function root(a,k){if(a<2n||k===1n)return a;let x=1n<<BigInt(Math.ceil(a.toString(2).length/Number(k)));while(true){let y=((k-1n)*x+a/x**(k-1n))/k;if(y>=x)return x;x=y}}
function upper(a,b,k){return root(a*Q**k/b,k)+1n}
function det(A){let B=A.map(r=>[...r]),n=B.length,old=1n,s=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!B[i][k])i++;if(i===n)return 0n;if(i!==k){[B[i],B[k]]=[B[k],B[i]];s=-s}let q=B[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)B[i][j]=(B[i][j]*q-B[i][k]*B[k][j])/old;old=q;for(let i=k+1;i<n;i++)B[i][k]=0n}return n?s*B[n-1][n-1]:1n}
function angular(a,n){if(n===0)return [1n,1n];if(a===0)return [BigInt(n)**BigInt(n),1n];let c=Array.from({length:n+1},()=>[0n,1n]);c[n]=[1n,1n];for(let k=n-2;k>=0;k-=2)c[k]=rat(-BigInt((k+2)*(k+1))*c[k+2][0],BigInt((n-k)*(2*a+n-1-k))*c[k+2][1]);let F=c.reduce((z,x)=>z/gcd(z,x[1])*x[1],1n),P=c.map(x=>x[0]*(F/x[1])).reverse(),D=P.slice(0,-1).map((x,i)=>x*BigInt(n-i));let sy=Array.from({length:2*n-1},()=>Array(2*n-1).fill(0n));for(let i=0;i<n-1;i++)P.forEach((x,j)=>sy[i][i+j]=x);for(let i=0;i<n;i++)D.forEach((x,j)=>sy[n-1+i][i+j]=x);let res=abs(det(sy)),v=0n;for(let k=n%2;k<=n;k+=2)v+=c[k][0]*(F/c[k][1])*((k>>1)%2?-1n:1n);return rat(2n**BigInt(n*(n-1)+2*a*n)*res*F**BigInt(2*(a+n-1)),F**BigInt(2*n-1)*v**BigInt(2*(a+n-1)))}
const fact=n=>{let z=1n;for(let i=2;i<=n;i++)z*=BigInt(i);return z},C=(n,k)=>fact(n)/fact(k)/fact(n-k),s1=(h,j)=>{let a=[1n];for(let i=0;i<h;i++){let b=Array(a.length+1).fill(0n);for(let k=0;k<a.length;k++){b[k]+=BigInt(i)*a[k];b[k+1]+=a[k]}a=b}return a[j]??0n};
function oldAngle(Cp,m){let r=m.length,exp=Cp-r*(r-1)/2,z=1n;for(let l=2;l<=Math.max(1,...m);l++){let n=m.filter(x=>x>=l).length;exp-=n*(n-1);z*=BigInt(n)**BigInt(n)}return z*2n**BigInt(exp)*upper(BigInt(r)**BigInt(r),1n,2n)}
const mx=a=>a.reduce((x,y)=>x>y?x:y,0n);function theta(m,i=null){let N=m.reduce((s,x)=>s+x,0),r=m.length;let best=[0,1];for(let j=0;j<r;j++){let d=(r-1)*m[j]+N-r-(j===i?N-m[j]:0);if(d*best[1]>best[0]*m[j])best=[d,m[j]]}return best}
function mu(m,M,i=null){let N=m.reduce((s,x)=>s+x,0),[a,b]=theta(m,i);return upper(BigInt(1+N*M*M)**BigInt(a),1n,BigInt(2*b))}
function old(m,M){let N=m.reduce((s,x)=>s+x,0),r=m.length,F=fact(Math.max(...m)-1),Cp=(r-1)*N-r*(r-1)/2;let vals=[F*oldAngle(Cp,m)*mu(m,M)];
for(let i=0;i<r;i++){let a=m[i],v=[];for(let j=0;j<a;j++){let z=0n;for(let h=j;h<a;h++)z+=F/fact(h)*s1(h,j)*2n**BigInt(h)*C(N-1-h,a-1-h);v.push(z)}vals.push(BigInt(M)*mx(v)*oldAngle(Cp,m.filter((_,j)=>i!==j))*mu(m,M,i))}return mx(vals)}
function newB(a,n,M){let m=[a,...Array(n).fill(1)],N=a+n,F=fact(a-1);let vals=[F*upper(...angular(a,n),2n)*mu(m,M),BigInt(M)*F*2n**BigInt(N-1)*upper(...angular(a,n-1),2n)*mu(m,M,1)];for(let j=0;j<a;j++){let sum=0n;for(let h=j;h<a;h++)for(let l=0;l<a-h;l++)sum+=F/fact(h)*s1(h,j)*C(n+l-1,l)*2n**BigInt(n+h+n*l)*upper(...angular(a-1-l,n),2n);vals.push(BigInt(M)*sum*mu(m,M,0))}return mx(vals)}
let all=[];function parts(n,lo=1,p=[]){if(!n){let o=old(p,2),a=p[p.length-1],v=p.length>1&&p.slice(0,-1).every(x=>x===1)&&a>1?newB(a,p.length-1,2):o;all.push({p,old:o,new:v<o?v:o});return}for(let i=lo;i<=n;i++)parts(n-i,i,[...p,i])}parts(10);all.sort((a,b)=>a.new>b.new?-1:1);
if(all.length!==42||all[0].new>=124n*10n**18n*Q*Q||String(all[0].p)!=="1,1,1,1,1,5"||String((all[0].new+Q*Q-1n)/(Q*Q))!=="121712695750753942038")throw Error("bound");
if(angular(6,4).map(String).join()!=="9243014727546783447265625,1586874322944")throw Error("weighted determinant");
console.log(all.slice(0,5).map(a=>[a.p,String((a.new+Q*Q-1n)/(Q*Q))]));
```

## Historical bridges

* [July S19 electrostatic AP/Fekete equilibrium](https://github.com/eliottcassidy2000/math/blob/5b9d0388c8260e5cc4e2c7091dc033cb16221557/07-reflections/the-AP-is-the-electrostatic-equilibrium-potential-theory-and-the-p-adic-equidissection-route-macmini-S19.md): circle equilibrium with one marked charged site is the weighted analogue.
* [THM-1800 binary forms/tournament transitivity dictionary](https://github.com/eliottcassidy2000/math/blob/155aa2c595da4792e73d62ba75d22de7156b178d/01-canon/theorems/THM-1800-binary-forms-tournaments-transitivity-dictionary.md): difference products and discriminants keep orientation data distinct from the symmetric invariant.
* [June De Moivre/Jacobi crystallographic frontier](https://github.com/eliottcassidy2000/math/blob/64172576369de34f34929ff4ed3ff513c3a813d5/04-computation/lrc14_de_moivre_jacobi_crystallographic_frontier_codex_s263.py): the reciprocal mark and trigonometric fold inspire the Cayley cotangent chart; this is not an implication for lonely runner.
