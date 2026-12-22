# A compressed three-clock addition circuit at p=8737

This strengthens [Neményi's independent residue-prime torsion construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cd81f0914183219b31cc1a5bc9c720a072da8549/research/nemenyi-project03-three-skipped-clocks-residue-prime-torsion.md) in size, using a nonbinary addition chain with lazy copies of only the actually used operands. It is complementary to [Weil's infinitely many tame primes compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c5d760bcd3c61b8a8d5765c0672dadfc5c5bd634/research/weil-project03-three-saturated-clocks-tame-torsion-compiler.md) and [Parmenides's consecutive-depth Fourier sector](https://github.com/eliottcassidy2000/abstract-structures/blob/1680819eebfe1afe763d3f3ca8f04360d5a7bf29/abstract-concepts/project03-many-saturated-clocks-cyclic-depth-fourier-smith.md).

**Result.** At the actual residue prime 8737, a regular two-gon with 45 further scattered physical roots and three saturated clocks has one residual cyclic factor Z/p, even at any common positive residual cap A. The entire 47×47 original Teichmüller evaluation matrix has 46 unit Smith factors and one factor p (up to a unit). This gives a smaller concrete witness than the previous p=24841 example; no global minimality claim.

## Construction
Let p=8737, p−1=8736=2·16·13·21 and q=2. The three pairwise coprime coset counts are (16,13,21); the respective subgroup sizes are (546,672,416). Their common gcd is 2. Take an actual primitive Teichmüller generator ζ, and both regular pivot roots ±1. A residual row with cyclic address u∈Z/4368 has labels (u mod16,u mod13,u mod21). CRT realizes all triples with nonblind common address. The first 15,12,18 nonzero multiples of each respective subgroup size are the three skipped packets (r=0). Each clock interpolates the indicator columns of its occupied nonblind labels, because the blind address is zero and the difference matrix is a unit Vandermonde.

The arithmetic circuit starts from a free formal variable t. Keep one Z variable of value −v t for every generated integer v, and copy X and Y variables of value +v t only when the operand v is actually used on that shore. Each copy is forced by an incidence relation X+Z=0 or Y+Z=0. For each addition a+b=c use X(a)+Y(b)+Z(c)=0, which introduces one new Z variable. Close with Z(p)=0. The chosen ordered addition pairs are
`[[1,1],[1,2],[3,2],[3,5],[8,5],[13,13],[26,26],[52,13],[65,65],[130,130],[260,13],[273,273],[546,546],[1092,1092],[2184,2184],[4368,4368],[8736,1]]`.
The intermediate values include 8,13,65,273 and 8736; this avoids the extra binary copies. There are 15 X,12 Y and 18 Z variables, 45 in total. Each relation is a distinct triple as listed below. All except the closing relation introduce one new variable with coefficient 1 in terms of previously introduced ones. Thus integral unit elimination reduces the presentation to the single relation p t=0. Consequently the 45×45 indicator determinant is ±p, and 44 Smith factors are units. CRT produces the physical rows, without needing any repeated root. The transpose presents the same Smith list. At cap A≥1 the lone factor has depth min(A,1)=1.

## Independent original evaluation replay
This code uses literal distinct Teichmüller roots modulo p² (not just an abstract incidence matrix), exact modular powers and unit-pivot elimination. The last scalar is 15,805,233 = 8737·1809, a genuine valuation-one nonunit.

```js
const p=8737, mods=[16,13,21], sizes=[15,12,18], M=4368;
const R=[[1,0,1],[0,1,1],[1,1,2],[0,2,2],[1,2,3],[2,0,3],[2,2,4],[0,3,4],[2,3,5],[3,0,5],[3,3,6],[4,0,6],[0,4,6],[4,4,7],[5,0,7],[0,5,7],[5,5,8],[6,0,8],[6,4,9],[7,0,9],[0,6,9],[7,6,10],[8,0,10],[0,7,10],[8,7,11],[9,0,11],[9,4,12],[10,0,12],[0,8,12],[10,8,13],[11,0,13],[0,9,13],[11,9,14],[12,0,14],[0,10,14],[12,10,15],[13,0,15],[0,11,15],[13,11,16],[14,0,16],[0,12,16],[14,12,17],[15,0,17],[15,1,18],[0,0,18]];
const U=[2353,4096,2081,3824,1809,2418,4162,1264,3890,2483,1875,468,3072,1876,2821,2800,1877,806,2214,3159,240,4231,1144,4336,4232,3497,537,1482,1776,2218,3835,1504,2219,1820,1232,2220,4173,960,2221,2158,688,2222,143,4239,2496];
const shifts=[0,1,546,1092,1638,2184,2730,3276,3822,4368,4914,5460,6006,6552,7098,7644,8190,672,1344,2016,2688,3360,4032,4704,5376,6048,6720,7392,8064,416,832,1248,1664,2080,2496,2912,3328,3744,4160,4576,4992,5408,5824,6240,6656,7072,7488];
const P=BigInt(p), m=P*P;
for(let d=2;d*d<=p;d++)if(p%d===0)throw Error("prime");
if(U.length!==45||new Set(U).size!==45||R.some((r,i)=>U[i]<=0||U[i]>=M||r.some((v,k)=>U[i]%mods[k]!==v)))throw Error("CRT");
function pow(a,b,mod){let z=1n;while(b){if(b&1n)z=z*a%mod;a=a*a%mod;b>>=1n;}return z}
const g=5n;
if(pow(g,P-1n,P)!==1n||[2,3,7,13].some(q=>pow(g,(P-1n)/BigInt(q),P)===1n))throw Error("generator");
const z=pow(g,P,m);
if(pow(z,P-1n,m)!==1n)throw Error("Teich");
const roots=[1n,m-1n,...U.map(u=>pow(z,BigInt(u),m))];
if(new Set(roots.map(x=>String(x%P))).size!==47||new Set(shifts).size!==47)throw Error("named rows/columns");
let B=roots.map(x=>shifts.map(k=>pow(x,BigInt(k),m)));
let d=0;
for(let k=0;k<B.length;k++){
 let i=k,j=k,flag=false;
 for(i=k;i<B.length&&!flag;i++)for(j=k;j<B.length;j++)if(B[i][j]%P!==0n){flag=true;break;}
 if(!flag)break;
 i--;[B[k],B[i]]=[B[i],B[k]];
 for(let r of B)[r[k],r[j]]=[r[j],r[k]];
 let inv=pow(B[k][k],P*(P-1n)-1n,m);
 for(let i=k+1;i<B.length;i++){let q=B[i][k]*inv%m;for(let j=k;j<B.length;j++)B[i][j]=(B[i][j]-q*B[k][j]%m+m)%m;}
 d++;
}
if(d!==46||B[46][46]!==15805233n||B[46][46]%P!==0n)throw Error("Smith");
```

The p-divisible determinant rules out a pure-weight deletion law on arbitrary scattered roots for three clocks. The rational rank is full on the occupied indicators, yet the valuation-one defect survives. Regular polygons and CRT are literal here, not merely diagrammatic analogies.

## Three fresh archive mechanisms
- [July three-sorted merged metagraph](https://github.com/eliottcassidy2000/math/blob/bcaa26a7bd5c8149b540f9ca824905b44741000b/07-reflections/the-merged-metagraph-is-a-three-sorted-recursive-incidence-object-codex-S2.md) distinguishes tilings, line orbits and node classes; this motivates retaining three named types and their incidence rather than reducing to pairwise support.
- [Metric slack, holotopy and Smith barcode](https://github.com/eliottcassidy2000/math/blob/bcaa26a7bd5c8149b540f9ca824905b44741000b/07-reflections/metric-slack-circuit-holotopy-and-smith-barcode-boundary-codex-20260730.md) separates rational normalized structure from integral graph order and physical incidence. The p-index is the surviving integral distinction after exact unit elimination.
- [August binary–ternary CRT fibre product](https://github.com/eliottcassidy2000/math/blob/bcaa26a7bd5c8149b540f9ca824905b44741000b/07-reflections/lrc14-q6-is-the-binary-ternary-crt-fibre-product-codex-20260814.md) retains coordinate-specific blocked sheets. The three independent cyclic CRT coordinates here lift the addition circuit into actual scattered roots.

This is a local algebraic counterexample to a proposed general decoder, not a reconstruction of global absolute shtukas.
