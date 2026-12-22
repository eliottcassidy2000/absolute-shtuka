# Actual degree-ten recurrence: complete repeated-root screen, multiplicity-layer Mahler and split angular budgets

**FINITE-EXACT universal numerical upper bound** for monic degree 10 integer characteristic polynomials with coefficients in [-2,2], nonzero constant term, and integer initial interpolation data bounded by 2. The same primitive Hermite multiplier as the previous [generic least clearer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d30a128d6519c3b9bd5a73e0c8e6f3d41778029/research/weil-project03-primitive-polynomial-jet-denominator.md) admits radius **4,512,707,832,014,457 < 4.52·10^15** everywhere in this input class. This is an upper bound on the actual construction, not an attained optimum. It improves [Heraclitus's screened 10^19](https://github.com/eliottcassidy2000/absolute-shtuka/blob/99de6abcc6c64587d0ea38ded997c70eb0e947b8/research/heraclitus-project03-characteristic-profile-realizability-screen-n10-m2.md) with three additional rigorously bounded mechanisms.

## 1. Complete repeated-root screen

Every repeated-root polynomial f has a monic irreducible g with g² dividing f, degree d<=5, g(0)=±1, and M(g)<=41^(1/4) by the [shared Mahler inequality](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a8b6476ee669dae78d47b06ac5f0315eee42fff/research/heraclitus-project03-hermite-mahler-shared-root-budget.md). Each g coefficient g_j has |g_j|<=binom(d,j)41^(1/4), checked by integer fourth powers. Enumerating all such g for d=1..4 (including reducible ones is safe) and all quotient leading coefficient choices requires 2,089,800 candidates. At d=5 the quotient is 1; recursively impose each leading coefficient of g² in [-2,2], since it is 2g_j plus a known convolution. Then 66 candidates reach the final constant test. The quotient recursion in all other branches chooses the next f coefficient in [-2,2] and subtracts the known higher part of g²q. Check the complete product and nonzero constant. This covers every repeated root by Gauss's lemma, and introduces no false positives because a nonconstant square divides every accepted f.

Total 2,089,866 candidates, 36,192 accepted before deduplication, and 34,846 distinct repeated-root polynomials. In particular the multiplicity>=3 slice has 586, exactly the independently obtained previous count. The five double-only profiles have counts 32,548;1,470;150;50;42 as the number of double roots increases from one to five; every one is realizable. The simple-root remainder is already controlled by the previous general angular-Mahler upper radius 364,685,591,001,745 (replayed with integer ceilings).

## 2. Actual multiplicity layers, not one universal worst ratio

Let alpha_i have multiplicity m_i and r distinct roots. Put d_i=(r−1)m_i+N−r as in the prior Mahler ledger. Extract exact monic square-free groups F_k containing roots of multiplicity exactly k: repeatedly gcd f with f' and divide successive gcd layers. This is over Q with primitive integer remainders; each quotient remains monic integral. No irreducible factorization is needed.

At a fixed embedding, H_i=max(1,|alpha_i|). The exact group product ∏_{m_i=k} H_i equals μ(F_k), its ordinary Mahler measure. Thus instead of a uniform μ(f)^max(d_i/m_i), use

    ∏_k μ(F_k)^((r−1)k+N−r)

for the multiplier. Every inverse-jet term has the same root powers bounded by these, with distinguished root i reduced by N−m_i as shown in the prior note. If the group at m_i has only one root, reduce its exponent accordingly. For a larger group, ignore that reduction (safe since H_i>=1). This is often far sharper because a multiple root contributes much less than the global measure of f divided by the minimum multiplicity.

To certify μ(F_k), use exact Graeffe root squaring. For monic G with roots z, one Graeffe iterate has roots z² and is computed by the even coefficient convolution of G(X)G(−X), with sign normalized to monic. After j iterations, μ(G)^(2^j)=μ(G_j), hence Parseval and Jensen give

    μ(G) <= (sum coeff(G_j)^2)^(1/2^(j+1)).

Take the smallest upper bound from j=0..5; degree-one groups are exact. The replay proposes an integer numerator on denominator 10^5 using a floating log only as a speed hint, then verifies every bound by exact BigInt powering and increases the numerator if needed. No numerical approximation enters the certification. For a general version, replace that hint by integer nth-root bisection.

## 3. Multi-heavy angular split, plus direct rational-root rows

[Neményi's single-heavy circle equilibrium](https://github.com/eliottcassidy2000/absolute-shtuka/blob/73c405fb387a8f928f6c84053d34aa77a8b0a820/research/nemenyi-project03-weighted-circle-hermite-angular-radius.md) gives exact squared maximum V(a,n)^2 for a heavy root of weight a and n simple roots. Its homogeneous maximum-modulus reduction also applies to the following decomposition.

Suppose k>=1 heavy roots with multiplicities a_i>=2 and n simple roots. In the primitive angular pair product, every simple-simple exponent is one, heavy i to simple exponent is a_i, heavy-heavy exponent is a_i+a_j−1. Distribute the simple clique once across the k heavy stars by taking

    ∏_{i=1}^k V(k a_i,n)^(1/k).

Each heavy star carries precisely its cross exponents, and the clique fractional powers add to one. Bound the heavy-only subgraph by the nested Ferrers layers from the earlier work. Taking the minimum of this bound and the old full Ferrers angular bound is valid. Apply this also to the intact other-root subgraph in each numerator, multiplying remaining incident powers by the prior separate factors of two. The named H_i exponent ledger is unchanged. The extra fractional roots are taken upwards using exact integer arithmetic. This is not an assumption that the incompatible angular maximizers occur simultaneously.

Finally, when a multiplicity group consists entirely of rational roots (test the four possible integral nonzero roots ±1,±2), use the actual local inverse rows at each such root instead of the generic angular numerator estimate. With Q_i=f/(X−alpha_i)^(m_i), form the rational Hermite cardinal polynomial H_ih and the signed first-kind Stirling conversion

    R_ij(X)=sum_{h>=j} s(h,j) H_ih(X)/(h! alpha_i^h).

Its coefficient vector is the corresponding row of V^(-1); multiply its exact l1 norm by the certified |Delta| bound and M=2. All rationals in this row calculation are exact. When every root in a multiplicity group is rational, taking the maximum over those roots and minimum with the prior bound covers the whole group. If any nonrational root remains, keep the generic group bound. Independently checked 63 rational row norms against Bareiss inverse minors on synthetic integer-root fixtures.

## 4. Final certified radius and realizable profiles

The complete repeated-root scan with exact multiplicity-group measures, multi-heavy angular split and rational row bound gives highest ceiling 4,512,707,832,014,457, at profile (2,2,2,1,1,1,1), not any of the >=3 profiles. One polynomial achieving this **computed upper envelope** is

    X^10−2X^9+X^8−X^6−2X^4+2X^3+2X²+2X+1
      =(X³−X²−1)²(X⁴+2X+1).

The two factors are the exact multiplicity groups in its gcd decomposition. We do not claim sharpness of this bound. Simple-root allowance 364,685,591,001,745 is smaller, so the final bound covers every possible polynomial in this input class, including the non-repeated majority, without enumerating all of them. There are 34,595 distinct cached group polynomials. No factor root approximation is necessary.

```js
const N=10,M=2;
function conv(a,b){let z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]+=a[i]*b[j];return z}
const seen=new Set();let accepted=0,tested=0,per=[];
function quot(g){let b=conv(g,g),q=[1],d=N-(b.length-1);function go(){let k=q.length;if(k===d+1){tested++;let f=conv(b,q);if(f.at(-1)&&f.every(x=>Math.abs(x)<=M)){accepted++;seen.add(f.join(","))}return}let v=0;for(let j=0;j<k;j++)v+=(b[k-j]||0)*q[j];for(let x=-M;x<=M;x++){q.push(x-v);go();q.pop()}}go()}
function comb(n,k){let z=1;for(let i=1;i<=k;i++)z=z*(n+1-i)/i;return z}
for(let d=1;d<=5;d++){let before=seen.size,t0=tested,ac0=accepted;if(d===5){let g=[1];function go(){let k=g.length;if(k===d+1){if(Math.abs(g.at(-1))===1)quot(g);return}let v=0;for(let j=1;j<k;j++)v+=g[j]*g[k-j];let lo=Math.ceil((-M-v)/2),hi=Math.floor((M-v)/2);for(let x=lo;x<=hi;x++){g.push(x);go();g.pop()}}go()}else{let g=[1];function go(){let k=g.length;if(k===d){for(let con of [-1,1])quot([...g,con]);return}let Cc=BigInt(comb(d,k)),bound=0;while(BigInt(bound+1)**4n<=41n*Cc**4n)bound++;for(let z=-bound;z<=bound;z++){g.push(z);go();g.pop()}}go()}per.push([d,tested-t0,accepted-ac0,seen.size-before]);}
if(tested!==2089866||accepted!==36192||seen.size!==34846)throw Error("repeat census");const repeatedF=[...seen];console.log({tested,accepted,unique:seen.size,per});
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

const Qg=100000n;
function trim(a){while(a.length&&a[0]===0n)a.shift();return a}
function prim(a){a=trim(a);if(!a.length)return a;let g=a.reduce((x,y)=>gcd(x,y),0n)*(a[0]<0n?-1n:1n);return a.map(x=>x/g)}
function rem(a,b){a=[...a];while(a.length>=b.length&&a.length){let c=a[0];a=prim(a.map((x,i)=>x*b[0]-(b[i]||0n)*c))}return a}
function pgcd(a,b){while(b.length){[a,b]=[b,rem(a,b)]}return prim(a)}
function divide(a,b){if(b[0]!==1n)throw Error("nonmonic");let q=[];a=[...a];while(a.length>=b.length){let c=a[0];q.push(c);for(let i=0;i<b.length;i++)a[i]-=c*b[i];a.shift()}if(a.some(Boolean))throw Error("not divisible");return q}
function groups(f){let a=f.map(BigInt),layers=[];while(a.length>1){let b=pgcd(a,a.slice(0,-1).map((x,i)=>x*BigInt(a.length-1-i)));layers.push(divide(a,b));a=b}let out=[];for(let i=0;i<layers.length;i++){let g=divide(layers[i],layers[i+1]||[1n]);if(g.length>1)out.push([i+1,g])}return out}
function graeffe(f){let n=f.length-1,z=Array(n+1).fill(0n);for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)if(!((i+j)&1))z[(i+j)/2]+=(j&1?-1n:1n)*f[i]*f[j];return z}
let gc=new Map;function mahler(f){let key=f.join(",");if(gc.has(key))return gc.get(key);if(f.length===2){let x=abs(f[1]);let z=(x>1n?x:1n)*Qg;gc.set(key,z);return z}
let best=null;for(let j=0;j<=5;j++){let k=2n**BigInt(j+1),s=f.reduce((x,y)=>x+y*y,0n),target=s*Qg**k;
let b=Number.isFinite(Number(s))?BigInt(Math.ceil(Math.exp(Math.log(Number(s))/Number(k))*Number(Qg)))+1n:root(target,k)+1n;
while(b**k<target)b++;
if(best===null||b<best)best=b;if(j!==5)f=graeffe(f)}gc.set(key,best);return best}
function angularSplit(Cp,m){let n=m.filter(x=>x===1).length,H=m.filter(x=>x>1),k=H.length,N=m.reduce((s,x)=>s+x,0),r=m.length,Cs=(r-1)*N-r*(r-1)/2,Ch=k?(k-1)*H.reduce((s,x)=>s+x,0)-k*(k-1)/2:0;let o=oldAngle(Cp,m);if(!n||!k)return o;let z=oldAngle(Ch,H)*2n**BigInt(Cp-Cs);for(let a of H)z*=upper(...angular(k*a,n),2n*BigInt(k));let den=Q**BigInt(k);z=(z+den-1n)/den;return z<o?z:o}
let cc=new Map;
function constants(m){let key=m.join(",");if(cc.has(key))return cc.get(key);let N=m.reduce((a,b)=>a+b,0),r=m.length,F=fact(Math.max(...m)-1),Cp=(r-1)*N-r*(r-1)/2,a=m.at(-1);
let mult=F*angularSplit(Cp,m),rows=new Map;
for(let i=0;i<r;i++){let zmax=0n,mi=m[i];for(let j=0;j<mi;j++){let z=0n;for(let h=j;h<mi;h++)z+=F/fact(h)*s1(h,j)*2n**BigInt(h)*C(N-1-h,mi-1-h);zmax=mx([zmax,z])}rows.set(mi,2n*zmax*angularSplit(Cp,m.filter((_,j)=>i!==j)))}
if(a>1&&r>1&&m.slice(0,-1).every(x=>x===1)){let n=r-1,mult2=F*upper(...angular(a,n),2n),simple=2n*F*2n**BigInt(N-1)*upper(...angular(a,n-1),2n),heavy=0n;for(let j=0;j<a;j++){let z=0n;for(let h=j;h<a;h++)for(let l=0;l<a-h;l++)z+=F/fact(h)*s1(h,j)*C(n+l-1,l)*2n**BigInt(n+h+n*l)*upper(...angular(a-1-l,n),2n);heavy=mx([heavy,2n*z])}
mult=mult<mult2?mult:mult2;rows.set(1,rows.get(1)<simple?rows.get(1):simple);rows.set(a,rows.get(a)<heavy?rows.get(a):heavy)}
let z={mult,rows};cc.set(key,z);return z}
const addR=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mulR=(a,b)=>rat(a[0]*b[0],a[1]*b[1]);
function convB(a,b){let z=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]+=a[i]*b[j];return z}
function powlin(x,h){let z=[1n];for(let i=0;i<h;i++)z=convB(z,[-x,1n]);return z}
function evalP(f,x){let z=0n;for(let c of f)z=z*x+c;return z}
function rationalNorm(f,x,m){let G=divide(f,powlin(x,m).reverse()).reverse(),deg=G.length-1,q=[];for(let u=0;u<m;u++){let z=0n;for(let j=u;j<=deg;j++)z+=G[j]*C(j,u)*x**BigInt(j-u);q.push(z)}
let t=[rat(1n,q[0])];for(let u=1;u<m;u++){let z=[0n,1n];for(let j=1;j<=u;j++)z=addR(z,mulR([q[j],1n],t[u-j]));t.push(mulR([-1n,q[0]],z))}
let H=[];for(let h=0;h<m;h++){let out=Array(f.length-1).fill(null).map(()=>[0n,1n]);for(let u=0;u<m-h;u++){let a=convB(G,powlin(x,h+u));for(let i=0;i<a.length;i++)out[i]=addR(out[i],mulR([a[i],1n],t[u]))}H.push(out)}
let norms=[];for(let j=0;j<m;j++){let out=Array(f.length-1).fill(null).map(()=>[0n,1n]);for(let h=j;h<m;h++){let c=rat((h-j)%2?-s1(h,j):s1(h,j),fact(h)*x**BigInt(h));for(let i=0;i<out.length;i++)out[i]=addR(out[i],mulR(c,H[h][i]))}norms.push(out.reduce((z,v)=>addR(z,[abs(v[0]),v[1]]),[0n,1n]))}
return norms.reduce((a,b)=>a[0]*b[1]>=b[0]*a[1]?a:b,[0n,1n])}
function radius(g,f){let m=g.flatMap(([k,f])=>Array(f.length-1).fill(k)),N=m.reduce((a,b)=>a+b,0),r=m.length,con=constants(m),data=g.map(([k,f])=>[k,f.length-1,mahler(f),(r-1)*k+N-r]);let all=[];for(let [mi,co] of [[0,con.mult],...con.rows.entries()]){let num=co,den=Q;for(let [k,d,H,D] of data){let z=D-(mi===k&&d===1?N-k:0);if(z<0)throw Error("degree");num*=H**BigInt(z);den*=Qg**BigInt(z)}let cap=(num+den-1n)/den;if(mi){let G=g.find(([k,f])=>k===mi)[1],roots=[-2n,-1n,1n,2n].filter(x=>!evalP(G,x));if(roots.length===G.length-1){let v=0n;for(let x of roots){let [a,b]=rationalNorm(f,x,mi);v=mx([v,(all[0]*2n*a+b-1n)/b])}cap=cap<v?cap:v}}all.push(cap)}return [m,mx(all)]}
let counts={},maxs={},largest=0n,winner=null;
for(let line of repeatedF){let f=line.split(",").map(Number),g=groups(f),[m,u]=radius(g,f.map(BigInt)),key=m.join(",");counts[key]=(counts[key]||0)+1;if(!maxs[key]||u>maxs[key])maxs[key]=u;if(u>largest){largest=u;winner=[line,m,String(u),g.map(([k,f])=>[k,f.map(String)])]}}
console.log({counts,winner,maxs:Object.fromEntries(Object.entries(maxs).map(([k,v])=>[k,String(v)])),groupCache:gc.size});if(largest!==4512707832014457n)throw Error("radius");let simple=(old(Array(10).fill(1),2)+Q*Q-1n)/(Q*Q);if(simple!==364685591001745n)throw Error("simple");
```

The angular arithmetic helpers are inherited from Neményi's cited exact replay, with the new split applied to every intact subset rather than only one-heavy profiles. The additional empirical rational-norm comparison used the same row formula and independent determinant/minor calculation, but is not needed to certify the uniform upper radius. No Lean rebuild or substitution through the downstream positivity/cutoff definitions was performed; the recurrence premise, not just an arbitrary collection of bases, remains indispensable.

## Three fresh archive routes

- [Marked companion squarefree-factor minima](https://github.com/eliottcassidy2000/math/blob/d2b1770a459270cfd078e8b7d319cff03e8cf935/05-knowledge/results/marked_companion_squarefree_factor_minima_20261211.md): different irreducible components carry different real scales despite the same Smith class. The actual multiplicity groups here similarly carry their own Mahler budgets; no root-by-root independent upper bound is needed.
- [Principia repair resultant Mahler exclusion](https://github.com/eliottcassidy2000/math/blob/d2b1770a459270cfd078e8b7d319cff03e8cf935/research/cauchy-principia-collatz-resultant-mahler-separated-repair-exclusion.md): products over each actual root constellation convert a resultant requirement to a Mahler budget. The new repeated-root ledger uses that same multiplicative budget, strengthened by certified squaring transforms, not a Collatz cycle proof.
- [September planar quartic common boundary root](https://github.com/eliottcassidy2000/math/blob/d2b1770a459270cfd078e8b7d319cff03e8cf935/05-knowledge/results/planar_jc48_sep08_quartic_common_root.md): the global obstruction needs the actual zero multiplicities and named boundary valuations, not a generic top-face model. Our rational-group branch reads precisely the actual named interpolation row rather than paying a uniform complex-root norm. This is an exact methodological bridge, not a planar Keller theorem.
