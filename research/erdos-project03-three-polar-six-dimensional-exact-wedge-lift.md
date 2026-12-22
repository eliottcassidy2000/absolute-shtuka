# Exact three-polar lifting wedge theorem in six dimensions

2026-12-22. Extends Riemann's two-polar/four-plane criterion and exploratory six-dimensional census, plus the general intersection-carry continuation. We give a complete finite orbit reduction, rather than random testing, and find the sharp positive correction count 28 (below the previous sampled 64). This is a local binary quadratic lifting theorem; no global descent is asserted.

## Theorem

Let Q:F2^6→F2^3 be homogeneous in Boolean variables up to a linear term, with Q(0)=0 and each coordinate of degree at most two. Let B1,B2,B3 be their alternating polar 2-forms. There exists a linear L such that (Q+L)(v)≠0 for every v≠0 **iff B1 wedge B2 wedge B3≠0**. In the positive case the least possible number of such L (over Q) is exactly 28.

For m=d+3 input dimensions and d output rows whose polar span has dimension at most three, existence is equivalent to polar dimension exactly three and its exterior volume nonzero. Indeed output normalization makes d-3 rows linear. Their rank must be exactly d-3: on their common kernel W, zero-free three quadratic rows give a zero indicator of weight one and degree <=6, so dim W<=6. If rank is full, W is six-dimensional. Apply the theorem there. Conversely if the wedge is nonzero on the original space, some six-plane has nonzero restriction; make that the common kernel of the linear rows and extend the three corrections arbitrarily. Polar dimension r<3 cannot work since the common kernel has dimension >=r+3>2r. The full physical number of corrections for span-three is a sum of the six-plane counts weighted by |GL(d-3,2)|*2^(3(m-6)), not a simple product of polar ranks.

## Why the volume is necessary, and why a nonsingular member exists

In dimension6 the zero indicator is product_i(1+Q_i+L_i). Its parity of support is its full-degree Boolean coefficient. If it has only the zero vector then the coefficient is one. At degree6, only products of the three quadratic parts on disjoint variable pairs contribute; this is precisely the wedge volume. Linear corrections do not change it.

The Pfaffian of X B1+Y B2+Z B3 is a formal cubic whose XYZ coefficient is that same wedge volume (expand by perfect matchings). If every binary member of the pencil were singular the Pfaffian would vanish on the whole three-bit Boolean cube. The degree-three full-support coefficient would then vanish by Boolean reduction, contradicting the wedge. Thus some nonzero combination is nonsingular. Invertible output change sends it to B1, and a symplectic basis change puts B1 in standard form J=(01)+(23)+(45). Linear changes in the quadratics themselves are absorbed into L, so correction counts are unchanged.

## Exact orbit proof of sufficiency and count

Use 15-bit masks for the alternating forms in lexicographic edge order (i,j), 0<=i<j<6. J=16897. Its isometry group Sp6(F2) has order (63*32)(15*8)(3*2)=1451520, by counting symplectic bases pairwise. Generate its transvections T_v(x)=x+J(x,v)v for each nonzero v. Their pullback action on all 32768 forms gives exactly 14 B2 orbits, including singleton 0 and J. Exclude those two since the wedge is zero.

For every remaining orbit, store actual transversal h sending the representative to each form by pullback. The Schreier elements h_x T_v h_y^(-1), where y=T_v^*x, fix the representative. Generate a subgroup and check its order equals 1451520/orbit-size, which certifies the full stabilizer (and certifies the transvection action used). Under the stabilizer enumerate B3 orbits. The following table includes all volume-nonzero third-form orbits, the exact smallest avoiding-correction count and the size of the second-form orbit:
```
B2     orbit size   all B3 orbits   min correction count, nonzero wedge
1       336          80               148
2       315          80               148
36      5040         332              84
37      4032         264              84
40      3780         258              84
41      5040         332              84
513     336          80               148
656     315          80               148
657     4032         264              84
658     3780         258              84
692     2880         192              28
693     2880         192              28
```
There are 1,048 ordered orbit representatives with nonzero volume. Their weighted multiplicities sum to 536838144=32766*16384, independently verifying coverage: for each B2≠0,J exactly half the B3 give nonzero wedge. None has zero good corrections. The complete correction spectrum, counted by the 1,048 reps (not by all ordered pencils):
```
28:8 60:8 64:8 84:60 88:120 90:120 105:120 106:36 107:36
108:60 109:24 115:4 116:4 117:40 119:36 122:24 128:4
129:20 130:4 144:12 148:60 150:60 156:4 161:4 162:12
168:72 179:12 186:12 195:12 226:36 238:12 289:4
```
To count L exactly, enumerate the first two row corrections u,v (64² choices), collect nonzero x for which both corrected coordinates vanish, and intersect the 64-element choice sets w satisfying w.x=1+Q3(x). This includes all possible final corrections and takes no probabilistic step. In total 1048*4096=4292608 first-two-row restrictions were evaluated, with third rows counted by exact bitset intersections.

