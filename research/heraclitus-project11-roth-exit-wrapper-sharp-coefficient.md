# The exact Roth exit wrapper on the released grid

Continue the [joint witness-input calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ec103d054c19798992888dcd436499babf0c6699/research/heraclitus-project11-roth-prime-input-and-wrapper-sharp-grid-bounds.md). Following the entire wrapper to the left side of [M00090, w641949](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L28-L75) gives the least uniform integer C such that
`w761092 w257939 3 2 n k ≤ 2^(C P² n³)`
on the *actual* w978737 grid:
`
C = 232457171080437.
`
The source gives 2^51 on a broader input box. The grid maximum is at degree three and accuracy index zero. This is arithmetic on the original definitions, not a new Lean build, final effective Roth exponent, or recovery of the unpublished absolute-shtuka definition. The [external reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) remains unchanged. The [MIT verification](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) concerns its proof targets, not this arithmetic sharpening.

## Source call ledger

Write N=2000k^8+2, R=N^(4620n+40), D=w885786(210,n,N^20), M=(R+1)D² and Q=(100M³)^200·3^(100n²).
- [M12451, w257939](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M12451.lean#L5-L7) returns L=Q^u(n). The exponent is u(n)=530(84n+94+max(n,2000)): [M54950, v533259](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M54950.lean#L15-L18) uses [M69332, w847092](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M69332.lean#L5-L7). The same u appears as the exponent of the auxiliary t in the distinct typed w734085 witness contract. It is not the dyadic accuracy index.
- [M67108, w693083/w262951/w761092](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M67108.lean#L6-L14) puts (L+1)R into [M09223, w935577](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M09223.lean#L18-L23). Thus the actual exit B is [10000k^8((L+1)R+1)]². M12451 also feeds the same w761092/w257939 pair to its w980052 tower comparison; the inequality here is not a replacement of that argument.

## Why the maximum is attained at the same grid point

For n≥26, u(n)/n<87206: below 2000 this is decreasing, and at and above 2000 it is 530(85+94/n). From the preceding bounds, P≥4 implies log₂Q<936000000 P²n², log₂R<185000 P²n² and log₂k<20Pn. Using one bit for each outer +1 gives
`log₂ B/(P²n³) < 164000000000000`
there. For P=3 the only degrees are two and three and t=0, with n=26 in both cases. All factors are increasing in k, and the exact source polynomial is largest at degree three. That establishes the maximizing corner. At that corner R,L,(L+1)R all exceed 2^100, so each of the three +1 costs is below 10^-14 bits; for example log₂(1+1/A)<2/A. The integer replay below encloses the maximum of log₂ B/(P²n³) strictly between C−1 and C. It never materializes R,D,Q,L or B.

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


const re=4620n*n+40n;
const u=530n*(84n*n+94n+2000n);
const L=[0,1].map(i=>re*lg(N)[i]);
const Q=[0,1].map(i=>600n*(2n*V[i]+L[i]+BigInt(i))+200n*lg(100n)[i]+100n*n*n*lg(3n)[i]);
const BLog=[0,1].map(i=>2n*(lg(10000n)[i]+8n*lg(k)[i]+L[i]+u*Q[i]+2n*BigInt(i)));
const div=D*n;

const answer=232457171080437n;
if(!((answer-1n)*div<BLog[0] && BLog[1]<answer*div))throw Error("exit cutoff");

```
