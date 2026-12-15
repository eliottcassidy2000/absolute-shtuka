# Sharp length-two Witt donor budget and a Legendre Hasse marker

**Exact theorem for the three raw-weight conditions, not for the entire released auxiliary.** This continues the [zero-slack rigidity test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a5c748105f4262b847cba0e0ee50aeec761bd8a/sources/project11-three-frame-zero-slack-torus-rigidity.md) and [first-donor obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c826de33225798d206ffc0f427aaefda46344864/sources/project11-m66244-auxiliary-donor-weight-three-frame-obstruction.md). The independent reading edition's [Auxiliary/Vanishing.lean](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/main/RationalAbc/Auxiliary/Vanishing.lean) gives the readable counterpart of [the released M34780 frame maps](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M34780.lean#L14-L30). This is a source comparison plus a calculation in a separate two-digit model.

Let p be odd; write x=(u,a), y=(v,b) for two Witt slots, of raw weights (1,p). Require a homogeneous packet P of total raw weight N to have first-axis raw weight ≥L in the identity, swap and genuine Witt shear (x−y,y). Suppose at most **d** first-positive-digit factors a,b occur per monomial and **L≥dp**. Then the smallest possible N for a nonzero packet is
```
N_min = 3L − d(p+1)/2,
```
and the allowed space at N_min is a single line. For d=1 the line uses the Legendre Deuring–Hasse polynomial. For every d it is the dth power of one normalized Padé factor times the common head powers. In particular d=2,L=2p has sharp threshold **5p−1** under the two-factor cap, one step earlier than the dimension-count witness at 5p. This is not an assertion about unrestricted donors or the longer source Witt vector.

## Reduction to the real carry

Factor (uv)^L out formally and put E=a/u^p−b/v^p, Y*=b/v^p. The first two weight conditions and L≥dp mean precisely that the coefficients of a polynomial F in E,Y* of total degree ≤d are ordinary homogeneous head polynomials of degree N−2L. Dehomogenize at v=1 and write t for the incoming x-head in the shear. Its output x-head is t−1. The incoming digit is z; the true output digit is z−Y*+C(t), where C(t)=−Σ_(j=1..p−1)t^j/j in F_p[t]. This sign comes from the coefficient of t^j in (t^p−1−(t−1)^p)/p. Therefore under shear
```
E = g(t) + R,   g=C(t)/(t^p−1),   R=(z−t^p Y*)/(t^p−1).
```
In particular g≡Σ_(j=1..p−1)t^j/j mod t^p. The factor (t−1)^L is a unit for this local filtration. Substituting z=t^p U identifies first-axis weighted order with t-adic order over K[Y*,U]. In that ring R=t^p Z with Z=(U−Y*)/(t^p−1), an invertible affine change of the indeterminate U over K[[t]][Y*]. Thus the condition is t^L|F(t,g+t^p Z,Y*). Expanding instead in powers of R, every coefficient of R^iY*^j is divisible by t^(L−pi), hence by t^(L−dp). Shifting E by the formal series g preserves this common factor in each original coefficient. After dividing it out we have
```
deg_t F ≤ m=N−3L+dp,    deg_(E,Y*) F ≤ d,
t^(dp) divides F(t,g+t^p Z,Y*).
```
The substitution by t−1 preserves the polynomial head degree bound; working in the v=1 chart loses no condition, by total weighted homogeneity. Conversely any such normalized factor gives a packet by restoring t^(L−dp), homogenizing the head coefficients, and multiplying by (uv)^L. Denominators u^p,v^p cancel since at most d donor factors occur.

## The one-factor Padé relation

