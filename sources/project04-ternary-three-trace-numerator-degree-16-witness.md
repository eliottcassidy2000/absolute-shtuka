# A degree-16 ternary numerator forces three traces

The [ternary incidence lower bound and degree-17 witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/108638a96e7e39a18f2d14331ac6f9ede76d4fff/sources/project04-ternary-three-trace-numerator-degree-11-to-17.md) now give **11≤D≤16** in coefficient dimension three over F₃. There is no denominator. Here is a smaller constructive upper bound, not an exclusion of degrees 11–15.

With base-three coefficient encodings (the constant term is the least-significant trit), use coordinates (107817861, 101796779, 85706144). The irreducibles in order of projective directions 100, 010, 110, 120, 001, 101, 011, 111, 121, 102, 012, 112, 122 have encodings (4, 14, 5, 35, 41, 10, 3, 17, 46, 38, 49, 43, 34). At its named irreducible each vector residue is nonzero and lies precisely on the corresponding direction. The coordinate gcd is 1. Any two trace rows have a nonzero common kernel line, so the corresponding named irreducible divides both outputs. The coordinate rows themselves recover the true gcd.

The construction uses the same product-over-one-factor chart as the [binary degree-39 witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/782b29cd07c3bd2468dabf7343ec58954a892edb/sources/project04-binary-four-trace-numerator-degree-39-witness.md), but eliminates high coefficients over F₃. Select all monic linear and quadratic factors and seven of the eight cubics. Vary their assignment to the thirteen directions, and solve the homogeneous linear system on the coefficients of the scalar residues. Verify every direction and the coordinate gcd separately; the replay below is independent of the randomized search.

```js
const q=3, mod=x=>(x%q+q)%q;
function trim(p){while(p.length&&!p.at(-1))p.pop();return p;}
function code(n){let v=[];for(;n;n=Math.floor(n/3))v.push(n%3);return v;}
function enc(v){return v.reduceRight((s,x)=>3*s+x,0);}
function rem(a,b, want=false){a=a.slice();let u=new Uint8Array(Math.max(0,a.length-b.length+1));while(a.length>=b.length){let k=a.length-b.length, c=mod(a.at(-1)*b.at(-1));u[k]=c;for(let j=0;j<b.length;j++)a[j+k]=mod(a[j+k]-c*b[j]);trim(a);}return want?[...u]:a;}
function gcd(a,b){while(b.length)[a,b]=[b,rem(a,b)];return a.length===1?[1]:a;}
function mul(a,b){let z=new Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]=mod(z[i+j]+a[i]*b[j]);return trim(z);}
const ir=[];for(let n=3;n<81;n++){let f=code(n);if(f.at(-1)===1&&ir.every(g=>(g.length-1)*2>f.length-1||rem(f,g).length))ir.push(f);}
const dirs=[];for(let n=1;n<27;n++){let a=code(n);while(a.length<3)a.push(0);if(a.find(Boolean)===1)dirs.push(a);}

const C=[107817861,101796779,85706144].map(code), F=[4,14,5,35,41,10,3,17,46,38,49,43,34].map(code);
if(Math.max(...C.map(a=>a.length))-1!==16||C.reduce(gcd).length!==1||new Set(F.map(String)).size!==13)throw Error('degree, gcd, or distinctness');
for(let i=0;i<13;i++){
 const f=F[i],v=dirs[i];
 if(f.at(-1)!==1||!ir.some(g=>String(g)===String(f)))throw Error('nonirreducible');
 const r=C.map(a=>rem(a,f)), b=r[v.indexOf(1)];
 if(!b.length||r.some((a,j)=>String(a)!==String(trim(b.map(x=>mod(x*v[j]))))))throw Error('wrong residue '+i);
}
```
