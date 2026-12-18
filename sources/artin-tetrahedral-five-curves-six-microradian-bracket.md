# The full tetrahedral separator reduces to five curves

The continuous four-port all-cut horizon is now **9.365130 < T_min ≤ 9.365136**. This narrows the [tetrahedral bracket](https://github.com/eliottcassidy2000/absolute-shtuka/blob/de35c770bae027ea20d025da91bbaf22d91f0cbe/sources/artin-tetrahedral-all-cut-9364-9366.md) without an exhaustive three-dimensional simplex scan. The structural step applies to *every* linear separator on its three measured moments.

Take F=αC+βS+γP with C+iS=Σ exp(ia_j) and P the three rotated complementary-pair cosines. Put e=T−2π and assume 2π<T<3π. Every minimum of F is attained somewhere on one of these five curves (up to permutation):

    (a,a,T/2−a,T/2−a)                 0≤a≤T/2
    (0,a,a,T−2a)                     0≤a≤T/2
    (0,0,a,T−a)                      0≤a≤T
    (0,a,a+2π,e−2a)                  0≤a≤e/2
    (a,a+2π,e/2−a,e/2−a)            0≤a≤e/2.

**Interior.** At a state with four distinct phase roots, the feature map is locally invertible. In fact its coordinates determine all coefficients of the monic quartic with those roots: e₁=C+iS, e₂=2 exp(iT/2)P, e₃=exp(iT) conjugate(e₁), and e₄=exp(iT). If the feature derivative vanishes along a tangent, differentiating the quartic at each simple root shows all root derivatives vanish. Thus a nonconstant linear separator cannot minimize there.

**Boundary.** Fixing one zero leaves three phase roots. On that face P=Re[exp(−iT/2)(Σ exp(ia_j)−1)] becomes linear in C,S. The remaining cubic coefficients are determined by the sum of its three phase roots and their fixed product. The same simple-root argument excludes a strict interior minimum with three distinct roots, except when the restriction is constant and an edge also attains it. This reduces to two zeros, an ordinary repetition, or a pair differing by 2π.

**Repeated phase.** Fix the pair of repeated phase roots, which physically have equal times or differ by 2π. Denote the remaining pair by b,c and keep its sum fixed. Each of C,S,P is affine in cos((b−c)/2). Its extreme is reached at a boundary b=0 or c=0, at b=c, or at |b−c|=2π (if available). If the fixed pair already differs by 2π, the remaining total is less than π, so it cannot wrap a second time. This gives exactly the five listed curves. On each curve F is a trigonometric polynomial of degree at most two in a. In principle a quartic finds every stationary value; no volume search is necessary.

**Certificates.** At T=9.365130 the row 0.044314564 C + S + 0.971040677 P has sampled value above 9·10^(−7) on each curve using 12,000 subdivisions. For the unit-interval parameter, the squared speed of the physical phase vector is ≤2T² on each curve. The complementary-pair directional squares sum to the same squared norm because displacements sum to zero. The second derivative of the row is therefore bounded by 2T²(0.044314564+1+0.971040677)<354. Linear interpolation costs at most 354/(8·12000²)<3.1·10^(−7), leaving a strict margin everywhere. This excludes any lower horizon by adding deterministic time to a port.

At T=9.365136 take the orbit types (0,0,0,T), (0,T/3,T/3,T/3), (0,0,T/2,T/2), and (a,a,a,T−3a) with a=0.7704875. All determinants for the Cramer weights have the same strictly negative sign, giving an exact positive clock.

The replay uses fixed-point Taylor arithmetic; π is rounded by less than 10^(−30) (e.g. bound both alternating series in Machin's identity). Angles have magnitude <10. As in the linked previous certificate, the at-most-eight initial multipliers exceeding one, bounded by 100, give error <10^(−10) per trigonometric entry, including the negligible rational angle rounding. Thus score errors are below 10^(−8) and determinant errors below 10^(−6). This is a strict continuous bracket on the readout horizon, not an arithmetic zero-location result.

```js
const U=10n**30n, T=936513n*U/100000n, Pi=3141592653589793238462643383279n, n=12000n;
const trig=new Map;
function tr(x){let z=trig.get(x);if(z)return z;let c=U,s=x,ct=c,st=s;for(let j=1n;j<=60n;j++){ct=-ct*x*x/(U*U*(2n*j-1n)*(2n*j));st=-st*x*x/(U*U*(2n*j)*(2n*j+1n));c+=ct;s+=st;}z=[c,s];trig.set(x,z);return z;}
function ff(a,T){let C=0n,S=0n,P=0n;for(const x of a){const [c,s]=tr(x);C+=c;S+=s;}for(let j=1;j<4;j++)P+=tr(a[0]+a[j]-T/2n)[0];return [U,C,S,P];}
const M=[],H=(T-2n*Pi)/2n;
for(const [end,seq] of [[T/2n,a=>[a,a,T/2n-a,T/2n-a]],[T/2n,a=>[0n,a,a,T-2n*a]],[T,a=>[0n,0n,a,T-a]],[H,a=>[0n,a,a+2n*Pi,T-2n*a-2n*Pi]],[H,a=>[a,a+2n*Pi,H-a,H-a]]]){let m=null;for(let j=0n;j<=n;j++){const [,c,s,p]=ff(seq(end*j/n),T),v=44314564n*c+1000000000n*s+971040677n*p;if(m===null||v<m)m=v;}if(m<=900n*U)throw Error('curve');M.push(String(m*1000n/U));}
const V=9365136n*U/1000000n, a=7704875n*U/10000000n;
const X=[[0n,0n,0n,V],[0n,V/3n,V/3n,V/3n],[0n,0n,V/2n,V/2n],[a,a,a,V-3n*a]].map(x=>ff(x,V));
const det=m=>m.length===1?m[0][0]:m.reduce((s,row,i)=>s+(i%2?-1n:1n)*row[0]*det(m.filter((_,j)=>i!==j).map(a=>a.slice(1))),0n);
const D=[det(X),...X.map((_,i)=>det(X.map((x,j)=>j===i?[U,0n,0n,0n]:x)))];
if(D.some(v=>v>=-(U**4n)/1000000n))throw Error('weight');
console.log({M,D:D.map(v=>String(v/(U**4n/10n**10n))), trig:trig.size});
```
