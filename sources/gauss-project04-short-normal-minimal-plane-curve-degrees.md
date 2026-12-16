# Exact first plane-curve degrees for short trace normals

In coefficient dimension three over Q, take all pairs of independent integral trace rows of coordinate height at most H, and let S_H be their projective common kernels. This is the finite obstruction configuration underlying [Euler's sharp smooth-curve height bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2cbed7650f4fbaf8888a92a481fe58d2161d8c24/sources/project04-cubic-single-smooth-curve-sharp-height.md) and the [fixed-anchor degree screen](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09182267ac882c33939916017ef2e9a097a9cf37/sources/project04-fixed-cubic-anchor-exact-degree-obstruction.md). The least degree of any nonzero rational plane equation containing S_H is **6 at H=1** and **24 at H=2**. The respective spaces at those degrees have dimensions 4 and 3. At H=3 the least degree is **exactly 78**: evaluation is injective at degree 77, while 820 all-even degree-78 monomials satisfy only 817 unsigned evaluation conditions. This uses both moving rows; it neither proves a minimum for a single rational parametrized curve nor claims that an arbitrary normal curve arises from a one-variable Project 04 input.

## Forced-line peeling

A line containing more than d uncovered points must divide any degree-d equation through those points, by restriction to the line. Divide by that line, remove the points it contains, and lower d by one. This is sound with arbitrary concurrence because every point not removed lies off the divided factor. The exact finite replay repeatedly chooses a richest line from the short-row arrangement.

| H | Distinct row lines | Distinct normals | Excluded degree | Lines forced |
|---:|---:|---:|---:|---:|
| 1 | 13 | 25 | 5 | 6 |
| 2 | 49 | 349 | 23 | 24 |
| 3 | 145 | 3217 | 74 | 75 |

At H=3, the degree-75 coefficient space splits into four sign-character blocks of sizes 741, 741, 741, 703. Evaluation has full rank modulo 65521 in all four. At degree 76 the four full block ranks are 780, 741, 741, 741, and at degree 77 they are 780, 780, 780, 741, exhausting all monomials at each degree. In degree 78 the all-even monomials have count binom(41,2)=820, but the sign quotient of S_3 has only 817 points. The upper bound is therefore over Q by linear algebra, not an inference from a modular nullspace. More strongly, even-and-permutation-invariant forms alone give a three-dimensional rational space: there are 147 symmetric degree-39 monomial sums in the squared coordinates, 144 signed-permutation orbits of normals, and evaluation modulo 65521 has full row rank 144. This extra replay is optional because it is much slower than forcing lines alone.

## The minimum sextic space

Up to signed permutations, the 25 normals are the axes, (1,1,0), (1,1,1) and (2,1,1). A basis of the sextic space consists of the squared-coordinate Vandermonde and the three cyclic rotations of
```
x y (x²−y²)(x²+y²−5z²).
```
These four vanish exactly on the named set in common. Indeed the Vandermonde puts the point on a signed-coordinate equality line, say x=y; on this line with x≠0 another generator restricts, up to a nonzero constant, to the polynomial z(z²−1)(z²−4) after setting x=y=1, and the only remaining point of the line is the coordinate axis at infinity. The nonzero restricted section has six simple projective zeros, including that point at infinity. Thus at each base point some generator has a nonzero tangential derivative. A general rational sextic in this four-dimensional linear system is geometrically smooth: apply the same Bertini principle as in the smooth-curve proof away from the finite base set, then avoid the proper singularity conditions at those points. In fact **every integral sextic through the 25 points is smooth at all of them**, because restriction to a signed-coordinate equality line through a named point has six distinct zeros and the line is not a component. If a minimum sextic ever has a rational parametrization, all 25 of these points therefore have rational preimages in its normalization; they cannot hide in nonrational branches of singularities.

## The minimum degree-24 space

One generator has the shape
```
xy(x²−y²)(x²−4y²)(4x²−y²) · R(x²,y²,z²),
```
where R is homogeneous of degree eight. Solving exactly in the displayed 45 coefficients gives a one-dimensional kernel for R from the 58 orbit representatives at which the visible factors do not already vanish. The replay reconstructs its primitive integer coefficients by fraction-free elimination; then evaluates the result on every actual normal over the integers. The other two generators are its cyclic rotations and are independent by sign parity. To prove completeness at degrees 6 and 24, a rank calculation modulo the prime 65521 gives ranks 24 and 322 in the full spaces (dimensions 28 and 325). The sign characters split the ranks into separate square-coordinate tables. Reduction cannot increase rational nullity restrictions: a minor nonzero modulo the prime is also nonzero over Q. The constructed rational bases attain the resulting upper bounds on dimension. An integral member of this system is smooth at each of the 222 named normals on the twelve 24-point lines: again Bézout forces simple intersections. The remaining 127 normals need not be smooth by this test. No global smoothness, geometric irreducibility, or rational parametrizability is asserted for the degree-24 system.

This is a trace geometry test in a fixed coefficient frame. It does not reconstruct a global signed clearing theory from the [published Lean inputs](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html).

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), norm=v=>{const s=v.find(Boolean);if(!s)return null;const m=(s>0?1:-1)*v.reduce(gcd,0);return v.map(x=>x/m);}, cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d], uniq=L=>[...new Map(L.filter(Boolean).map(v=>[v.join(),v])).values()];
function config(H){const A=[];for(let x=-H;x<=H;x++)for(let y=-H;y<=H;y++)for(let z=-H;z<=H;z++)A.push(norm([x,y,z]));const L=uniq(A),P=uniq(L.flatMap((a,i)=>L.slice(i+1).map(b=>norm(cross(a,b)))));
const dot=(v,w)=>v.reduce((s,x,i)=>s+x*w[i],0),F=L.map(l=>P.flatMap((v,i)=>dot(l,v)?[]:[i]));
const hist={};F.forEach(f=>hist[f.length]=(hist[f.length]??0)+1);return {L,P,F,hist};}
function peel(R,d){const terms=[];let lost=new Set(), used=new Set();for(let j=d;j>=0;j--){
 let b=0,z=-1;for(let i=0;i<R.F.length;i++)if(!used.has(i)){const t=R.F[i].filter(x=>!lost.has(x)).length;if(t>b){b=t;z=i;}}
 if(b<=j)return [false,terms.length,lost.size, b,j];terms.push(z);used.add(z);for(const i of R.F[z])lost.add(i);
}return [true,terms.length,lost.size];}

