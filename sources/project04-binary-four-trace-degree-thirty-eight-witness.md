# A degree-38 primitive binary numerator forces four traces

The minimum degree to force all four traces in coefficient dimension four over \(\mathbf F_2\) is now bracketed by **30–38**, improving the [explicit degree-40 witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/05820b1fc90d9cfe8f05b7b4d872c7ce3938f52f/sources/project04-binary-four-trace-degree-forty-witness.md). The [degree-30 lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/499b7387acfc4191d0c0b06b4811928f1126282d/sources/project04-binary-four-trace-numerator-degree-30-42.md) is unchanged. There is no denominator in the example.

Write each polynomial as a decimal bit mask, bit \(i\) being the coefficient of \(T^i\). The four masks are

    71218176478, 428104193459, 380950538513, 353660108045.

Their degrees are \(36,38,38,38\), and their gcd is 1. The irreducible masks

    2, 3, 7, 11, 13, 19, 25, 31, 37, 41, 47, 55, 59, 61, 103

carry, respectively, the binary normal masks

    14, 15, 12, 3, 10, 8, 6, 5, 9, 2, 4, 11, 13, 1, 7.

In particular every binary line has its own geometric residue mark. Any three probe rows have a kernel containing a nonzero binary vector, and every probe contraction vanishes at the factor marked by that vector. Thus the probes falsely report this factor in the gcd, although the original coefficient tuple is primitive.

## Close the last mark only after solving the others

Instead of preassigning all fifteen factors, prescribe the fourteen factors through degree five and their distinct directions. For a factor \(f\) assigned \(x\), choose a coordinate where \(x\) is 1. Require the other three coordinates to equal either zero or that chosen coordinate modulo \(f\), according to their corresponding bits of \(x\). These are linear equations in the binary coefficients. Reduce the joint system, enumerate nonzero kernel vectors, and retain only primitive solutions with every imposed residue nonzero.

For the one unassigned binary direction, take the gcd of the three perpendicular projections of a surviving vector. A nonconstant gcd supplies the final factor automatically. It cannot be shared with the first fourteen factors because those have different nonzero directions. Here the rank of the fourteen-mark system at degree bound 38 is 155 out of 156, and the final direction is 7. Its perpendicular gcd is the polynomial mask 103, irreducible of degree six. Thus the final factor was discovered by actual common divisibility, not promised by the linear constraint count.

## Replay of the certificate


```js

const P=[71218176478n,428104193459n,380950538513n,353660108045n];
const F=[2,3,7,11,13,19,25,31,37,41,47,55,59,61,103].map(BigInt);
const I=[14,15,12,3,10,8,6,5,9,2,4,11,13,1,7];
const deg=x=>x===0n?-1:x.toString(2).length-1;
function rem(a,b){for(let u;(u=deg(a)-deg(b))>=0;)a^=b<<BigInt(u);return a;}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a;}
if(P.reduce(gcd)!==1n||Math.max(...P.map(deg))!==38||
 new Set(I).size!==15||new Set(F).size!==15)throw Error("input");
for(let k=0;k<15;k++){
 const f=F[k],x=I[k];
 for(let a=2n;2*deg(a)<=deg(f);a++)if(rem(f,a)===0n)throw Error("irreducibility");
 const z=P.map(p=>rem(p,f)),v=z.find(x=>x!==0n);
 if(!v||z.some((m,j)=>m!==((x>>j&1)?v:0n)))throw Error("direction");
}
if([P[0]^P[1],P[0]^P[2],P[3]].reduce(gcd)!==103n)throw Error("free mark");
console.log(P.map(deg));

```
