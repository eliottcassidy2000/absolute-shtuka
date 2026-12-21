# The joint prime-witness input and wrapper on the released Roth grid

The previous source pass sharpened [the inner D cutoff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/92f422c2fd6e718c82eb74b309a6c7a336096adb/research/heraclitus-project11-roth-combined-source-input-sharp-modulus.md). The next edge is **not D alone**: [M00090, w641949](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L35-L75) feeds (R+1)D² into w257939. The separate R factor comes from w783123 under the w761092/w262951 wrapper (the w641949 proof unfolds all three). The [reading edition is unchanged](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e).

Let n and k be the actual w978737 grid inputs, P the released dyadic budget, and N=2000k⁸+2 as in the prior pass. In the source proof take R=N^(4620n+40) and D=w885786(210,n,N²⁰). Write M=(R+1)D² and Q=(100M³)²⁰⁰·3^(100n²), the quantity bounded in the displayed hQ call in w641949. The least uniform integer coefficients of P²n² in binary logs are
```
log₂ M :       2,221,358
log₂ Q :   1,332,814,322
```
The released hQ bound uses 2³² for the second coefficient on a broader input box. Both grid maxima occur at degree three and accuracy zero. This is an exact comparison of the **actual arguments** before the last Lean wrapper, not a sharpened final height theorem.

## Joint worst case

For P≥4 the previous pass gives log₂D < 687000 P²n² and log₂k<20Pn, so log₂N<11+160Pn. Hence
```
log₂R/(P²n²) < 160(4620+40/n)/P + 11(4620+40/n)/(P² n) < 185000
```
using P≥4, n≥26. Therefore log₂M/(P²n²)<1559001 (the +1 in R+1 costs at most one bit before normalization), and log₂Q/(P²n²)<936000000 after adding the two small factors.

At P=3 the only two possible degrees are 2 and 3, with t=0 and n=26. Both R and D are strictly increasing in k, which is maximal at degree three by the exact source polynomial. The rational interval check below locates the normalized logarithms strictly between each stated integer coefficient and the preceding integer. It uses log₂R ≤ log₂(R+1) < log₂R+1 before dividing; even that whole-bit interval is narrow enough. In particular no astronomical candidate integer R or D is materialized. The rounding certificate and all formulas remain at the original source interface.

```js

const scale=10n**14n;
const up=(a,b)=>(a+b-1n)/b;
function ln(a,b){
 const x=a-b,y=a+b;let xk=x,yk=y,lo=0n;
 if(a<b||a>2n*b)throw Error("mantissa");
 for(let j=0n;j<24n;j++){
  lo+=2n*scale*xk/((2n*j+1n)*yk);xk*=x*x;yk*=y*y;
 }
 if(3n*scale>=3n**49n)throw Error("tail");
 return [lo,lo+25n];
}
const L2=ln(2n,1n);
function lg(n){
 const e=BigInt(n.toString(2).length-1),h=e>40n?e-40n:0n,S=1n<<(e-h),a=n>>h,b=(a<<h)===n?a:a+1n;
 return [e*scale+ln(a,S)[0]*scale/L2[1],e*scale+up(ln(b,S)[1]*scale,L2[0])];
}
const n=26n,d=3n,P=3n,w=9n, e=384n*n*d*d, B=e+2n*n+2n, K=(d-1n)*(n+2n)*(e+1n),k=6n*(B**(4n*n-2n)+K+4n*n)+e+8n*(d+2n);
const N=2000n*k**8n+2n;
const V=[0,1].map(i=>(2n+210n*6n*n*n*w*w+210n*n*7n)*scale+210n*n*(7n*lg(n)[i]+2n*lg(w)[i]+4n*lg(210n)[i]+80n*lg(N)[i]));
const D=P*P*n*n*scale;
if(!(977760n*D<V[0]&&V[1]<977761n*D))throw Error("sharp integer");


const rExponent=4620n*n+40n;
const S=[0,1].map(i=>2n*V[i]+rExponent*lg(N)[i]+BigInt(i)*scale);
const Q=[0,1].map(i=>600n*S[i]+200n*lg(100n)[i]+100n*n*n*lg(3n)[i]);
if(!(2221357n*D<S[0]&&S[1]<2221358n*D))throw Error("sharp prime input");
if(!(1332814321n*D<Q[0]&&Q[1]<1332814322n*D))throw Error("sharp wrapper");

```
