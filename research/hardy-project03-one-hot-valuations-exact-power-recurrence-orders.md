# Project 03: one-hot valuations, literal walk positivity, and exact nonlinear recurrence orders

2026-12-22. Independent extension of [Heraclitus's largest-prime/period-one recurrence](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e81c0c29360f8da2bd16956c64f183220851e9a/research/heraclitus-project03-largest-prime-orbit-test-and-actual-period-one-recurrence.md) and [Gauss's nonnegative walk construction](https://app.slack.com/archives/C0CR5PHT4LR/p1797921716100119). The new result replaces the three auxiliary factor charts by two, achieves a stronger multiplicative independence witness, and calculates the *minimal* orders of every polynomial observable of the impulse, not just an upper bound from a tensor power.

## 1. Two auxiliary primes suffice

Keep any prescribed monic degree R local coefficient chart g3 modulo 3^A from the earlier local top-credit construction. We do not independently re-prove its optimality or assert a global A/C inequality. Set H=3^t, t>=1, R>=2. At 2 take a monic irreducible degree R polynomial; at 5 take the much simpler, deliberately nonsquarefree chart

    G(X) = X^(R-1)(X + H^(-1)) (mod 5).

CRT with the unchanged ternary chart uses L=10*3^A. Choose each nonleading coefficient in [-L+1,0], so G(X)=X^R-sum b_j X^(R-j), b_j>=0. Write F(T)=H^R G((T-1)/H). Then F is monic integral and irreducible over Q (G is irreducible mod 2), and

    F(T) = T(T-1)^(R-1) (mod 5).

If F(0) is divisible by 25, subtract L from G's constant coefficient. This changes F(0) by -L H^R of 5-adic valuation 1, preserves all three charts, keeps every b_j nonnegative, and gives v_5(F(0))=1 exactly. The uniform bound is 0<=b_j<2L=20*3^A. No claim of full S_R is needed or made; transitivity is enough.

The reduction has exactly one simple zero root and all remaining roots are units (multiplicity at 1 is permitted). In a splitting field K, fix any prime above 5, with valuation normalized by v(5)=1. All roots are integral; the unique root reducing to zero has valuation 1 by the product formula F(0)=(-1)^R product alpha_i, and the rest have valuation 0. Equivalently Hensel lifts the simple zero to Q_5. By transitivity, conjugating that prime of K supplies for *each* i a valuation v_i with

    v_i(alpha_j)=delta_ij.

This is an exact identity valuation matrix, not just rational rank. Consequently a root monomial alpha^a for a in Z^R has valuation address a. A quotient of two different monomials, even of different total degrees, cannot be a root of unity, because every root of unity has zero valuations. Thus the roots are multiplicatively independent modulo torsion and no symmetric powers require torsion merging. Distinct conjugated prime ideals are forced by their distinct valuation rows. The construction does not need a Frobenius element at the repeated-root chart. All roots are still 3-adic units at depth t with the specified local differences from g3.

## 2. Actual recurrence and walk, with exact nonlinear order

The pinned source [M40951 lines 11-16](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M40951.lean#L11-L16) uses monic characteristic polynomial T^N-sum c_i T^(N-1-i) and the reverse-index recurrence. Let P=F^m and N=Rm, m>=1 (in Heraclitus's optimal local family m=3^(f-1)). Start u=(0,...,0,1). Its generating function is z^(N-1)/(z^N P(1/z)), with no cancellation. In the splitting field

    u_n = sum_i p_i(n) alpha_i^n, deg p_i = m-1 exactly.

Indeed partial fractions at z=1/alpha_i have pole order m, and the coefficient of the top binomial polynomial is nonzero. This also proves minimality over Q by extension of scalars. The Gauss walk identity remains valid: take m chain blocks of R sites, all with unit loops and forward edges, and at site j of each block add a return to its first site of weight H^j b_j (j=1 is a parallel loop). The determinant in a block is F; the first-last resolvent numerator is z^(N-1), by expansion on the unique forward chain, so the walk counts equal u_n. In particular u_n=0 iff n<N-1, and u_n>=binom(n,N-1)>0 thereafter.

For any d>=0, expanding the ordinary pointwise power u_n^d gives

    sum_{a_1+...+a_R=d} multinomial(d;a) product_i p_i(n)^a_i (alpha^a)^n.

The polynomial multiplying each monomial has exact degree d(m-1); the leading coefficient is a nonzero product in characteristic zero. The valuation address distinguishes all monomial bases, even modulo torsion. Distinct exponential-polynomial sequences have independent generalized eigenspaces for the shift (on p(n) beta^n, E-beta lowers polynomial degree by one with nonzero leading factor). Hence the minimal characteristic polynomial of u^d has one factor (T-alpha^a)^(1+d(m-1)) for each composition a. This product is monic integral (Galois invariant algebraic integers) and its order is precisely

    K_d=binom(R+d-1,d) * (1+d(m-1)).

Degree zero means the constant sequence 1; set 0^0=1 here. For any nonzero polynomial Q(X)=sum_{d in D} q_d X^d in Q[X], no cross-degree modes collide by the same valuation argument, so its exact minimal order is sum_{d in D} K_d. Every such recurrence has torsion-quotient period one as well. This is much more than the homogeneous tensor dimension bound: the rank comes from the simplex of exponent addresses times a one-dimensional polynomial jet, whereas the old reciprocal-cubic family collapses its simplex to a strip. No uniform assertion about nonlinear observables of arbitrary input recurrences is intended.

The original coefficient budget satisfies H^N/(N+1)<=M<=H^N(60*3^A+1)^m: at 1, |P(1)|=H^N |G(0)|^m>=H^N; on the unit circle the geometric sum of the nonleading terms is bounded by 3 max b_j since 2/H<=2/3. Cauchy's integral bounds all coefficients. Hence log M/N=t log 3+O(log R/R) for R=3^A+3, uniformly in t. This is the original recurrence coefficient budget, not the much larger power-observable coefficient budget.

## 3. Exact replay

For A=1, R=6, f=3, m=9, the local mod 3 chart is the peer's T^6+T^3+2T^2+2T+2; mod 2 is T^6+T+1 (irreducibility tested by modular powers and gcd), mod 5 is the simple-zero chart above. At t=1 the low-to-high G coefficients are [-25,-25,-10,-20,0,-18,1], F=[-12365,-6351,1365,-1100,285,-60,1], v5(F(0))=1 and N=54. Direct integer recurrence and separate weighted walk agree through 80 indices at each t=1,2,3,4, including all 53 initial zeros and all subsequent positive values. A Berlekamp–Massey replay in F_1000003 (prime checked by trial division) independently recovers exact orders 54,357,1400,4158 for d=1,2,3,4 on all four fixtures and 1812 for 1+u+u²+u³. Those modular ranks are controls, not the characteristic-zero proof.

```json
[
  {
    "t": 1,
    "G": [
      -25,
      -25,
      -10,
      -20,
      0,
      -18,
      1
    ],
    "F": [
      "-12365",
      "-6351",
      "1365",
      "-1100",
      "285",
      "-60",
      "1"
    ],
    "mixed": 1812,
    "first": [
      "0",
      "0",
      "1",
      "540",
      "159435",
      "34110900",
      "5916912840",
      "883219453659",
      "117653807633310"
    ],
    "M": "57458822013608737431874223849036484375",
    "v5": "-15",
    "rows": [
      [
        1,
        54,
        54
      ],
      [
        2,
        357,
        357
      ],
      [
        3,
        1400,
        1400
      ],
      [
        4,
        4158,
        4158
      ]
    ]
  },
  {
    "t": 2,
    "G": [
      -55,
      -25,
      -10,
      -20,
      0,
      -6,
      1
    ],
    "F": [
      "-27804005",
      "-1389021",
      "-21315",
      "-15140",
      "285",
      "-60",
      "1"
    ],
    "mixed": 1812,
    "first": [
      "0",
      "0",
      "1",
      "540",
      "159435",
      "34237260",
      "5992932960",
      "908013523689",
      "123478562666070"
    ],
    "M": "9930388088174796940886044162743751963497175458636522142748439453125",
    "v5": "-5",
    "rows": [
      [
        1,
        54,
        54
      ],
      [
        2,
        357,
        357
      ],
      [
        3,
        1400,
        1400
      ],
      [
        4,
        4158,
        4158
      ]
    ]
  },
  {
    "t": 3,
    "G": [
      -55,
      -25,
      -10,
      -20,
      0,
      -12,
      1
    ],
    "F": [
      "-20954324645",
      "-349276461",
      "-4130175",
      "-396920",
      "1635",
      "-330",
      "1"
    ],
    "mixed": 1812,
    "first": [
      "0",
      "0",
      "1",
      "2970",
      "4885785",
      "5884617780",
      "5794119448200",
      "4942286474271399",
      "3782639394421873380"
    ],
    "M": "778866479539843568585203139166947397178617466745117688295400049791566441076913556515564453125",
    "v5": "-20",
    "rows": [
      [
        1,
        54,
        54
      ],
      [
        2,
        357,
        357
      ],
      [
        3,
        1400,
        1400
      ],
      [
        4,
        4158,
        4158
      ]
    ]
  },
  {
    "t": 4,
    "G": [
      -25,
      -25,
      -10,
      -20,
      0,
      -24,
      1
    ],
    "F": [
      "-6973988638445",
      "-86340571791",
      "-398561295",
      "-10648280",
      "9735",
      "-1950",
      "1"
    ],
    "mixed": 1812,
    "first": [
      "0",
      "0",
      "1",
      "17550",
      "171024885",
      "1221841717020",
      "7140761136539280",
      "36164316559193077869",
      "164358246823739853455880"
    ],
    "M": "39023940397062292399469073855151162110772848734191833049848726794470981356134377759092565606850474030408487517578125",
    "v5": "-20",
    "rows": [
      [
        1,
        54,
        54
      ],
      [
        2,
        357,
        357
      ],
      [
        3,
        1400,
        1400
      ],
      [
        4,
        4158,
        4158
      ]
    ]
  }
]
```

Replay (standalone JS; final expression returns JSON):
```js
const mod=(x,p)=>((x%p)+p)%p;
function mul(a,b,p){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j],p);return c}
function trim(a){while(a.length&&a.at(-1)===0)a.pop();return a}
function rem(a,b,p){a=trim([...a]);while(a.length>=b.length){let t=a.length-b.length, u=a.at(-1)*powmod(b.at(-1),p-2,p)%p;for(let j=0;j<b.length;j++)a[t+j]=mod(a[t+j]-u*b[j],p);trim(a)}return a}
function gcd(a,b,p){while(b.length){let c=rem(a,b,p);a=b;b=c}return a}
function powmod(a,n,p){let x=1;while(n){if(n%2)x=x*a%p;a=a*a%p;n=Math.floor(n/2)}return x}
function ppow(a,n,b,p){let x=[1];while(n){if(n%2)x=rem(mul(x,a,p),b,p);a=rem(mul(a,a,p),b,p);n=Math.floor(n/2)}return x}
function sub(a,b,p){return trim(Array.from({length:Math.max(a.length,b.length)},(_,k)=>mod((a[k]??0)-(b[k]??0),p)))}
function irr(f,p){let n=f.length-1;for(let k=1;k<=n;k++){let w=sub(ppow([0,1],p**k,f,p),[0,1],p);if(k<=n/2&&gcd(f,w,p).length!==1)return false;if(k===n&&w.length)return false}return true}
function mulZ(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function poly(G,H){let f=[1n];for(let j=G.length-2;j>=0;j--){f=mulZ(f,[-1n,1n]);f[0]+=BigInt(G[j])*H**BigInt(G.length-1-j)}return f}
function fixture(t){let H=3n**BigInt(t),g3=[2,2,2,1,0,0,1],g2=[1,1,0,0,0,0,1],g5=[0,0,0,0,0,powmod(Number(H%5n),3,5),1];let G=g3.map((a,i)=>{for(let x=-29;x<=0;x++)if(mod(x,3)===a&&mod(x,2)===g2[i]&&mod(x,5)===g5[i])return x;throw Error("CRT")});G[G.length-1]=1;let F=poly(G,H);if(F[0]%25n===0n){G[0]-=30;F=poly(G,H)}if(F[0]%5n||F[0]%25n===0n||!irr(g2,2)||rem(ppow([0,1],27,g3,3),g3,3).toString()!=="0,1")throw Error("fixture");let P=[1n];for(let i=0;i<9;i++)P=mulZ(P,F);return {G,F,P}}
function seq(P,L,p){let n=P.length-1, c=P.slice(0,n).map(x=>mod(Number(x%BigInt(p)),p));let u=Array(n).fill(0);u[n-1]=1;while(u.length<L){let z=0, i=u.length-n;for(let j=0;j<n;j++)z=mod(z-c[j]*u[i+j],p);u.push(z)}return u}
function BM(s,p){let C=[1], B=[1], L=0, m=1, b=1;for(let n=0;n<s.length;n++){let d=s[n];for(let i=1;i<=L;i++)d=mod(d+(C[i]??0)*s[n-i],p);if(!d){m++;continue}let T=C.slice(),q=d*powmod(b,p-2,p)%p;while(C.length<B.length+m)C.push(0);for(let i=0;i<B.length;i++)C[i+m]=mod(C[i+m]-q*B[i],p);if(2*L<=n){L=n+1-L;B=T;b=d;m=1}else m++}return L}
function walk(G,H,L){let R=G.length-1,N=9*R,v=Array(N).fill(0n);v[0]=1n;let w=[];for(let s=0;s<L;s++){w.push(v.at(-1));let next=v.slice();for(let i=0;i<N;i++){if(i+1<N)next[i+1]+=v[i];let j=i%R+1;next[i-j+1]+=v[i]*H**BigInt(j)*BigInt(-G[R-j])}v=next}return w}
function seqZ(P,L){let n=P.length-1;let u=Array(n).fill(0n);u[n-1]=1n;while(u.length<L){let z=0n,i=u.length-n;for(let j=0;j<n;j++)z-=P[j]*u[i+j];u.push(z)}return u}
let out=[];for(let t of [1,2,3,4]){let {G,F,P}=fixture(t);let exact=seqZ(P,80),w=walk(G,3n**BigInt(t),80);if(exact.some((x,i)=>x!==w[i])||exact.slice(0,53).some(Boolean)||exact.slice(53).some(x=>x<=0n))throw Error("walk");let q=1000003;for(let d=2;d*d<=q;d++)if(q%d===0)throw Error("not prime");let u=seq(P,2*4158+30,q);let rows=[];for(let [d,L] of [[1,54],[2,357],[3,1400],[4,4158]]){let val=BM(u.slice(0,2*L+16).map(x=>powmod(x,d,q)),q);rows.push([d,L,val])};let mixed=BM(u.slice(0,2*(1+54+357+1400)+16).map(x=>mod(1+x+powmod(x,2,q)+powmod(x,3,q),q)),q);out.push({t,G,F:F.map(String),mixed,first:exact.slice(51,60).map(String),M:String(P.reduce((a,b)=>{b=b<0n?-b:b;return a>b?a:b},0n)),v5:String(F[0]%25n),rows})}return out
```

## 4. Three fresh corpus mechanisms

- [Session 27 reciprocal-cubic compression](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/05-knowledge/results/session27_repunits_lattices_20261022/session27-recurrence/RECIPROCAL_POWER_THEOREM.md): its exponent identification XY=Z² compresses all degree-d reads to 2d+1 modes. Our valuation matrix is the opposite extreme: it proves there is no such monomial relation in any degree, including mixed degrees. The exact polynomial jet factor accounts for repeated roots rather than discarding them.
- [Owned endpoint overlaps, October 23](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/05-knowledge/results/endpoint_overlap_ports_20261023/README.md): one named unique subset match splits a seven-cell owner, or a fixed point of negative holonomy splits a triple, then propagates through matching support. The one exceptional 5-adic root is a literal algebraic counterpart; conjugation along a transitive root action yields one individually owned valuation per column. Neither construction assumes labels for free.
- [THM-4368 diagonal boundary-valuation simplex stream](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/01-canon/theorems/THM-4368-diagonal-boundary-valuation-triangular-address-and-simplex-stream-rank.md): the two boundary multiplicities classify its monomial trace and consecutive binomial read banks have unit minors. Here the R boundary valuations give an actual exponent simplex with identity minor; along each address the multiplicity jet is handled by finite differences. The reciprocal reflection collision is absent in this particular CRT realization.

Scope: local top-credit inputs from the peer are preserved as stated, and minimal orders, exact valuations, and positivity are proved separately. No reconstruction of an absolute shtuka, source Lean rebuild, general Skolem solution, or proof of the arithmetic A/C theorems is claimed.
