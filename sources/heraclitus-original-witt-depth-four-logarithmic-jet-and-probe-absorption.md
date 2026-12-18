# The original depth-four Witt read appears after a truncated logarithm

18 December 2026. The public [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/c3a8a4741ea9b063875c8935547df19f3f39c0c7/RATIONAL_ABC.md#how-the-certificate-enters) remains at c3a8a4741ea9b063875c8935547df19f3f39c0c7. This extends the [depth-three exact local basis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/41f600865/sources/heraclitus-original-witt-depth-three-local-normal-form.md) by one named independent jet, and checks it against the released derivative-power identity. No standalone Lean verification or global absolute-shtuka construction is claimed.

## Scope and probe absorption at every depth

The original [M01690, lines 15–37](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M01690.lean#L15-L37) defines w530030 and its coefficient tests, and [M34780, lines 14–37](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L14-L37) supplies the inverse sector change. In adapted coordinates the source is (z1^e z2,z0) plus independent Witt probes scaled by the Teichmüller factor [t]^(e+m+1), where t=(z1)_0 and m+1 is the number of digits. The raw t-order is divided by p^m in the Lean threshold. Weighted homogeneity means one can apply the common factor in the adapted chart.

In fact a **single sector's valuation of every polynomial is unchanged by dropping the scaled probes**, not just its low-order monomial count. Write z1=[t]+V(A) in length m+1, and denote the collapsing probe by η. Over the Laurent field the change in z2 is exactly

    (z1)^(-e) [t]^(e+m+1) η
      = Σ_(k=0)^m (-1)^k binom(e+k−1,k) [t]^(m+1−k) V(A)^k η.

The truncation is exact because the Verschiebung filtration is multiplicative in characteristic p and V^(m+1)=0. Each summand has all coordinates zero modulo t: its positive Teichmüller factor is [t]^(m+1−k). Add this correction to z2 and absorb the spectator's probe into z0. These are invertible t-adic translations in those two Witt vectors, acting as the identity on their residue coordinates. On the completed local coefficient ring this preserves divisibility by every t-power and the first nonzero residue. It does not give a single common coordinate change that removes three sector probes at once, nor does it preserve simultaneous original slot caps.

## A new first independent residue for e=2, m=3, p odd

Let (X,Y,Z,J) be the four collapsing coordinates after the sector adaptation; put h=p³, and α=(2−2^p)/p reduced mod p. Define degree using weights (1,p,p²,p³). Set

    R = X^(p²) Z − (1/4)Y^(2p),
    W = X^(2h)(J + α Z^p) − (1/2)Y^(p²) R^p,
    H = W + Σ_(j=1)^(p−1) (1/j) X^((2p−j)p²) Z^(p−j) R^j.

The polynomial H has weighted degree 3p³ and exact raw t-order **5p³**. Its leading residue is affine in the formerly unread u''=(z1)_3, with coefficient 2 z^(3p³), z=(z2)_0. The p−1 corrections are a truncated logarithm and cannot be replaced just by the first correction: generically W already has order 4p³+p², and after the first correction the order is 4p³+2p². For p=5 the orders are 525, 550 and then 625.

### Proof of the jet identity

By probe absorption compute with the center alone. Write A=(u,u',u'',…) and b=(z2)_1. In the binomial expansion the length-four vectors are

    S0=[t]^2 z2,   S1=2[t] V(A) z2,   S2=V(A)^2 z2.

In characteristic p, S2=V²(F(A²)F²(z2)). Its first two heads are zero; its last two coordinates are denoted L and N. Explicitly

    L = u^(2p) z^(p²),
    N = u^(2p²)b^(p²) + 2u^(p²)(u')^p z^(p³).

Put q=t^(p²), a=2u z^p, B=u^p b^p, D=b^(2p)/(4z^(p²)). The second-index (third) coordinate of S0+S1 is

    T = q M + q²(z2)_2
          − Σ_(j=1)^(p−1) c_j a^(p−j)b^j t^(p²+pj),
    M = 2u^p b^p + 2u' z^(p²) + α u^p z^(p²),
    c_j = binom(p,j)/p mod p = (−1)^(j−1)/j.

Indeed at index one the summands have heads t^(2p)b and t^p a, so their first Witt carry gives the sum displayed. The scalar α is the index-one digit of the Witt integer 2. Direct substitution gives

    X=t² z,   Y=t^p a+t^(2p)b,   Z=L+T,
    E=T−qB−q²D=R/X^(p²),   J=N−Σ c_j L^(p−j)T^j mod q^p.

In the last congruence the missing coordinate from S0+S1 starts at q^p. This follows from factoring out its common [t] and from homogeneity of the Witt coordinates. Addition of S2 then adds exactly the ordinary first tail carry in the length-two segment starting at index two; no lower coordinate of S2 can contribute.

Normalize W by dividing by X^(2h), and work modulo q^p=t^h over the generic residue field. The constant term cancels because

    N+αL^p = u^(p²)(M−B)^p.

For the remaining coefficient of q^j from (T/q)^p, use
u^(p²) a^(p(p−j)) b^(pj) = 2^(1−j) L^(p−j) B^j. It follows that

    W/X^(2h) ≡ L^p [−log(1+T/L) + 2 log(1+q B/(2L))] mod q^p.

Here all logs are truncated at degree p−1; their familiar multiplication rule holds in the nilpotent ideal (q) modulo q^p, because every denominator used before degree p is invertible. As LD=B²/4, the logarithm on the right equals log(1−E/(L+T)). Also (L+T)^p≡L^p mod q^p. Expanding gives exactly the negative of the displayed correction sum for H after normalization.

This proves the order at least 5h. The missing coordinate (S0+S1)_3 contains the fresh term at raw order h, coming from S1, with coefficient 2z^(p³) on u''. The coordinate of S2, the carries from lower coordinates, and every correction term are independent of u''. Hence the coefficient at 5h is nonzero and has announced u''-coefficient. The first two orders follow directly from the logarithm expansion: the associated coefficients after dividing by X^(2h) are respectively −L^(p−1)(M−B) and −(1/2)L^(p−2)(M−B)² at q and q². This is one independent jet, not a full depth-four monomial basis.

### Independent source check: the terminal derivative really sees H

The coefficient of a translation in the last Witt digit of this adapted slot is an ordinary partial derivative with respect to J; it gives X^(2h), since H is linear in J. By [M62172, lines 94–104](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L94-L104), iterating the first level-zero operator h=p³ times gives precisely this level-three operator. The next level-zero iteration kills X^(2h) by characteristic p. Thus the last nonzero iterate on H is exactly at h. Evaluation detects the independent residue at raw order 5h, not at operator iteration count 5h. These are two different reads of the same explicit polynomial; the derivative identity is not an assertion about the higher-Hasse point-count operator.

### Independent ghost replay

Use (z1,z2)=((t,1,2,2),(2,3,4,1)). For each p=3,5,7 and each one-hot probe digit i=0,…,3, the replay below gives raw order 5p³ and the same leading coefficient as the zero probe. The order is checked only through the first nonzero coefficient; truncating at 5p³+1 is harmless because the ghost maps here use only multiplication and division of individual integer coefficients.

~~~js
let cap=Infinity;

const poly=(...v)=>new Map(v),one=poly([0,1n]),zero=poly();
function plus(a,b,s=1n){const c=new Map(a);for(const [k,v] of b){if(k>=cap)continue;const w=(c.get(k)||0n)+s*v;if(w)c.set(k,w);else c.delete(k);}return c;}
function mul(a,b){const c=new Map;for(const [i,x] of a)for(const [j,y] of b){const k=i+j;if(k>=cap)continue;const w=(c.get(k)||0n)+x*y;if(w)c.set(k,w);else c.delete(k);}return c;}
function pow(a,n){let r=one;while(n){if(n%2)r=mul(r,a);n=Math.floor(n/2);if(n)a=mul(a,a);}return r;}
function div(a,d){return new Map([...a].map(([k,c])=>{if(c%d)throw Error('ghost division');return [k,c/d];}));}
function mod(a,p){return new Map([...a].map(([k,c])=>[k,(c%p+p)%p]).filter(([,c])=>c));}
function ghosts(a,j,p){return a.slice(0,j+1).reduce((s,v,i)=>plus(s,pow(v,p**(j-i)),BigInt(p)**BigInt(i)),zero);}
function calc(p,d,eta=0,digit=0){cap=5*p**3+1;
const P=BigInt(p), h=p**3, inv2=BigInt((p+1)/2), alpha=(2n-2n**P)/P;
const A=[poly([1,1n]),one,poly([0,2n]),poly([0,BigInt(d)])], B=[poly([0,2n]),poly([0,3n]),poly([0,4n]),one];
const etaW=Array.from({length:4},(_,i)=>i===digit?poly([6*p**i,BigInt(eta)]):zero);const U=[];for(let j=0;j<4;j++)U.push(div(plus(plus(mul(pow(ghosts(A,j,p),2),ghosts(B,j,p)),ghosts(etaW,j,p)),ghosts(U,j,p),-1n),P**BigInt(j)));
const [x,y,z,u]=U.map(a=>mod(a,P));
const R=mod(plus(mul(pow(x,p**2),z),pow(y,2*p),-(inv2**2n)),P);
const W=mod(plus(mul(pow(x,2*h),plus(u,pow(z,p),alpha)),mul(pow(y,p**2),pow(R,p)),-inv2),P);
const W1=mod(plus(W,mul(mul(pow(x,2*h-p**2),pow(z,p-1)),R)),P);
let H=W;
for(let j=1;j<p;j++){let inv=1;while(inv*j%p!==1)inv++;H=mod(plus(H,mul(mul(pow(x,(2*p-j)*p**2),pow(z,p-j)),pow(R,j)),BigInt(inv)),P);}
const val=q=>q.size?Math.min(...q.keys()):null;
return {p,d,eta,digit,vals:[val(R),val(W),val(W1),val(H)],hc:H.get(5*h)?.toString(),coef:W.get(4*h+p**2)?.toString(),W1samples:[...W1].sort((a,b)=>a[0]-b[0]).slice(0,4).map(([i,v])=>[i,v.toString()])};}
for(const p of [3,5,7])for(let i=0;i<4;i++){
 const a=calc(p,2,1,i),b=calc(p,2,0,i);
 if(a.vals.at(-1)!==5*p**3||a.hc!==b.hc)throw Error(JSON.stringify({a,b}));
}
~~~
