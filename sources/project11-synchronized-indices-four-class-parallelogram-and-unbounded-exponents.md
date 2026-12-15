# Four synchronized flags: the class parallelogram and an exponent-eight example

This extends the [signed ideal-class budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6eed693885f7077380eac90dfed0e871153298b4/sources/project11-synchronized-indices-ideal-class-sign-budget.md). The ambient index is the square of the common rational ideal norm. The maps may differ; this is not a shared map or an absolute-shtuka construction.

## Four inverse orbits

Let four target classes have distinct inverse orbits {c,-c} and lie in one coset of A/2A. Their signed length is either 3 or 4. It is **3 exactly when representatives can be signed and reordered to obey**
```
c₁+c₄=c₂+c₃.
```
Two factors provide at most two inverse orbits. Three factors provide at most four, represented by a+b+c, a+b−c, a−b+c, a−b−c; these satisfy the displayed equality. Conversely choose reordered signed representatives with this equality. Solve 2c=c₁−c₂ and 2b=c₁−c₃; these are solvable by the common-genus condition, and sign changes do not change the coset modulo 2A. Take a=c₁−b−c. The four displayed sums then give the requested representatives. If no such relation holds, four factors suffice by the closing-term construction. This also makes the common-genus cases with three distinct inverse orbits exact: length 3, regardless of relations.

## Concrete exponent eight

Let K=Q(sqrt(−199)), w=(1+sqrt(−199))/2 and P=(2,w−1). Its conjugate lies over the other root mod 2. The element 21+w has norm 512=2⁹ and is divisible only by P among the two primes above 2. Thus P^9 is principal. No element of norm 2 or 8 exists: a nonrational integer x+yw has norm at least 199/4, and rational integer norms are squares. The class g=[P] has exact order 9. Enumerating reduced forms gives class number 9, so this is the whole class group.

The four classes 0,g,2g,4g are in one genus and in distinct inverse orbits. A signed parallelogram would require ±1±2±4=0 mod 9, impossible. Hence the least common component index avoiding primes at most y is asymptotic to **y⁸** (least norm asymptotic to y⁴), by the [class-prime argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6eed693885f7077380eac90dfed0e871153298b4/sources/project11-synchronized-indices-ideal-class-sign-budget.md#proof).

The finite minimum can be computed by taking the smallest prime above y in each inverse class and minimizing over compatible four-factor multisets. Repetition is permitted. If the candidate norm is <y⁵, no longer multiset wins. At y=1000 the minimum norm is 1009²·1013²=1,044,723,161,689 (factor classes ±2g twice and ±3g twice). At y=10,000 the winning class multiset is 1,1,2,4.

## Arbitrarily large sharp exponents

For every fixed r≥2 there is an imaginary quadratic maximal order and r same-genus target classes with signed length exactly r. Set C=(r−1)! and B=2C+1. If r targets are produced by fewer than r signs, arrange their sign vectors as the rows of a matrix with fewer than r columns. There is a nonzero integral left-kernel vector with entries of absolute value ≤C: take one dependent row and a maximal independent row system, then form the determinant cofactors over independent columns. (At rank zero use a unit vector.) It yields a relation among the classes with those small coefficients.

Choose a class a in 2A of order >B^r, and take a,Ba,…,B^(r−1)a. No such small-coefficient relation is possible: the largest nonzero term dominates the rest in the integers, while the absolute sum is <B^r, less than the order. These targets have length at least r; the common-genus construction gives ≤r. To obtain a explicitly, take a prime D≡7 mod 8 with D>4·2^(2B^r), which exists by Dirichlet, and use a=2[P] for one of the primes above 2 in Q(sqrt(−D)). If P^h was principal for 1≤h≤2B^r, a generator would have norm 2^h<D/4, hence be a rational integer. A rational integer has the same valuations at both primes over 2 and cannot generate P^h. Thus the order is large enough. This gives sharp y^(2r) in a family of finite arithmetic comparison models, without claiming these models are selected by Lean.

Replay for the order-nine field:
```js

const forms=[[1,1,50]];
for(let j=1;j<=4;j++){const r=Array.from({length:2**j},(_,i)=>i).find(i=>i%2===1&&(i*i-i+50)%(2**j)===0);forms.push([2**j,1-2*r,(r*r-r+50)/(2**j)]);}
function sign(X){let T=new Set([0]);for(const a of X)T=new Set([...T].flatMap(x=>[(x+a)%9,(x-a+9)%9]));return T;}
const list=[];
function rec(n,i,A=[]){if(!n){if([0,1,2,4].every(x=>sign(A).has(x)))list.push(A);return}
for(let j=i;j<5;j++)rec(n-1,j,[...A,j]);}
for(let n=0;n<=4;n++)rec(n,0);
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
function has(n,[a,b,c]){const D=4*a*c-b*b;for(let y=0;D*y*y<=4*a*n;y++){
 const z=4*a*n-D*y*y,s=Math.floor(Math.sqrt(z));if(s*s===z&&((s-b*y)%(2*a)===0||(-s-b*y)%(2*a)===0))return true;}
 return false;}
function norm(y){
 const p=forms.map(F=>{let p=y+1;while(!prime(p)||!has(p,F))p++;return p});
 const candidates=list.map(L=>[L,L.reduce((v,j)=>v*BigInt(p[j]),1n)]).sort((a,b)=>a[1]<b[1]?-1:a[1]>b[1]?1:0);
 const [signature,n]=candidates[0];return {y,p,signature,m:n.toString(),index:(n*n).toString(),strict:n<BigInt(y)**5n};
}

let reduced=[];
for (let a=1;3*a*a<=199;a++) for(let b=-a;b<=a;b++){
 const c=(b*b+199)/(4*a);
 if(c%1===0&&c>=a&&((Math.abs(b)!==a&&c!==a)||b>=0))reduced.push([a,b,c]);
}
if(reduced.length!==9 || list.length!==13 || list.some(x=>x.length!==4))throw Error('class check');
console.log(JSON.stringify({reduced,forms,list,replay:[200,1000,10000].map(norm)},null,2));
```