Put h=(p−1)/2. The degree-h pair A,B with B(0)=1 and A+B g≡0 mod t^p is unique, and none exists at a smaller degree with a nonzero B. To see this, for a degree bound m₀≤h the equations at indices n=m₀+1,…,p−1 are Σ_(k=0..m₀) b_k/(n−k)=0. The numerator of Σ b_k/(z−k) over the common denominator ∏_(k=0..m₀)(z−k) has degree ≤m₀. If m₀<h it has too many roots. At m₀=h it is proportional to ∏_(j=1..h)(z+j). Partial fractions with b₀=1 yield
```
B(t) = Σ_(k=0..h) binom(h,k)^2 t^k,
A(t) = − truncation through degree h of B(t) g(t).
```
In particular deg B=h; fixed coefficients of B reduce from binom(2k,k)^2/16^k for every odd p>2k. This is not a lift of the whole p-dependent polynomial.

## Exact higher budgets: a divisibility argument

Let ℓ=A+B E. For a normalized packet at m≤dh, evaluate it at E=−A/B, which is g modulo t^p. The previous weighted condition implies t^(dp)|F(t,−A/B,Y*) in the local series ring. Clearing by B^d gives a polynomial in t of degree at most m+dh≤d(p−1), with coefficients in K[Y*]. It must be zero. Thus ℓ divides F in K[t,E,Y*], by Gauss once A,B are coprime. Coprimality follows already from Padé minimality, since any common factor has nonzero constant and could be divided out without losing order at zero (or from the identity below).

The factor ℓ(t,g+t^p Z) has exact t-adic order p: its leading coefficient in that degree is affine in Z with coefficient B(0)=1. Dividing by ℓ therefore reduces the required t-order by p, the donor degree by one and the head degree bound by h. Repeat the same argument d times. Below m=dh the packet is zero; at equality the only possibility is a scalar times ℓ^d. Conversely ℓ^d has the required order and fits the degree bounds, hence gives the claimed line after restoring the head factors. The case d=0 is immediate. The proof does not require d<p.

## The elliptic mark and a Wronskian check

