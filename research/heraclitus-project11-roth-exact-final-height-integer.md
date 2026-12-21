# Exact integer cost of the released Roth final composition

The least uniform integer multiplying g⁶P⁵ in the final binary log comparison is **151321008848509287**, attained up to the final rounding at degree 3, accuracy index 0. This replaces the power-of-two rounding in the [previous terminal audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/08c9a083f427da3e2568eee7c3abce4127543e39/research/heraclitus-project11-roth-final-height-power-of-two.md). Original interface: [M00090 w978737](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L98-L139). External [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) is unchanged. This is an arithmetic audit of the same composition, not a rebuilt Lean theorem or an improved proof of Roth's underlying statement.

Use g=t+1 and P=floor(log₂(dg))+2. Write H for the assembled multiplier, B for the exit, n for the dimension, k for the polynomial cutoff, R,D,Q and u for the [exit-wrapper terms](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cc91cb05f7cdbad8ac238a8cb8153326ad17321c/research/heraclitus-project11-roth-exit-wrapper-sharp-coefficient.md). The sharp-point proof needs three ranges:

* P≥6. Keep the 1/P term instead of flattening it at P=4 in the [inner input estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/92f422c2fd6e718c82eb74b309a6c7a336096adb/research/heraclitus-project11-roth-combined-source-input-sharp-modulus.md). Then log₂D/(P²n²)<2688000/P+15000 and log₂R/(P²n²)<740000/P using n≥26. Consequently log₂Q/(P²n²)<3669600000/P+18003000≤629603000. Since u≤530(85n+2094) and n≤12Pg², the main 2u log₂Q contribution divided by g⁶P⁵ is at most 1060·629603000·(85·1728+2094·24). The remaining terms are bounded by 20000000 on the normalized scale: the dominant one is at most 2·185000·144/P from R, and the other terms are bounded in total by 430Pn (log₂k<20Pn, the extra terminal comparison costs at most 91Pn, and constant additions are smaller than 19Pn). Total ≤131564462048480000.
* P=4,5. All 28 sites satisfy a strict normalized bound of 118000000000000000 using only bit lengths (replay below).
* P=3. Only d=2,3, both with g=1,n=26. The multipliers are strictly increasing in d there, because k, hence B, and every d-dependent coefficient of H increases. At d=3, bound the normalized log directly between consecutive integers with the logarithm series. The main expression for log₂H is log₂B + 1 + 2log₂k + 2log₂5 + log₂7. The omitted positive terms from the outer additions and k+1 are less than 8·10⁻³⁰ bits, since k,B>2¹²⁰. For log₂B, the source additions R+1,L+1,(L+1)R+1 collectively cost less than the same allowance, including propagation of the R+1 term through Q and u: here R>2¹⁰⁰⁰ and both L and (L+1)R exceed R. At the corner the computed value is about 151321008848509286.243171. The ceiling is therefore sharp for this exact numerical composition.

## Finite checks

```js
const bits=x=>BigInt(x.toString(2).length);
let count=0;
for(let d=2n;d<16n;d++)for(let g=1n;d*g<16n;g++){
 const P=bits(d*g)+1n;
 if(P<4n)continue;
 count++;
 const n=12n*bits(d)*g*g+2n,E=384n*n*d*d*g;
 const W=2n*BigInt(Math.floor(Math.sqrt(Number(bits(1260n*n)))))+3n;
 const k0=4n*n*bits(E+2n*n+2n),N0=11n+8n*k0;
 const R=N0*(4620n*n+40n);
 const D=2n+210n*(bits(n)+1n)*n*n*W*W+
     210n*n*(7n+7n*bits(n)+2n*bits(W)+32n+80n*N0);
 const Q=600n*(R+1n+2n*D)+1400n+200n*n*n;
 const u=530n*(84n*n+94n+(n>2000n?n:2000n));
 const H0=2n*(14n+8n*k0+R+u*Q+2n)+91n*P*n;
 if(H0>=118000000000000000n*P**5n*g**6n)throw Error('small P');
}
if(count!==28)throw Error('grid');

```

## Rational interval at the maximizing corner

```js


const scale=10n**30n;
const up=(a,b)=>(a+b-1n)/b;
function ln(a,b){
 const x=a-b,y=a+b;let xk=x,yk=y,lo=0n;
 if(a<b||a>2n*b)throw Error("mantissa");
 for(let j=0n;j<48n;j++){
  lo+=2n*scale*xk/((2n*j+1n)*yk);xk*=x*x;yk*=y*y;
 }
 if(3n*scale>=3n**97n)throw Error("tail");
 return [lo,lo+49n];
}
const L2=ln(2n,1n);
function lg(n){
 const e=BigInt(n.toString(2).length-1),h=e>90n?e-90n:0n,S=1n<<(e-h),a=n>>h,b=(a<<h)===n?a:a+1n;
 return [e*scale+ln(a,S)[0]*scale/L2[1],e*scale+up(ln(b,S)[1]*scale,L2[0])];
}
const n=26n,d=3n,P=3n,w=9n, e=384n*n*d*d, B=e+2n*n+2n, K=(d-1n)*(n+2n)*(e+1n),k=6n*(B**(4n*n-2n)+K+4n*n)+e+8n*(d+2n);
const N=2000n*k**8n+2n;
const V=[0,1].map(i=>(2n+210n*6n*n*n*w*w+210n*n*7n)*scale+210n*n*(7n*lg(n)[i]+2n*lg(w)[i]+4n*lg(210n)[i]+80n*lg(N)[i]));
const D=P*P*n*n*scale;
if(!(977760n*D<V[0]&&V[1]<977761n*D))throw Error("sharp integer");


const re=4620n*n+40n;
const u=530n*(84n*n+94n+2000n);
const L=[0,1].map(i=>re*lg(N)[i]);
const Q=[0,1].map(i=>600n*(2n*V[i]+L[i]+BigInt(i))+200n*lg(100n)[i]+100n*n*n*lg(3n)[i]);
const BLog=[0,1].map(i=>2n*(lg(10000n)[i]+8n*lg(k)[i]+L[i]+u*Q[i])+BigInt(i)*8n);
const Hlog=[0,1].map(i=>BLog[i]+scale+2n*lg(k)[i]+2n*lg(5n)[i]+lg(7n)[i]+BigInt(i)*8n);const den=243n*scale; const C=151321008848509287n; if(!((C-1n)*den<Hlog[0]&&Hlog[1]<C*den))throw Error('least integer');
```
