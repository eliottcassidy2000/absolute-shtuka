# The original three-sector order-75 intersection first survives at 114

At p=5, e=2 and source depth three, take raw cutoff 75 in all three original w530030 sectors, with nonbinding separate slot caps. The first nonzero weighted component is **114**, and its dimension is **two**. This closes [Ramanujan's analytic exclusion through degree 112](https://github.com/eliottcassidy2000/math/blob/d92c7fdca0b507387fe80b687bc43790664983a5/research/ramanujan-witt-order-75-no-three-sector-through-112.md); it is not a full Lean certificate dimension.

The two opposed sectors have a common tensor normal form built from [Heraclitus's cancellation coordinate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md). A slot monomial is X0^a X1^b X2^d R^f, b<10, with weights (1,5,25,50) and raw valuations (2,5,0,75). Retain precisely tensor monomials whose two slot orders are at least 75.

For the shear re-express original X as U minus Y by the length-three Witt ghost formulas, keeping exact coefficients modulo 125 before dividing by 5 and 25. Then normalize U1^10 to 4 U0^25 U2+R_U. Keep the coefficients of precisely those shear normal monomials whose U-slot value is less than 75; together these give the rank of the failing projection. Ramanujan's opposite sign convention corresponds to Witt negation of Y and gives the same ranks. The exact matrices have:

| Degree | Opposed normal basis | Low-order shear rows | Rank | Joint dimension |
|--:|--:|--:|--:|--:|
|113|2590|6174|2590|0|
|114|2806|6437|2804|2|

One surviving direction is the head form (xy(x+y))^38; hence the two-dimensional result also detects a second independent direction. Caps 76 in each original slot are nonbinding in degree 114, because both slot degrees must be at least 38.

## Exact JavaScript replay

```js
const P=Array.from({length:7},(_,i)=>128**i),dg=(a,i)=>Math.floor(a/P[i])%128, ky=(...x)=>x.reduce((z,a,i)=>z+a*P[i],0),m=(x,p=5)=>((x%p)+p)%p;
const one=new Map([[0,1]]),t=i=>new Map([[P[i],1]]);
function ad(a,b,s=1,p=5){const z=new Map(a);for(const [i,c] of b){let v=m((z.get(i)||0)+s*c,p);if(v)z.set(i,v);else z.delete(i);}return z;}
function mu(a,b,p=5){const z=new Map();for(const [i,c] of a)for(const [j,d] of b){let v=m((z.get(i+j)||0)+c*d,p);if(v)z.set(i+j,v);else z.delete(i+j);}return z;}
function po(a,n,p=5){let x=one;while(n){if(n&1)x=mu(x,a,p);n>>=1;if(n)a=mu(a,a,p);}return x;}
function ps(x,n){const a=[one];for(let i=1;i<=n;i++)a.push(mu(a[i-1],x));return a;}
const [u,v,a,b,c,d]=P.slice(0,6).map((_,i)=>t(i));
const x=ad(u,v,-1,125);
let L=ad(ad(po(u,5,125),po(v,5,125),-1,125),po(x,5,125),-1,125);
for(const [i,s] of L){if(s%5)throw Error('div5');L.set(i,s/5);}
const X=ad(ad(a,b,-1,125),L,1,125);
L=ad(ad(po(u,25,125),po(v,25,125),-1,125),po(x,25,125),-1,125);
L=ad(ad(ad(L,po(a,5,125),5,125),po(b,5,125),-5,125),po(X,5,125),-5,125);
for(const [i,s] of L){if(s%25)throw Error('div25');L.set(i,s/25);}
const Z=ad(ad(c,d,-1),L),R=ad(mu(po(x,25),Z),po(X,10),-4),S=ad(mu(po(v,25),d),po(b,10),-4);
const xx=ps(x,120),yy=ps(X,9),zz=ps(Z,4),rr=ps(R,2),ss=ps(S,2),oo=ps(new Map([[ky(25,0,0,0,1),4],[P[6],1]]),12);
const slots=Array.from({length:121},()=>[]);
for(let f=0;f<=2;f++)for(let d=0;d<=4;d++)for(let b=0;b<10;b++)for(let a=0;a+5*b+25*d+50*f<=120;a++)if(2*a+5*b+75*f>=75)slots[a+5*b+25*d+50*f].push([a,b,d,f]);
function get(N,cap=N){let D=0, bad=new Map();
for(let L=38;L+38<=N;L++){const H=N-L;if(L>cap||H>cap)continue;
for(const l of slots[L])for(const r of slots[H]){
 const idx=D++,[a,b,d,f]=l,[i,j,k,h]=r;
 const v=mu(mu(mu(xx[a],yy[b]),mu(zz[d],rr[f])),ss[h]), z=new Map(), shift=ky(0,i,0,j,0,k);
 for(const [s,c0] of v){const I=s+shift,e=dg(I,2),q=Math.floor(e/10),start=I-q*10*P[2];
 for(const [qk,coef] of oo[q]){const dest=start+qk;if(2*dg(dest,0)+5*dg(dest,2)+75*dg(dest,6)>=75)continue;const v0=m((z.get(dest)||0)+c0*coef);if(v0)z.set(dest,v0);else z.delete(dest);}}
 for(const [i,r] of z){if(!bad.has(i))bad.set(i,[]);bad.get(i).push([idx,r]);}
}}
const rows=[...bad.values()].sort((x,y)=>x.length-y.length), basis=Array(D).fill(null), inv=[0,1,3,2,4];let rank=0;
for(const list of rows){const row=new Map(list);while(row.size){
 let j=D;for(const k of row.keys())if(k<j)j=k;
 const coef=row.get(j), b=basis[j];
 if(!b){const s=inv[coef], y=new Map();for(const [i,v] of row)y.set(i,m(v*s));basis[j]=y;rank++;break;}
 for(const [i,v] of b){const c=m((row.get(i)||0)-v*coef);if(c)row.set(i,c);else row.delete(i);}
}if(rank===D)break;}
return [D,rank,bad.size];
}
const expected=[[2590,2590,6174],[2806,2804,6437]];
for(const n of [113,114]){
 const r=get(n);
 if(String(r)!==String(expected[n-113]))throw Error('rank mismatch '+n+': '+r);
 console.log(n,r);
}
```

The exponent encoding uses base 128 with all individual exponents below 128. Additions, reductions and rank calculations use integers exactly representable in JavaScript. This is a replay of the pinned valuation model, not a Lean build.

## Factored second survivor and sharp first-weight cap

Back substitution and factoring give a simple basis. With U=x+y and F=(xyU)^35 it is

    F*(xyU)^3,
    F*[ y^3(x+3y) X1 + x^3(y+3x) Y1 + 2x^4 y^4 U ].

The second expression has no second-tail variables. It can be checked without a large matrix. The common factor F contributes raw order 70 in each sector. For the bracket the identity and swap tests at residual order 5 hold termwise. In the shear chart y=1,x=U−1, the spectator-tail coefficient x^3(1+3x)−(x+3) vanishes mod U³. The head coefficient modulo U³ is
`(4U+2U²)(U+2)+2(U−1)^4 U`, which vanishes. The collapsing first tail has value 5 itself. Homogeneity reinstates y, so all three tests pass. The head and tail expressions are independent, and the matrix rank proves they span.

The least equal original slot cap **at this first degree** is 76. The head direction contains terms of one-slot weight 76. In the second direction the monomial x^38 y^71 Y1 has nonzero coefficient and right-slot weight 76; the head direction cannot cancel it. Thus every nonzero combination has at least one term of slot weight 76, whereas no term of any survivor exceeds that by the opposed-sector floor of 38 in the other slot. This does not assert the least cap across *all higher degrees*.

## Global equal-cap bracket

The same exact replay excludes *every* total degree at equal original cap 64, not just the first weight. Degrees up to 113 are excluded above without any caps, and degrees above 128 cannot meet the two caps. From 114 through 128, the failing-shear ranks equal the full opposed basis sizes, in order:

    1530,1508,1489,1470,1431,1392,1301,1212,1123,1010,897,728,560,392,196.

Replay by replacing 128 by 256 in the definitions of the exponent powers P and digit decoder dg (the larger base accommodates all degrees in this scan), and passing get(n,64). The global minimum equal cap is therefore in [65,76], whereas the first-weight optimum is exactly 76. In fact the displayed basis at degree 114 requires cap 76 in *each* slot, since its two tail extrema force opposite slots and cannot cancel against the head form.

## The other end of the cap-75 box

[Hardy's full cap-70 result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f5b404f496286496cc8da66cc86e3b0245b654af/sources/hardy-witt-order75-entire-cap70-exclusion.md) strengthens the global equal-cap bracket to [71,76]. At cap 75, an independent scan from the upper end shows that **every degree 140 through 150 is empty**. In descending order the full opposed dimensions (also the failing-shear ranks) are

    529,920,1320,1674,2034,2394,2663,2944,3179,3424,3669.

Run the same exact calculation with exponent base 256 and get(n,75), or cache each left-slot expansion and the right cancellation-power factor before shifting by the remaining right spectator monomial. This caching does not affect the cut because that monomial has zero U-valuation. Together with the separate checked lower band through 120 this leaves the middle degrees 121–139, not a global cap-75 exclusion.
