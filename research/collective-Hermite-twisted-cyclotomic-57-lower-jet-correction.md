# Scope correction and exact lower-jet denominator for the 57-root cyclotomic chart

This clarifies the [no-lift twisted collective credit note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/027d970c3eb1cafeae64eeea0c6c7c814ff5c05d/research/collective-Hermite-twisted-root-of-unity-optimal-credits-without-lifting.md). Its exact *top-jet credit theorem* and simultaneous-prime construction stand. The sentence concerning the ordinary last Smith exponent requires the full hypothesis f|r of the previously cited formula, not merely odd p. That hypothesis is deliberately absent from the twisted examples. It is therefore NOT justified to use B-min(t,A) in those examples without checking lower jets. In fact the 57-root case gives a sharp counterexample to that extrapolation.

For p=3,R=57,m=243,r=5 and normalized roots of T^57-T, choose any integral depth t≥1. Put B=(57*243-1)t-5=13850t-5. The exact last ordinary Smith exponent is

    B - min(3,t+1).

Proof. The exact denominator contribution of a shore and jet U from Heraclitus's inverse formula is [(R-1)m+U]t+v_3((m-1-U)!)-v_3(c_i(U)). The general upper bounds proved in the [untwisted all-depth theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c87d20f04c75a91328038bdfc98a88d8192f6778/research/project03-equidistant-multiroot-top-jet-cancellation-all-depths.md) do not require f|r until their lower-jet attainment argument. In particular with j=m-1-U>0 and U>0 the bound is B-jt+v_3((j+1)!). For j≥3 one has v_3((j+1)!)≤j-2; hence such scores are ≤B-2t (and U=0 is much cheaper). Now explicitly compute c_1(242),c_1(241),c_1(240) for the root 1: their valuations are 8,6,5. Every nonzero root has the same valuations by exact cyclotomic scaling; the zero root has these coefficients identically zero because none of 240,241,242 is divisible by 56. Therefore the three top scores are B-3, B-t-1, B-2t. Since 2t≥t+1 for t≥1, the asserted maximum is exact. At t=1 the exponent is 13843, not 13844 from the untwisted formula; at t=2 it is 27692, not 27693.

The literal modular coefficient calculation is:
```js
let R=57,m=243,M=3n**10n,N=56n;function inv(a,M){let b=M,x=1n,y=0n;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}return(x%M+M)%M}
let Q=[1n],ch=BigInt(R),bi=inv(N,M);for(let j=1;j<R;j++){ch=ch*BigInt(R-j)/BigInt(j+1);Q.push(ch*bi%M)}
let U=Array(m).fill(0n);U[0]=1n;for(let i=1;i<m;i++){let x=0n;for(let j=1;j<=Math.min(i,R-1);j++)x+=Q[j]*U[i-j];U[i]=(M-x%M)%M}
let C=Array(m).fill(0n);C[0]=1n;function mul(a,b){let c=Array(m).fill(0n);for(let i=0;i<m;i++)if(a[i])for(let j=0;j<m-i;j++)if(b[j])c[i+j]+=a[i]*b[j];return c.map(x=>x%M)}
let e=m;while(e){if(e&1)C=mul(C,U);e>>=1;if(e)U=mul(U,U)}
function v(x){let a=0;while(x&&x%3n===0n){x/=3n;a++}return x?a:10}
if(C.slice(-3).map(v).join()!=="5,6,8")throw Error("valuation")
```

The 19-adic top credit of the same carrier remains exact; its full last Smith exponent is not claimed here. The global affine polynomial with small height realizes the two top credits simultaneously, not an unverified full denominator formula. This is a separate twisted lower-jet phenomenon, not a source-selected global height theorem.