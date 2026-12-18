# The original three-sector Witt profile at rung three is zero

At p=5, depth three (m=2), r=3, Ts=0 and Tℓ=3, the original local certificate space w516496 is zero. This advances [Euler's exact full counts at rungs one and two](https://github.com/eliottcassidy2000/math/blob/b5a9342f9f728d3daa1b4d799fecff23f7f70b6e/research/witt-original-shear-diagonal-contact-and-two-exact-kernels.md). Rung three is the first where the uncancelled leading monomial inequalities cannot be used to compute the shear test. Its original slot caps are both 75 and the e=2,3 tests require raw orders 75 and 150. The original e=1 test is automatic. The proof below uses e=2 below weight 114 and e=3 above. An independent replay above weight 113 also gives full rank for e=2 alone, so the e=3 shear gate may be omitted at this rung provided the two opposed sectors still enforce both exponents.

## Exact reduction

Use the [original local source definition](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M01690.lean#L15-L37) and the [three original sector matrices](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L14-L42). In the first two sectors the one-slot basis comes from [the simultaneous root calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2f0af43c1b3c76307462d283fa78886ec05f5725/sources/witt-original-depth-three-two-sector-hermite-count.md). Write each monomial chain as
`X0^a X1^b X2^d (X1^10)^n F(Z)`, where `Z=X0^25 X2/X1^10`, `b<10`, and either d=0 or a<25. Those bounds give a unique chain. At exponent e the prefactor has order
`e a+5(e−1)b+25(e−2)d+50(e−1)n`, and each factor at the marked point buys 25 extra raw orders. Thus F ranges over polynomials of degree ≤n divisible by `(Z−4)^h2 (Z−2)^h3`, with h_e the positive part of the ceiling of the missing order divided by 25. There are 253 one-slot vectors and 64,009 opposed tensor columns.

The original change of chart X=U+V, Y=V uses length-three Witt addition. For e=3 an ordinary U-monomial has order 3a+10b+25d. Before projecting below order 150, rewrite large U1 exponents using `U1^10=3(U0^25 U2−R_3)`, where `R_3=U0^25 U2−2 U1^10` has order 125. This comes from [the depth-three normal form](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md). Intermediate truncation is exact: each discarded ordinary term already has order at least the threshold, and adding or multiplying such terms by evaluated polynomials of nonnegative order cannot lower it. The normalized residual coordinates are independent, so rank of that residual map gives the exact remaining dimension.

There are only 37 relevant total weights 114–150: [the single-exponent order-75 cutoff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0f289f1020067bc432434d728a0df0901ce31fff/sources/witt-depth-three-order75-three-sector-cap50.md) already excludes all weights through 113, and the sum of slot caps excludes weights above 150. In the remaining weights, the e=3 map has full rank on every opposed block: a total of **63,122** columns, including **484** at the upper edge. Exact replay also reproduces Euler's full ranks at rungs one and two for each of the two shear exponents separately.

## Finite modular replay

Run with Node.js. The ghost polynomials are built over integers before reduction. All rank arithmetic is in F5. Base-160 keys keep all exponents distinct over these capped degrees and the largest encoded key is less than 2^53. The analytic low-weight exclusion is separate from this replay. Replacing scanZ(3,3,114) by scanZ(3,2,114) reproduces the same full ranks at every tested weight; only for this exponent can the lower analytic exclusion also be used to drop the other shear gate entirely.

~~~js
const B=160,p=5,N=6,K=Array.from({length:N},(_,i)=>B**i),mod=x=>(x%5+5)%5;
const dec=n=>K.map(k=>Math.floor(n/k)%B);
const add=(m,k,c)=>{let v=mod((m.get(k)||0)+c);if(v)m.set(k,v);else m.delete(k)};
const plus=(a,b)=>{const m=new Map(a);for(const [k,v]of b)add(m,k,v);return m};
const scale=(a,c)=>new Map([...a].map(([k,v])=>[k,mod(c*v)]).filter(x=>x[1]));
const ops=bb=>{const z=bb?0n:0, one=bb?1n:1;const mul=(a,b)=>{const c=new Map;for(const[i,v]of a)for(const[j,w]of b){if(bb)c.set(i+j,(c.get(i+j)||z)+v*w);else add(c,i+j,v*w)} return c};const pow=(a,n)=>{let c=new Map([[0,one]]);while(n){if(n&1)c=mul(c,a);n>>=1;if(n)a=mul(a,a)}return c};return {mul,pow}};
const {mul,pow}=ops(false), big=ops(true), mon=(i,c=1)=>new Map([[i,c]]);
const bin=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a};
const L=mon(K[0],1n);L.set(K[3],1n);
const W=mon(K[1],1n);W.set(K[4],1n);
for(let j=1;j<5;j++)W.set(j*K[0]+(5-j)*K[3],-BigInt(bin(5,j)/5));
const Q=big.pow(L,25);for(const [k,v]of Q)Q.set(k,-v);
for(const k of [K[0],K[3]])Q.set(25*k,(Q.get(25*k)||0n)+1n);
for(const [k,v]of big.pow(W,5))Q.set(k,(Q.get(k)||0n)-5n*v);
for(const k of [K[1],K[4]])Q.set(5*k,(Q.get(5*k)||0n)+5n);
const U2=mon(K[2]);U2.set(K[5],1);
for(const [k,v]of Q){if(v%25n)throw Error("nonintegral");add(U2,k,Number(v/25n%5n));}
const lin=plus(mon(K[0]),mon(K[3])), tail=new Map([...W].map(([k,v])=>[k,mod(Number(v))]).filter(x=>x[1]));
function cache(f){const m=new Map;return k=>{if(!m.has(k))m.set(k,f(k));return m.get(k);}}

const getTerms=(z)=>{
 const S=[], cap=25*z;
 for(let a=0;a<=cap;a++)for(let b=0;b<10&&a+5*b<=cap;b++)for(let d=0;(d===0||a<25)&&a+5*b+25*d<=cap;d++)for(let n=0;a+5*b+25*d+50*n<=cap;n++){
 const f=(e)=>Math.max(0,Math.ceil((25*z*(e-1)-e*a-(e-1)*5*b-(e-2)*25*d-50*n*(e-1))/25));
 let H=[1];
 for(const [e,c] of [[2,4],[3,2]])for(let j=0;j<f(e)&&H.length<=n+1;j++){
  const Q=Array(H.length+1).fill(0);for(let i=0;i<H.length;i++){Q[i]=mod(Q[i]-c*H[i]);Q[i+1]=mod(Q[i+1]+H[i]);}H=Q;}
 for(let j=0;j+H.length-1<=n;j++)S.push({D:a+5*b+25*d+50*n,T:H.flatMap((c,i)=>c?[[a+25*(i+j),b+10*(n-i-j),d+i+j,c]]:[])});
 }
 return S;
};
function scanZ(z,e,lo=0,hi=50*z){
 const S=getTerms(z),c=e===2?4:2,cut=25*z*(e-1);
 const baseline=(a,b,d)=>e*a+(e-1)*5*b+(e-2)*25*d;
 const trunc=M=>{for(const k of M.keys()){const [a,b,d]=dec(k);if(baseline(a,b,d)>=cut)M.delete(k)}return M};
 const power=(F,n)=>{let G=mon(0);for(let i=0;i<n;i++)G=trunc(mul(G,F));return G};
 const X=[lin,tail,U2].map(F=>cache(i=>power(F,i)));
 const raw=cache(s=>{const [a,b,d]=s.split(',').map(Number);return trunc(mul(trunc(mul(X[0](a),X[1](b))),X[2](d)));});
 const A=S.map(({T})=>{const M=new Map;for(const [a,b,d,v]of T)for(const[k,w]of raw([a,b,d].join(',')))add(M,k,w*v);return M});
 const AndY=S.map(({T})=>new Map(T.map(([a,b,d,c])=>[a*K[3]+b*K[4]+d*K[5],c])));
 const groups=Array.from({length:hi+1},()=>[]);S.forEach((s,i)=>{if(s.D<=hi)groups[s.D].push(i)});
 const tab=[];
 for(let n=lo;n<=hi;n++){
  const bank=new Map;let cnt=0;
  for(let i=0;i<=n;i++)for(const a of groups[i])for(const b of groups[n-i]){
   cnt++;const M=mul(A[a],AndY[b]),row=new Map;
   for(const[k,v]of M){const h=dec(k),q=Math.floor(h[1]/10),j=h[1]%10;for(let f=0;f<=q;f++){let u=h[0]+25*(q-f),d=h[2]+q-f;if(baseline(u,j,d)+(2*e-1)*25*f>=cut)continue;
    const key=u+B*(j+B*(d+B*(f+B*(h[3]+B*(h[4]+B*h[5])))));
    add(row,key,v*(c===4?4:3)**q*bin(q,f)*(-1)**f);
   }}
   while(row.size){let k=Infinity;for(const j of row.keys())if(j<k)k=j;const v=row.get(k),P=bank.get(k);
    if(!P){bank.set(k,scale(row,[0,1,3,2,4][v]));break;}for(const[j,w]of P)add(row,j,-v*w);
   }
  }
  if(cnt)tab.push([n,cnt,cnt-bank.size]);
 }
 return [S.length,tab];
}
for(let z=1;z<=2;z++)for(const e of [2,3]){
 const [S,T]=scanZ(z,e), n=z===1?29:100;
 if(S!==n||T.reduce((a,b)=>a+b[1],0)!==n*n||T.some(r=>r[2]))throw Error("low-rung regression");
}
const [S,T]=scanZ(3,3,114);
const expected=[253,308,369,442,522,616,723,838,971,1114,1276,1456,1603,1772,1910,2068,2200,2298,2416,2504,2609,2688,2732,2794,2827,2830,2805,2698,2603,2474,2310,2112,1829,1552,1236,880,484];
if(S!==253 || T.some(([n,count,defect],i)=>n!==114+i||count!==expected[i]||defect!==0)||T.length!==expected.length)throw Error("rung-three rank mismatch");
console.log(JSON.stringify(T));

~~~

## Crosswalk and scope

- The [marked matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md) distinguish losing an original middle frame from projecting an output. The original slot caps are imposed before the Witt shear for exactly this reason.
- [March signed matching-cycle duality](https://github.com/eliottcassidy2000/math/blob/ecbc1e1bf0b1a9a0e7f5d4c46f9289951ade671d/05-knowledge/results/matching_cycle_duality.out) keeps signed contributions instead of counting matchings without signs. The transfer here is to keep the two original marked roots with their coefficients, not merely total multiplicity in the tensor carrier.
- [July pair-sum clean-ruler census](https://github.com/eliottcassidy2000/math/commit/8355084978223782c65c3b776ce2db94106188e8) splits a resistant residue core off from points already settled by a simpler ruler. Here the analogous step is to discard the analytically excluded weights, then use one shear on the surviving interval. The historical finite census is not an arithmetic premise.
- [November equal-order pentagon and affine rotation obstruction](https://github.com/eliottcassidy2000/math/commit/b1aa229a24883ed3e58ba82230d3f2ab8b6e9315) warns that an exact clock does not put two transports into the same marked chart. Our common root variable is a useful one-slot clock, but only the actual Witt addition gives the third projection.
- The recent [binary-site prime-wheel height bound](https://github.com/eliottcassidy2000/abstract-structures/blob/4c4de68f4967111587eca54fcbaac3b2b848872d/abstract-concepts/gilbreath-binary-site-prime-wheel-exact-height-divisor.md) uses first excluded residue classes to enforce a cost on a particular marked family. Here the exact rank counts surviving directions on a different finite carrier. Neither observation settles Gilbreath for actual primes.

This proves one source-local parameter choice. No new Lean build, existence of an absolute shtuka, higher-rung claim, or Gilbreath proof is claimed.