const abs=n=>n<0n?-n:n, gcdB=(a,b)=>b?gcdB(b,a%b):abs(a),normF=(a,b)=>{if(!a)return [0n,1n];const g=gcdB(a,b)*(b<0n?-1n:1n);return [a/g,b/g];}, addF=([a,b],[c,d])=>normF(a*d+b*c,b*d);
function getExact(){
const {P}=config(2), Q=uniq(P.map(v=>v.map(Math.abs))).filter(([x,y])=>x*y*(x*x-y*y)*(x*x-4*y*y)*(4*x*x-y*y)!==0);
const F=[];for(let i=0;i<=8;i++)for(let j=0;j<=8-i;j++)F.push([i,j,8-i-j]);
const O=Q.map(v=>F.map(m=>m.reduce((s,i,j)=>s*BigInt(v[j])**BigInt(2*i),1n))), A=O.map(a=>a.slice());
let n=0,d=1n,piv=[];for(let j=0;j<F.length;j++){
 let i=n;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[i],A[n]]=[A[n],A[i]];const u=A[n][j];
 for(let k=n+1;k<A.length;k++){const t=A[k][j];A[k][j]=0n;for(let l=j+1;l<F.length;l++){const z=u*A[k][l]-t*A[n][l];if(z%d)throw Error('Bareiss');A[k][l]=z/d;}}
 d=u;piv.push(j);n++;
}
const C=F.map((_,i)=>[piv.includes(i)?0n:1n,1n]);
for(let k=piv.length-1;k>=0;k--){const j=piv[k];const [a,b]=C.slice(j+1).reduce((s,[x,y],i)=>addF(s,[x*A[k][j+1+i],y]),[0n,1n]);C[j]=normF(-a,b*A[k][j]);}
const L=C.reduce((a,[x,b])=>a/gcdB(a,b)*b,1n),D=C.map(([a,b])=>a*(L/b));
if(O.some(r=>r.reduce((s,x,i)=>s+x*D[i],0n)))throw Error('bad rational kernel');
return {rows:Q.length,rank:n,coeff:D.map(String),mono:F};}

