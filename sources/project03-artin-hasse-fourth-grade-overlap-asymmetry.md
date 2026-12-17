# The fourth Artin–Hasse grade breaks overlap symmetry before the denominator caps separate

The [Artin–Hasse marked residue blocks](https://github.com/eliottcassidy2000/math/blob/c63411482b421c86199b281ace4c3fd8e7c6056c/research/project03-artin-hasse-residue-block-relative-smith.md) give symmetric overlap profiles through N=3(p−1). Extending the truncation by one grade already gives asymmetry, even while the *largest* penalties are still equal. This is another instance of the [marked lattice distinction](https://github.com/eliottcassidy2000/math/blob/50891528af34a697bf0f90892ae243cd6e4ba6af/research/project03-normalized-jet-logarithmic-marked-lattice.md): compare actual channels, not just the largest denominator or the determinant.

## Fourth-grade formula for every odd p

Use relative Smith exponents in p-digits for B relative to A, where B is the powers of log(1+T) and A is the ordinary monomial lattice. Positive residue classes are labeled by j=1,…,p−1. For N≤4(p−1), retain the earlier rules on blocks of at most three grades. Each new four-grade block has exponents
```
j=1:  (−1,−1,0,+2)
j=2:  (−2,−1,+1,+2)
j≥3:  (−3,−1,+1,+3).
```
Thus the first asymmetric overlap is at **N=3p−2**. Its two largest denominator penalties are both 2, but the depth-four block has two negative one-digit channels and one positive two-digit channel. At N=4(p−1), each index is p^(4p−7), but the quotients are not abstractly isomorphic:
```
B/(A∩B): (Z/p³)^(p−3) ⊕ Z/p² ⊕ (Z/p)^p
A/(A∩B): (Z/p³)^(p−3) ⊕ (Z/p²)^2 ⊕ (Z/p)^(p−2).
```
Over a ramified DVR multiply these exponents by v_R(p). This is the normalized comparison; it does not override the affine law for unnormalized Smith profiles or establish any global identification.

## Proof by a two-minor and one inverse coefficient

Put ℓ=p−1. Since 4(p−1)<p² for odd p, in this range the Artin–Hasse log is simply f(z)=z(1+z^ℓ/p). For the four grades j,j+ℓ,j+2ℓ,j+3ℓ, the lower triangular entry with zero-based row r and column c is
```
B[r,c] = p^(c−r) · binom(j+cℓ,r−c),  r≥c.
```
Its determinant is 1. The minimum valuations of its entries are −1,−2,−3 respectively in the three cases j=1, j=2, j≥3. For the two-minor, the only possible denominator p⁴ uses rows (2,3), columns (0,1). Writing h=j+ℓ, its integer numerator is
```
binom(j,2) binom(h,2) − h binom(j,3)
= j(j−1)h(j+3p−2)/12.
```
For j=2 this has valuation exactly one, including p=3; for j≥3 it is a unit. For j=1 it is zero. Of the two possible minors with denominator p³ at j=1, the one on rows (2,3), columns (0,2) vanishes, and the one on rows (1,3), columns (0,1) has numerator binom(p,2), of valuation one. The minor on rows (1,3), columns (0,2) has valuation exactly −2. Hence the sums of the two smallest exponents are −2,−3,−4.

Finally the inverse comes from compositional reversion of f. For n=m+kℓ, Lagrange inversion gives the degree-n coefficient in f^(-1)(z)^m as
```
(−1)^k p^(−k) · (m/n) binom(n+k−1,k).
```
At k=3,m=j this is −j(n+1)(n+2)/(6p³). It has valuation −2 for j=1,2 and −3 otherwise; all shorter inverse entries have valuation at least −2 in every case (the k=2 expression simplifies to m(n+1)/(2p²)). The largest exponent is therefore +2,+2,+3 respectively. Together with determinant one, the entry and two-minor valuations give the three displayed profiles. This isolates the first asymmetry at the level of channels rather than accumulated size.

## Independent replay from the original logarithmic coordinate

The extension of the earlier exact modular elimination checks 272 (p,N) pairs, without using the Artin–Hasse blocks to form its test matrix.

```js
function verify(){
const gcd=(a,b)=>b?gcd(b,a%b):a;
const inv=(a,m)=>{let b=m,s=1n,t=0n;while(b){let q=a/b;[a,b]=[b,a%b];[s,t]=[t,s-q*t]}if(a!==1n)throw Error('nonunit');return (s%m+m)%m};
let cases=0;
for(const q of [3,5,7,11,13,17,19])for(let N=1;N<=4*(q-1);N++){
 const p=BigInt(q); let D=1n;for(let k=1n;k<=N;k++)D=D*k/gcd(D,k);
 const shift=D%p===0n?N:0, M=p**BigInt(shift+5), pow=Array.from({length:N+1},(_,i)=>D**BigInt(i)%M);
 const C=Array.from({length:N+1},()=>Array(N+1).fill(0n));
 let u=Array(N+1).fill(0n);u[0]=1n;for(let j=0;j<=N;j++){
 for(let i=0;i<=N;i++)C[i][j]=u[i]*pow[N-j]%M;
 let v=Array(N+1).fill(0n);for(let i=0;i<=N;i++)for(let k=1;k<=N-i;k++)v[i+k]=(v[i+k]+u[i]*(D/BigInt(k))*BigInt(k%2?1:-1))%M;
 u=v.map(x=>(x+M)%M);}
 const val=x=>{if(!x)return shift+5;let k=0;while(x%p===0n){k++;x/=p}return k;};
 let e=[];for(let j=0;j<=N;j++){
 let a=j,b=j;for(let i=j;i<=N;i++)for(let k=j;k<=N;k++)if(val(C[i][k])<val(C[a][b]))[a,b]=[i,k];
 [C[a],C[j]]=[C[j],C[a]];for(let i=j;i<=N;i++)[C[i][b],C[i][j]]=[C[i][j],C[i][b]];
 let v=val(C[j][j]), d=p**BigInt(v), m=M/d, z=inv(C[j][j]/d,m);e.push(v-shift);
 for(let i=j+1;i<=N;i++){let t=C[i][j]/d*z%m; for(let k=j+1;k<=N;k++)C[i][k]=((C[i][k]-t*C[j][k])%M+M)%M;}
 }
 let wanted=[0];for(let j=1;j<q&&j<=N;j++){let l=1+Math.floor((N-j)/(q-1));if(l===1)wanted.push(0);else if(l===2)wanted.push(-1,1);else if(l===3){if(j===1)wanted.push(-1,0,1);else wanted.push(-2,0,2);}else if(j===1)wanted.push(-1,-1,0,2);else if(j===2)wanted.push(-2,-1,1,2);else wanted.push(-3,-1,1,3);}
 wanted.sort((a,b)=>a-b);if(String(e)!==String(wanted))throw Error([q,N,e,wanted].join(':'));cases++;
}
return cases;}
if(verify()!==272)throw Error('fourth-grade replay');

```