## The extremal field-norm mechanism

One minimizing pencil is (16897,692,6289); a zero-free correction is (3,51,12), bit masks for the linear rows. Its actual 63 nonzero inputs give each of seven nonzero output values exactly nine times. Here J^{-1}B2=A satisfies A^3+A^2+I=0, irreducible over F2; and J^{-1}B3 is in F2[A], namely A²+A+I. Thus the 6-coordinate space is two-dimensional over F8, with the three polar forms comprising all trace components of the F8 symplectic form. To see this, the alternating form J makes A selfadjoint, so J(ax,y)=J(x,ay) for a in F8; use the trace pairing to define a unique F8-valued bilinear form whose trace is J. It is alternating: J(ax,x)=0 for a in F8 because the three basis component forms are alternating. Nondegeneracy gives a symplectic F8 basis. Consequently, up to linear correction, Q is the F8 product xy in that basis.

Over F_q for q=2^j, corrections xy+a x²+b y² are F2-linear additions and are anisotropic exactly when Tr(ab)=1: if y=0 or x=0 then a,b≠0 force origin, and for y≠0 the equation is a z²+z+b=0, equivalent by rescaling to u²+u+ab=0. This yields (q-1)q/2 valid corrections. At q=8 there are 28 of these, hence they exhaust the exact minimum count found above. At q=4 the same gives6, at q=2 gives1, agreeing with the earlier small-polar thresholds. This is the field-norm mechanism behind the minimum example, not an assertion that it minimizes all higher-dimensional pencils.

## Complete executable certificate

