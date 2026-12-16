# Every inner convergent can survive the two-anchor Pareto filters

The [continued-fraction frontier theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/391f97d3c05fd509b21344751f62b8df3652b4cb/sources/two-anchor-multiplier-frontier-continued-fractions.md) puts the front for the mark 1+mD mod D² on an O(log m) list. Here is a family where **none** of the inner convergents is discarded: the frontier has exactly n points for arbitrarily large even n, and (n\asymp\log m/\log\log m). This gives an unconditional growing lower bound and realizes every even frontier size at least four. It does not show sharpness of the logarithmic upper bound.

## Choose the mark and anchor together

Take even n≥4 and the continued fraction
`theta=[0; 2,5,8,…,3(n−1)−1,A]`.
Let p_i/q_i be the convergents, put (m=q_{n-1}), (D=q_n=A m+q_{n-2}), and (d_0=p_n). The last coefficient A is free subject to:

* (A\ge2m+1), so (D\ge2m^2+m).
* D odd and coprime to each earlier (q_i), (1\le i\le n-2).

These are compatible by CRT. For any prime dividing an earlier denominator, if the prime divides m, then (D\equiv q_{n-2}\ne0); otherwise avoid one residue of A. At 2 impose the same nonzero condition. The convergent determinant identity with n even gives (m d_0\equiv-1\pmod D), so this is precisely the d₀ of the two-anchor mark 1+mD covered by the frontier theorem. In every inner shell (k=q_i\) primitivity follows: (d\equiv k d_0\pmod D) is coprime to D, and (d\equiv\pm p_i D\pmod k) up to sign from the least residue representation, so it is also coprime to k.

## Why every determinant is a new record

For an inner convergent let (a=a_{i+1}), (k=q_i), (eta=|k\theta-p_i|). From the complete quotient formula,
`1/(a+2) < k·eta < 1/a`:
the reciprocal of kη is the complete quotient starting at a plus (q_{i-1}/q_i); the two remainder terms are each below one. The normalized determinant is (k\eta-\eta^2). For (k\ge2) and (a\ge5),

```
1/(a+3) < 1/(a+2) − 1/(k²a²) < k eta − eta² < 1/a.
```

The first inequality follows from (k²a²\ge4a²>(a+2)(a+3)). Since the next inner convergent uses a+3, its determinant is strictly smaller than the one before. The heights increase strictly by shell order. The first inner value is <1/5, already below the shell-one determinant (\theta(1-\theta)\ge2/9), since (1/3<\theta<1/2). The proven smallest determinant at shell m is strictly smaller again. Thus the frontier is exactly shell 1, all (q_1,…,q_{n-2}), and m. No other candidates are possible by the continued-fraction theorem.

Finally, `prod_{i=1}^{n−1} a_i ≤ m ≤ prod_{i=1}^{n−1}(a_i+1)`, so (log m=\Theta(n\log n)). Archimedean height versus determinant genuinely needs an unbounded list even with the simplest fixed two-anchor mark family. There is no claim that a sparse bad-prime reserve contains these determinants.

### Exact replay

For n=4 choose A=181. Then m=90, D=16301, d₀=7426, and the four shells are 1,2,11,90. For n=6 the six shells are 1,2,11,90,1001,14104. The following also verifies the integral conditions and strictly descending records at higher n.

```js
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a;};
function setup(n){
 let q=[1n,2n],p=[0n,1n];
 for(let k=2;k<n;k++){let a=BigInt(3*k-1);q.push(a*q[k-1]+q[k-2]);p.push(a*p[k-1]+p[k-2]);}
 const m=q[n-1], B=2n*m+1n;
 for(let A=B;;A++){const D=A*m+q[n-2];if(D%2n===0n||q.slice(1,-1).some(k=>gcd(k,D)>1n))continue;
 const d0=A*p[n-1]+p[n-2], out=[];let w=d0*(D-d0);
 out.push([1n,d0>D-d0?d0:D-d0,w]);
 for(let i=1;i<n-1;i++){
 const k=q[i],x=k*d0-p[i]*D,s=x<0n?-x:x,b=k*D-s,e=s*b;
 if(e>=w||2n*k*s>=D||gcd(k,D)!==1n)throw Error('record');
 out.push([k,b,e]);w=e;
 }
 out.push([m,m*D-1n,m*D-1n]);
 if(m*d0%D!==D-1n||w<=m*D-1n)throw Error('end');
 return {n,m:String(m),D:String(D),d0:String(d0),A:String(A),out:out.map(x=>x.map(String))};
 }
}
for(const n of [4,6,8,10,12])console.log(setup(n));
```

The computation is an exact fixed-anchor result. It does not give general two-point descent across all primes.
