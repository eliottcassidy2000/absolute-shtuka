# Capped critical values price a moving Skolem guard

Starting point: [the constant-edge Newton collision correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d5ca7ba01c284ede20b7a07cf658220f8bd94c00/research/skolem-vertical-content-newton-root-collision-correction.md). Here the edge polynomial itself moves. The result concerns the guard for the rank-one cutoff, not any new arithmetic hypothesis.

Work in equal residue characteristic zero at a uniformizer t. Let H_t(w) be integral of degree D with unit leading coefficient and let a>=1. Treat Y as a Gauss unit with transcendental residue. For F(t,v)=t^(-a)H_t(t^b v), the discriminant of F−Y has vertical exponent
```
(D−1)(bD−2a) + sum_c min(a, val_t(H_t(c))),
```
where c runs over critical points of H_t with multiplicity, and val(0)=infinity. Indeed scaling gives the first term; the critical-value resultant gives the other terms. The independent Y makes the minimum exact even if the valuations tie. Critical points whose reductions are not roots of H_0 contribute zero.

**Stability up to the guard scale.** For every integral deformation H_t=H_0+t^a G_t, the extra content is exactly a*deg gcd(H_0,H_0'). No assumption of simple residual critical points is needed. To see it, let alpha be a root of H_0 of multiplicity m>=2, and let z=c−alpha for a critical point above it (pass to a constant splitting field). The derivative relation gives (m−1)val(z)>=a since the coefficient of z^(m−1) is a unit. Hence H_0(c) has valuation at least ma/(m−1)>a, and the perturbation is integral times t^a. All m−1 critical values over alpha attain the cap a; count these by reducing H_t'. In particular the a=1 gcd rule from the constant family survives arbitrary integral t-dependent perturbations.

**Exact correction below the guard scale.** Locally write H_t=z^m U(z)+t^n z^j V_t(z) with U(0),V_t(0) units, m>=2, n>=1, 0<=j<m. For j=0 the same derivative estimate gives val(z)>=n/(m−1), so all m−1 critical values have valuation n. The contribution is (m−1)min(a,n). For j>=1 there are j−1 stationary critical points at 0, and the other m−j critical points have val(z)=n/(m−j). Divide the derivative by z^(j−1) to see the two unit terms balancing. At a moving critical point, substitute this balance back into H_t: after division by t^n z^j the leading unit is (1−j/m)V_t(0), so all those critical values have valuation mn/(m−j). The contribution is
```
(j−1)a + (m−j) min(a, mn/(m−j)).
```
This permits fractional critical-value slopes even though the total content exponent is an integer.

**Same first Newton data, three different answers.** Take a=b=3, H_t=w(w+1)^3+t w(w+1)^j, j=0,1,2. The base exponent is 18; every coefficient has the same valuation across the family, and the full residual edge polynomial is the same. At w=−1 the corrections are 2,3,6, giving exact vertical exponents 20,21,24. Thus even marking the repeated root is insufficient below the guard scale: its first perturbation and its tangency order are the data to retain. At or above the guard scale the gcd alone suffices. This is analogous to a shared-register square audit where one retains a branch until the next digit changes the test, rather than charging every possible finer read.

Replay: exact polynomial Sylvester determinant in t after specializing Y=2. Since the proof supplies the generic lower bound, reproducing it at one specialization checks equality; this is not a numerical valuation.
```js

const add=(a,b,s=1)=>{const c=a.slice();for(let i=0;i<b.length;i++)c[i]=(c[i]??0)+s*b[i];return c;};
const mul=(a,b)=>{let c=[];for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=(c[i+j]??0)+a[i]*b[j];return c;};
function det(A) {
 const N=A.length, memo=new Map();
 const rec=mask=>{
  if(!mask)return [1];if(memo.has(mask))return memo.get(mask);
  const cols=Array.from({length:N},(_,i)=>i).filter(i=>mask>>i&1);const row=N-cols.length;
  let ans=[];
  for(let k=0;k<cols.length;k++){let j=cols[k];if(A[row][j].length)ans=add(ans,mul(A[row][j],rec(mask^(1<<j))),(-1)**k);}
  memo.set(mask,ans);return ans;
 };return rec((1<<N)-1);
}
for(let j=0;j<=2;j++){
 const P=[[0,0,0,-2],[1],[3],[3],[1]];
 const bin=[[1],[1,1],[1,2,1]][j];for(let i=0;i<=j;i++)P[i+1][1]=bin[i];
 const Q=P.slice(1).map((a,i)=>a.map(x=>x*(i+1))); const A=Array.from({length:7},()=>Array.from({length:7},()=>[]));
 for(let i=0;i<3;i++)for(let k=0;k<5;k++)A[i][i+k]=P[4-k];
 for(let i=0;i<4;i++)for(let k=0;k<4;k++)A[3+i][i+k]=Q[3-k];
 const d=det(A),v=d.findIndex(x=>x!==0);if(v!==[2,3,6][j])throw Error('wrong exponent '+d);
 console.log(j, v, d[v], 18+v);
}

```