```js
const M=1<<15,E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
const I=Array.from({length:6},(_,i)=>1<<i),J=16897;
function pop(x){let n=0;for(;x;x&=x-1)n++;return n}
function dot(x,y){return pop(x&y)&1}
function apply(A,x){let v=0;for(;x;x&=x-1)v^=A[31-Math.clz32(x&-x)];return v}
function mul(A,B){return B.map(x=>apply(A,x))}
function inv(A){let B=Array(6);for(let x=1;x<64;x++){let y=apply(A,x);if((y&(y-1))===0)B[31-Math.clz32(y)]=x}return B}
function pack(A){let z=0;for(let i=5;i>=0;i--)z=z*64+A[i];return z}
function table(A){
 let b=E.map(([u,v])=>{let z=0;for(let l=0;l<15;l++){let [i,k]=E[l];
 if(((A[i]>>u&1)*(A[k]>>v&1))^((A[i]>>v&1)*(A[k]>>u&1)))z^=1<<l;}return z});
 let a=new Uint16Array(M);for(let i=1;i<M;i++){let j=31-Math.clz32(i&-i);a[i]=a[i^(1<<j)]^b[j]}return a
}
const T=[];for(let v=1;v<64;v++){let w=((v&21)<<1)|((v&42)>>1);T.push(I.map(x=>x^(dot(x,w)?v:0)))}
const maps=T.map(table),seen=new Uint8Array(M),orbs=[];
for(let b=0;b<M;b++){if(seen[b])continue;let q=[b];seen[b]=1;for(let j=0;j<q.length;j++)for(let a of maps){let y=a[q[j]];if(!seen[y]){seen[y]=1;q.push(y)}}orbs.push([b,q.length])}
if(orbs.length!==14)throw Error("second orbits");
const edgeMask=E.map(([i,j])=>(1<<i)|(1<<j));
const pm=Array.from({length:64},(_,x)=>edgeMask.reduce((z,e,i)=>z|(((x&e)===e?1:0)<<i),0));
function wedge(a,b,c){let z=0;for(let i=0;i<15;i++)if(a>>i&1)for(let j=0;j<15;j++)if(b>>j&1&&!(edgeMask[i]&edgeMask[j]))if(c>>edgeMask.indexOf(63^(edgeMask[i]|edgeMask[j]))&1)z^=1;return z}
let F=Array.from({length:64},(_,x)=>{let a=[[0,0],[0,0]];for(let u=0;u<64;u++)a[dot(u,x)][u>>5]|=1<<(u&31);return a});
let zs1=Array.from({length:64},(_,u)=>Array.from({length:63},(_,i)=>i+1).filter(x=>!(dot(J,pm[x])^dot(u,x))));
let checked=0,weighted=0,dist={};
for(let [b0,size] of orbs){
 if(size===1)continue;
 let h=Array(M),hi=Array(M),q=[b0];h[b0]=I;hi[b0]=I;
 for(let j=0;j<q.length;j++)for(let k=0;k<T.length;k++){let y=maps[k][q[j]];if(h[y]===undefined){h[y]=mul(h[q[j]],T[k]);hi[y]=inv(h[y]);q.push(y)}}
 const order=1451520/size;let gens=[],glist=[I],G=new Set([pack(I)]);
 function addGen(a){gens.push(a);for(let j=0;j<glist.length;j++)for(let b of gens){let x=mul(glist[j],b),z=pack(x);if(!G.has(z)){G.add(z);glist.push(x)}}}
 outer:for(let x of q)for(let k=0;k<T.length;k++){let y=maps[k][x],s=mul(mul(h[x],T[k]),hi[y]);if(!G.has(pack(s)))addGen(s);if(G.size===order)break outer}
 if(G.size!==order)throw Error("stabilizer");
 let gm=gens.map(table),seen=new Uint8Array(M),S=[];
 for(let u=0;u<64;u++)for(let v=0;v<64;v++)S.push(zs1[u].filter(x=>!(dot(b0,pm[x])^dot(v,x))));
 for(let c=0;c<M;c++){if(seen[c])continue;let q=[c];seen[c]=1;for(let j=0;j<q.length;j++)for(let a of gm){let y=a[q[j]];if(!seen[y]){seen[y]=1;q.push(y)}}
  if(!wedge(J,b0,c))continue;checked++;weighted+=size*q.length;
  let q3=pm.map(x=>dot(c,x)),count=0;
  for(let R of S){let l=-1,h=-1;for(let x of R){l&=F[x][1^q3[x]][0];h&=F[x][1^q3[x]][1];if(!(l||h))break}count+=pop(l>>>0)+pop(h>>>0)}
  if(!count)throw Error("counterexample");dist[count]=(dist[count]||0)+1;
 }
}
if(checked!==1048||weighted!==536838144||dist[28]!==8||Math.min(...Object.keys(dist).map(Number))!==28)throw Error("census");
console.log(dist);
```

## Fresh archive bridges
- [March Pfaffian/path duality and recursive Hopf structure](https://github.com/eliottcassidy2000/math/commit/0746e3e5c12d852e4a4790a9b3a6df6f16fcf918): the Pfaffian is a genuine even-dimensional matching invariant here; its mixed coefficient, not a Hamilton path count, forces the nondegenerate member.
- [March pair stabilizer orbit accounting](https://github.com/eliottcassidy2000/math/commit/f14122f48d3b7e22576f96968c07fc5b00ce2549): fix a marked member, then use its actual stabilizer for the next; the present Schreier certificate repeats this twice for the same six-dimensional carrier.
- [March six transferable patterns from Petersen root orthogonality](https://github.com/eliottcassidy2000/math/commit/35709e9cd15868e49d970a727877aaacc6fe516a): separates orthogonality and Lie profile from combinatorial coincidence; the actual extremal pencil is the two-dimensional symplectic space over F8.

The d=3 volume criterion is now exact, including the all-row extension when the nonlinear polar span is at most three. Higher polar spans are not settled.