The coefficient of X^(p−1) in (X(X−1)(X−t))^h is (−1)^h B(t), the [Legendre Deuring–Hasse polynomial](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.4171/176-1/33/HirzebruchLectureECM2016.pdf#page=35). Thus in the smooth Legendre chart t≠0,1, the normalized highest donor coefficient vanishes exactly at a supersingular parameter. This is an exact mark in this model, not a statement about the pivot selected by the released elimination.

There is also the exact polynomial identity
```
(1−t)(A′B−AB′) + B² = t^(p−1).
```
Indeed A/B agrees through order p−1 with log(1−t), so the left side vanishes to order at least p−1. Its degree is at most p−1 and its coefficient at t^(p−1) is 1, since the leading terms of the Wronskian cancel and B is monic. At a root of B neither A nor B′ can vanish: B(0)=1 and B(1)^2=1, then the identity evaluates to a nonzero right side at each other root. Hence the normalized pole is simple and cannot be removed by a common zero with the head correction. At p=7, B=1+2t+2t²+t³ and A=6t+t²+6t³.

## Checks and scope

The replay uses actual length-two subtraction, not its associated graded. It checks 152 exact rank boundaries (budgets through four) plus 45 Wronskians at odd p≤199. [MIT's verification page](https://math.mit.edu/~drew/alpoge-anon-claude/project-11/index.html) reports the original formalization independently; this note is not a Lean rebuild. The real auxiliary has positive slack, more digits, and additional support and elimination tests. The theorem does not identify a selected pivot or construct a common arithmetic carrier.

```js
function dim(p,L,N,cap=Infinity){
 const mod=x=>(x%p+p)%p, iv=x=>{for(let k=1;k<p;k++)if(x*k%p===1)return k;throw Error("inv")};
 const add=(A,id,x)=>{const y=mod((A.get(id)||0)+x);if(y)A.set(id,y);else A.delete(id);};
 const key=(a,c,d)=>a+(2*N+1)*(c+(2*N+1)*d);
 const K=2*N+1;const dec=z=>[z%K,Math.floor(z/K)%K,Math.floor(z/(K*K))];
 const mul=(A,B)=>{const C=new Map();for(const [i,x] of A)for(const [j,y] of B){const z=i+j;const [a,c,d]=dec(z);if(a+p*c<L)add(C,z,x*y);}return C};
 const xp=[new Map([[0,1]])], up=[new Map([[0,1]])];
 const x=new Map([[1,1],[0,p-1]]);
 const u=new Map([[key(0,1,0),1],[key(0,0,1),p-1]]);
 for(let k=1;k<p;k++)u.set(key(p-k,0,0),iv(k));
 for(let i=1;i<=N;i++)xp.push(mul(xp.at(-1),x));
 for(let i=1;i<=Math.floor(N/p);i++)up.push(mul(up.at(-1),u));
 let m=0;const piv=new Map;
 for(let c=0;p*c<=N;c++)for(let d=0;p*(c+d)<=N&&p*(c+d)<=cap;d++)for(let a=0;a+p*(c+d)<=N;a++){
  const b=N-p*(c+d)-a;
  if(a+p*c<L||b+p*d<L)continue;m++;
  const C=new Map;
  for(const [i,k] of mul(xp[a],up[c]))C.set(i+key(0,0,d),k);
  while(C.size){
   let i=Infinity;for(const j of C.keys())if(j<i)i=j;
   if(!piv.has(i)){const v=iv(C.get(i));for(const [j,k] of C)C.set(j,mod(v*k));piv.set(i,C);break;}
   const v=C.get(i);for(const [j,k] of piv.get(i))add(C,j,-v*k);
  }
 }
 return [m-piv.size,m,piv.size];
}


let ranks=0, wronskians=0, examples=[];
for(const p of [3,5,7,11,13,17,19,23,29,31])for(let b=0;b<=(p<=11?4:2);b++)for(const L of [...new Set([Math.max(1,b*p),Math.max(1,b*p)+1])]){
 const N=3*L-b*(p+1)/2;
 const lo=dim(p,L,N-1,b*p)[0], hi=dim(p,L,N,b*p)[0];
 if(lo!==0||hi!==1)throw Error([p,b,L,N,lo,hi]);ranks+=2;
}
for(let p=3;p<=199;p+=2){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(q=>p%q===0))continue;
 const m=(p-1)/2,mod=x=>(x%p+p)%p,iv=x=>{for(let k=1;k<p;k++)if(mod(x*k)===1)return k;throw Error(x)};
 const B=[1], A=Array(m+1).fill(0);
 for(let k=1;k<=m;k++)B.push(mod(B[k-1]*mod((m-k+1)*iv(k))**2));
 for(let n=1;n<p;n++){
  let v=0;for(let k=0;k<=Math.min(m,n-1);k++)v=mod(v+B[k]*iv(n-k));
  if(n<=m)A[n]=mod(-v);else if(v)throw Error([p,n]);
 }
 const D=Array(p).fill(0);
 const add=(j,v)=>D[j]=mod(D[j]+v);
 for(let i=0;i<=m;i++)for(let j=0;j<=m;j++){
  if(i+j>0){const v=(i-j)*A[i]*B[j];add(i+j-1,v);add(i+j,-v);}
  add(i+j,B[i]*B[j]);
 }
 if(D.some((x,i)=>x!==Number(i===p-1)))throw Error(["Wronskian",p,D]);
 if(p===7)examples.push({p,A,B});
 wronskians++;
}
console.log({ranks,wronskians,examples});

```

### A fixed half-address distinguishes two prime classes

At the fixed smooth parameter t=1/2, the leading donor mark B(t) vanishes **exactly** for p≡3 mod 4. Translate X=Z+1/2 in the elliptic cubic: X(X−1)(X−1/2)=Z(Z²−1/4). The coefficient in degree p−1 does not change under translation, since any higher original exponent n with p≤n≤3h has binom(n,p−1)=0 mod p. In Z^h(Z²−1/4)^h the sought coefficient is absent when h is odd and is binom(h,h/2)(−1/4)^(h/2) when h is even, nonzero in F_p. Thus at the same rational address every positive donor-budget extremizer loses its highest donor mark for the first prime class, but retains a nonzero head correction by the Wronskian identity. Rescaling the line cannot undo the zero. This is an explicit warning against uniformly normalizing an extremal donor coefficient, not a restriction on the released choice of auxiliary.
