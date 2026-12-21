# Combining the two legal-grid source bounds in w885786

The [polynomial input k cutoff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/84a9da9c021a62613ab964e05614a7975b8116fc/research/heraclitus-project11-roth-cutoff-sharp-normalized-polynomial-budget.md) and [square clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f0cebe31f79ad8cc421caedd4268d37544e48d10/research/heraclitus-project11-roth-log-budget-sharp-grid-square.md) enter **the same** logarithm bound in [M00090, w641949](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean). On the actual grid in w978737 the least uniform integer coefficient on P²n² for this intermediate log₂ cutoff is **977,761** (the released more general bound uses 2,130,000). The maximizing normalized input is degree three, accuracy zero. This is an exact source-edge refinement, not a rebuilt theorem.

The [reading edition remains unchanged](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e). The definition being priced is explicitly [M67108 w885786](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M67108.lean#L6-L9), not the final output of w761092. Write P=floor(log₂(d(t+1)))+2, n=w591814(d,t), k=w002529(n,d,w149115(t)), W=w879222(210n), N=2000k⁸+2. Then the exponent input E=w673512(2,1000k⁸)=N²⁰. Exact expansion gives
```
log₂ D = 2 + 210(floor(log₂ n)+2)n²W²
           +210n[7+7log₂n+2log₂W+4log₂210+80log₂N].
```
For P≥4 we have log₂k<20Pn from the legal polynomial cutoff, log₂n<2P+1 from the grid envelope, and W²≤(121/4)P from the sharp clock. Since N<2¹¹k⁸, the term involving k contributes <2,688,000/P≤672,000 after dividing by P²n². The pure exponential term contributes ≤114345/8 by the sharp grid calculation. Everything else, including the outer factor 4, is bounded by 2/(P²n²)+210(931+15P)/(P²n)<501 using n≥26, P≥4, log₂(W²)≤5+P and log₂210<8. In particular the total is <687,000 for every P≥4.

At P=3 the only legal inputs have t=0 and d=2 or 3; n=26 for both. D increases strictly with the positive k and k is larger at d=3. The interval replay gives 977760<log₂D/(P²n²)<977761 there, requiring no construction of D itself. The real value is about 977760.970126. Exact signs use the atanh logarithm series at normalized mantissa in [1,2], where the argument is at most 1/3. After 24 terms the positive tail is <3/3^49 and each scaled truncation costs less than one integer tick. No downstream proof constants have been changed.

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

```
