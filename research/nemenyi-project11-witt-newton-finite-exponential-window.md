# A finite exponential window for odd-prime Witt Newton columns

**Proved in the aligned scalar chart.** Let \(p\ge5\), \(e=p-1\), \(1\le r\le e\), and \(u=r+e\). Put \(C_r(a)=(p^a)_{a+r}\), and \(x_a=\lim_r C_r(a)\). For every \(a<b\),
\[
\frac{C_r(b)-C_r(a)}{x_b-x_a}
  \equiv (1-p^e)^{p^r}\pmod {p^{2u+1}}.
\]
Thus every nonzero entry in column \(j\) of the [normalized Newton matrix](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3b1f45eadd9210e77eb3f20cd2cfc4acbbf1586e/research/nemenyi-project11-witt-cross-copy-vandermonde-smith.md) has finite/limiting ratio \((1-p^e)^{j p^r}\) at that precision.

This answers which mechanism supplies the quadratic scale. Write \(t=p^r\log(1-p^e)\). The cubic pivot contrast supplies \(j t^2/2\) and the products of first contrasts supply \(\binom j2 t^2\). Together they give \(j^2t^2/2\) after removing the exact common linear term \(jt\). In addition, if \(v_p(j)\le u\), the **raw** first changed digit of that column is exactly at \(u+v_p(j)\), with signed unit \(-j/p^{v_p(j)}\bmod p\). This follows from the odd-prime exponent lifting formula and is not limited to \(v_p(j)=1\).

## Uniform finite-depth error check

Use the [aligned ghost recurrence](https://github.com/eliottcassidy2000/absolute-shtuka/blob/96dba020702cfefc1c3b37bf6673d6368833abd3/research/heraclitus-project11-witt-aligned-tail-cross-copy-isometry.md), with \(\ell_a\) the pivot logarithm and \(J=J(a)\). First take adjacent copy counts. The [signed first-digit proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/04657f3e7f00a20841fa2f31bf6beea468aed2cf/research/euclid-project11-witt-odd-cross-copy-first-error-digit.md) bounds the terms besides the pivot as follows, with all valuations stated *after subtracting \(J\)*:

* Matched delay errors have lower bounds \(r+e+e(p^s-1)-2s\), \(s\ge1\), including the mixed difference. The least lower bound is \(u+e^2-2>2u\).
* Omitted delays \(s\ge r\) have valuations \(e(p^s-1)>2u\). It suffices to check \(s=r=1\) and then increase \(r\), since the left grows faster than \(2r\).
* Matched pre-pivot terms have bound \(h p^{r+h}-e h(h+1)/2-h\), at least \(p^{r+1}-e-1>2u\). The extra pre-pivot term at \(h=a+1\ge2\) has bound \(h p^{r+h}-e h(h+1)/2-2h-r+1\), also \(>2u\), by checking \(h=2,r=1\) and increasing either. The inequalities follow by subtracting consecutive bounds in \(h\) or \(r\).

The fixed-point equation gives \(-\Delta\ell/\Delta x\equiv1\bmod p^{e^2}\) because \(v_p(\Delta\Phi_s(x)/\Delta x)=e(p^s-1)\), and \(e^2>u\). All pivots agree with \(\ell_1=\log(1-p^e)\) modulo \(p^{J(1)}\), with \(J(1)=3e+1\). Thus in the degree-two pivot term one may replace the average of the two logs by \(\ell_1\): the discarded valuation in the quotient is at least \(r+J(1)\ge2u+1\). In the degree-three term, the secant of the cubic is congruent to \(3\ell_1^2\) at the precision needed, and 6 is a unit. The degree \(k\ge4\) terms have valuation at least \((k-1)u-v_p(k!)\ge2u+1\) after dividing by the limiting difference. Consequently the normalized result is \(1+t+t^2/2\), equal to \(\exp(t)\) at this precision. All estimates are uniform in the copy index. Summing adjacent differences preserves the claimed congruence for arbitrary \(a<b\), since their smallest valuation occurs only at the first adjacent pair.

The split between one coefficient's intrinsic correction and products of earlier coefficients parallels the [archived mixed jet order](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/tournament-clock-hidden-mass-mixed-jet-order.md). The result concerns finite depths in the stated window; it does not assert that multiplying by one common exponential works at arbitrary depth or delivers global descent.

## Replay

156 exact scalar ratios and the same number of normalized column products, including \(j=5\) at \(p=5\).

```js
const mod=(a,p)=>(a%p+p)%p;
function pow(a,n,m){let z=1n;a=mod(a,m);for(;n;n>>=1n,a=a*a%m)if(n&1n)z=z*a%m;return z}
function chart(p,a,R,K){const out=[];for(let i=0;i<=a+R;i++){const d=p**BigInt(i),M=d*p**BigInt(K);let z=p**BigInt(a);for(let j=0;j<i;j++)z-=p**BigInt(j)*pow(out[j],p**BigInt(i-j),M);z=mod(z,M);if(z%d)throw Error('ghost');out.push(z/d);}return out}
function limit(p,c,K){const M=p**BigInt(K),P=p**BigInt(K+2),z=(1n-pow(c,P,M*P))/P;let x=0n;for(let i=0;i<=K;i++){let y=z;for(let s=1n;2n*p**s-s<BigInt(K);s++){const u=p**s;y-=pow(x,u,M*u)/u;}x=mod(y,M);}return x}
const J=(p,a)=>(p-1n)*BigInt((a+1)*(a+2)/2)+BigInt(a);
let checks=0,cols=0;
for(const p of [5n,7n,11n])for(let r=1;r<Number(p);r++){
 const A=p===5n?[1,2,3,4,5,6]:[1,2,4,6],u=BigInt(r)+p-1n,U=p**(2n*u+1n),K=Number(J(p,A.at(-1))+2n*u+6n),Q=p**BigInt(K);
 const cs=A.map(a=>chart(p,a,r,K+1)),X=cs.map((c,i)=>c[A[i]+r]),Y=cs.map((c,i)=>limit(p,c[A[i]],K));
 const R=pow(1n-p**(p-1n),p**BigInt(r),U);
 for(let i=1;i<A.length;i++){
  let prod=1n;
  for(let j=0;j<i;j++){
   const v=p**J(p,A[j]),z=mod((Y[i]-Y[j])/v,U),x=mod((X[i]-X[j])/v,U),inv=pow(z,U-U/p-1n,U),a=mod(x*inv,U);
   if(a!==R)throw Error([String(p),r,i,j,String(a),String(R)]);
   checks++;prod=mod(prod*a,U);
   if(prod!==pow(R,BigInt(j+1),U))throw Error('column');
   cols++;
  }
 }
}
console.log(checks,cols);
```