const p=65521,m=x=>(x%p+p)%p,pow=(x,n)=>{let r=1;for(;n;n>>=1,x=x*x%p)if(n&1)r=r*x%p;return r;};
function rk(A,n){let s=0;for(let j=0;j<n&&s<A.length;j++){let i=s;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[s],A[i]]=[A[i],A[s]];const u=pow(A[s][j],p-2);for(let k=s+1;k<A.length;k++)if(A[k][j]){const z=A[k][j]*u%p;A[k][j]=0;for(let l=j+1;l<n;l++)A[k][l]=m(A[k][l]-z*A[s][l]);}s++;}return s;}
function hilbert(H,d) {
const R=config(H),Q=uniq(R.P.map(v=>v.map(Math.abs))), out=[];
for(let e=0;e<8;e++){
 const M=[];for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++){const k=d-i-j;if(((i&1)+2*(j&1)+4*(k&1))===e)M.push([i,j,k]);}
 if(!M.length)continue;
 const A=Q.filter(v=>v.every((x,j)=>x||(e>>j&1)===0)).map(v=>{const V=v.map(x=>Array.from({length:d+1},(_,i)=>pow(x,i)));
 return Int32Array.from(M.map(([i,j,k])=>V[0][i]*V[1][j]%p*V[2][k]%p));});
 out.push([e,A.length,M.length,rk(A,M.length)]);
}return out;}

const expected=[[13,25],[49,349],[145,3217]],C=[1,2,3].map(config);
if(C.map(x=>[x.L.length,x.P.length]).toString()!==expected.toString()||C.some((c,i)=>!peel(c,[5,23,74][i])[0]))throw Error('peel');
const D=getExact(),A=D.coeff.map(BigInt);if(D.rank!==44||D.rows!==58)throw Error('witness solve');
const [Z,H]=[hilbert(1,6),hilbert(2,24)];if(Z.reduce((s,x)=>s+x[3],0)!==24||H.reduce((s,x)=>s+x[3],0)!==322)throw Error('Hilbert rank');
const ev=([x,y,z],f)=>{
const [a,b,c]=[x,y,z].map(t=>BigInt(t)**2n);
return BigInt(x*y)*(a-b)*(a-4n*b)*(4n*a-b)*D.mono.reduce((s,[i,j,k],t)=>s+A[t]*a**BigInt(i)*b**BigInt(j)*c**BigInt(k),0n);
};
if(C[1].P.some(v=>ev(v)))throw Error('exact curve');
const F1=([x,y,z])=>x*y*(x*x-y*y)*(x*x+y*y-5*z*z);
const F0=([x,y,z])=>(x*x-y*y)*(y*y-z*z)*(z*z-x*x);
if(C[0].P.some(v=>F0(v)||F1(v)||F1([v[1],v[2],v[0]])||F1([v[2],v[0],v[1]])))throw Error('sextic');
console.log(D.coeff,expected);
// Optional H=3 degree-75 certificate (also uses exact modular arithmetic).
// if(hilbert(3,75).map(x=>x[3]).join()!=='741,741,741,703')throw Error('degree 75');
// if(hilbert(3,76).map(x=>x[3]).join()!=='780,741,741,741')throw Error('degree 76');
// if(hilbert(3,77).map(x=>x[3]).join()!=='780,780,780,741')throw Error('degree 77');
if(uniq(C[2].P.map(v=>v.map(Math.abs))).length!==817)throw Error('height-three sign quotient');
function invariant78(){
 const P=uniq(C[2].P.map(v=>v.map(x=>x*x).sort((a,b)=>a-b))), M=[];
 for(let a=0;a<=39;a++)for(let b=a;b<=39-a;b++){const c=39-a-b;if(c>=b)M.push([a,b,c]);}
 const A=P.map(v=>Int32Array.from(M.map(w=>{
  const W=uniq(w.flatMap((x,i)=>w.flatMap((y,j)=>i===j?[]:[[x,y,w[3-i-j]]])));
  return W.reduce((s,g)=>m(s+g.reduce((a,e,i)=>a*pow(v[i],e)%p,1),0);
 })));
 if(P.length!==144||M.length!==147||rk(A,M.length)!==144)throw Error('symmetric rank');
}
invariant78();
const rich=C[1].F.filter(f=>f.length===24);
if(rich.length!==12 || new Set(rich.flat()).size!==222)throw Error('rich lines');
```
