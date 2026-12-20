# Artin–Hasse eliminates every non-power Witt probe, with no cap ordering

The previous [weighted-cap result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90f59ce8a0adebce65885e22aae499fccfad32ec/research/heraclitus-project11-weighted-order-witt-nonpower-elimination.md) proved integral elimination of non-power pure probes under a weighted ordering. In fact **there is no condition on the caps**. Fix any digit j of p-typical W_d, and let D_n extract the order-n pure coefficient of translation in that digit. For every n, D_n is a polynomial over Z_(p) in D_1,D_p,…,D_(p^s), p^s≤n. All generators belong to the **same** named digit. Thus arbitrary pure-order caps and their powers-only subbanks generate identical integral operator algebras even if some intervening digits are not read.

This is stronger than an equality of residual kernels. It still does not compute the Smith factors of an unequal powers-only bank, or identify a global absolute shtuka.

## The single-digit translation has p-typical logarithm

Work first over Q and use coordinates w_i/p^i, where w_i are the Witt ghost components. Addition is coordinatewise in this chart. Translating by u in digit j shifts w_(j+s)/p^(j+s) by u^(p^s)/p^s for each valid s, and leaves earlier coordinates fixed. If X_i is the ordinary derivative in ghost coordinate w_i/p^i, the generating series of translation operators is
```
T_j(u) = Σ_(n≥0) D_n u^n
       = exp(Σ_(s=0)^(d−1−j) X_(j+s) u^(p^s)/p^s).
```
These derivations commute. The Witt addition polynomials show each D_n preserves Z_(p)[x₀,…,x_(d−1)]; we will not divide an operator by p in this integral ring.

## Artin–Hasse recursion

Let E_p(z)=exp(Σ_(s≥0) z^(p^s)/p^s). It is p-integral, as follows directly from E_p(z)=∏_(m≥1,p∤m)(1−z^m)^(−μ(m)/m): taking logarithms proves equality by the divisor sum, and each rational exponent is p-integral so its binomial series is p-integral. For the latter statement, approximate the exponent by ordinary nonnegative integers in Z_p; each fixed binomial coefficient is continuous and integral on those integers. See also [Katz's discussion of the Artin–Hasse factors](https://web.math.princeton.edu/~nmk/wittchar31.pdf#page=4).

A formal series with p-typical logarithm factors uniquely as
```
T_j(u) = ∏_(s≥0) E_p(C_s u^(p^s)).
```
Construct the factors in increasing s: subtract the previously matched coefficients of the logarithm, whose first remaining possible power is p^s; choose C_s to kill it. Equivalently, comparing the u^(p^s) coefficients gives
```
C_s = D_(p^s) − [u^(p^s)]∏_(i<s) E_p(C_i u^(p^i)).
```
The product coefficients are polynomials over Z_(p). Thus all C_s are integral polynomials in the corresponding power probes. Reading the u^n coefficient gives the asserted expression for D_n, with no later factors. Equality checked over Q is equality of the integral operators, since both sides preserve the same torsion-free polynomial ring. Reduction and base change give the same identities in mixed or equal characteristic.

For p=2 this gives D₃=D₁D₂−D₁³/3; for p=3 it gives D₂=D₁²/2 and D₄=D₁D₃−D₁⁴/8. All compositions are of the one named digit, not of a conveniently available upper digit. The construction extends weight by weight to the infinite-length formal limit whenever the finite order in question makes the expressions well-defined.

## Source comparison and scope

In the [original Project 11 M44118.lean lines 208–275](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L208-L275), w934202 expands composition, w424485 proves commutation, w150186 identifies addition of translations and w047974 reads coefficients as evaluations. The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) is unchanged at the checked revision. This recasts the local coefficient interface as a p-typical generating series; it is not a claim of formal verification or global descent.

An exact rational replay checks 1600 coefficients by specializing the commuting ghost derivations to several scalar tuples at lengths one through four and p=2,3,5,7. The proof uses formal variables and does not rely on those specializations:
```js
function run(p,L,A,N){
 const gcd=(x,y)=>{x=x<0n?-x:x;while(y){[x,y]=[y,x%y];}return x;};
 function Q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){d=-d;n=-n;}const g=gcd(n,d);return[n/g,d/g];}
 const ad=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]), sub=(x,y)=>Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),mu=(x,y)=>Q(x[0]*y[0],x[1]*y[1]), di=(x,y)=>Q(x[0]*y[1],x[1]*y[0]), o=Q(0);
 const zero=()=>Array.from({length:N+1},()=>o);
 function ex(X){let T=zero();T[0]=Q(1);for(let n=1;n<=N;n++){let v=o;for(let i=1;i<=n;i++)v=ad(v,mu(Q(i),mu(X[i],T[n-i])));T[n]=di(v,Q(n));}return T;}
 const co=(X,Y)=>X.map((_,i)=>{let x=o;for(let j=0;j<=i;j++)x=ad(x,mu(X[j],Y[i-j]));return x;});
 let X=zero(),H=zero();for(let s=1,j=0;s<=N;s*=p,j++){H[s]=Q(1,s);if(j<L)X[s]=Q(A[j],s);}
 const U=ex(X),E=ex(H);
 if(E.some(x=>x[1]%BigInt(p)===0n))throw Error("AH");
 const powers=(x,k)=>{let v=Q(1);for(let i=0;i<k;i++)v=mu(v,x);return v;};
 let F=zero();F[0]=Q(1);for(let s=1;s<=N;s*=p){let c=sub(U[s],F[s]),Y=zero();for(let k=0;k*s<=N;k++)Y[k*s]=mu(E[k],powers(c,k));F=co(F,Y);}
 if(F.some((v,j)=>v.join()!=U[j].join()))throw Error("coeff");
 return N+1;
}
let sum=0;
for(const p of [2,3,5,7])for(let d=1;d<=4;d++)for(let l=1;l<=4;l++)
 sum+=run(p,d,Array.from({length:d},(_,j)=>l*(j+2)-5),24);
if(sum!==1600)throw Error("count");
```
