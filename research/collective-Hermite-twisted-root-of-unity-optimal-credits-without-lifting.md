# Twisted collective Hermite credits without any lifting: the root-of-unity carrier

2026-12-22. Extends [Heraclitus's nontrivial-Frobenius moment ceiling](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ad84fa110e6fba594cf06dd4087f83ff238fa01c/research/heraclitus-project03-twisted-Frobenius-normalized-moment-ceiling.md), and the subsequent short coefficient-band criterion. The high-credit, Frobenius-stable examples can be made by a fixed two-monomial integer polynomial; for these examples even the Hensel correction is unnecessary.

## The exact cyclotomic realization

Let p be odd, p|R, N=R-1, f=ord_N(p). Choose 1≤s<f with P=p^s<N, and r≥1 satisfying r+s≡0 mod f. Put m=p^r. Use the *actual characteristic-zero* polynomial

    G(T)=T^R-T=T(T^N-1).

Its roots X are 0 and the N-th roots of unity, all in the unramified extension of Q_p of degree f. All distinct differences are units, and the reductions are Frobenius-stable. In the notation of the twisted theorem, the inverse Frobenius interpolation on the y_i=x_i^m is X=Y^P exactly, since mP≡1 mod N. With the reduced g_y=T^R-T, barycentric evaluation gives A_j=0 except j=R-P, where A_j=1. Hence the optimal local credit is A=v_p(R-P). This also follows from the short coefficient band, since its first P-1 elementary coefficients vanish.

The stronger assertion is that the literal cyclotomic lifts achieve this maximum without changing a coefficient.

For each nonzero root ζ, multiplication by ζ sends the full root set to itself. Therefore the normalized highest reciprocal jet h_ζ=c_(ζ,m-1)/p^r is ζ^(-(m-1)) h_1. At zero, the reciprocal generating polynomial is (1-Z^N)^(-m); its degree m-1 coefficient is zero because m≢1 mod N (its inverse modulo N is P, with 1<P<N). So h_0=0. For 1≤j≤R-1 the actual global moment is then

    M_j = Σ_i G'(X_i)^(-m) X_i^(mj) h_i
        = N^(-m) h_1 Σ_(ζ^N=1) ζ^(m(j-1)+1).

The root-of-unity power sum is zero except when m(j-1)+1≡0 mod N, i.e. j=R-P. There it equals N, a p-unit. The divided-moment residue formula in Heraclitus's theorem says N_(R-P)=p^(-A) M_(R-P) is a unit on every lift, since A_(R-P)=1. Thus v_p(h_1)=A exactly, and every nonzero root attains this credit, while the zero root has identically zero marked jet. The maximum C*=A is realized by the original integer polynomial, not just by rootwise Hensel correction.

Consequently at chosen integral difference depth t the translated/scaled roots α_i=1+L X_i (v_p(L)=t) realize the optimal ordinary last Smith exponent from the equidistant theorem, namely (Rm-1)t-r-min(t,A), under its odd-p assumptions. Affine transport changes the normalized root differences only by a common p-unit. The global polynomial is literally

    F(T)=(T-1)^R-L^(R-1)(T-1).

Its roots are integral, local units at every chosen p|L, and their heights are at most log(1+|L|), since all cyclotomic conjugates have modulus 1.

## Arbitrary credit, minimal size, and simultaneous primes

For any p odd and integers s,A≥1 set R=p^s+p^A. Then R>P, p|R, and R-P=p^A gives credit A. This is the least possible R>P permitting credit A, by the forced coefficient at j=R-P. The order f of p modulo R-1 exceeds s (otherwise p^f-1<R-1), so r=f-s≥1 is available. The roots of T^R-T are automatically Frobenius-stable. This closes the descent restriction in the earlier affine-line family without choosing cosets, and gives explicit optimal lifts.

For finitely many selected odd primes p with prescribed s_p,A_p≥1, choose R by CRT such that

    R≡p^(s_p)+p^(A_p) (mod p^(A_p+1))

for every selected p, and increase R by a common period if needed so R>p^(s_p)+1. The SAME two-monomial polynomial T^R-T then achieves each prescribed credit A_p at the distinct local multiplicity m_p=p^(ord_(R-1)(p)-s_p). It does not require a coefficient CRT lift at all. For example R=2280 has credits 2 at p=3 and p=5 with s=1 in both, and both residue orders are 1092.

A much smaller shared example is **R=57=3·19**, N=56. Both 3 and 19 have order 6 mod 56; choose s=1 and r=5 in each. At p=3 the credit is v_3(57-3)=3; at p=19 it is v_19(57-19)=1. Thus the actual polynomial F(T)=(T-1)^57-57^56(T-1) has both optimal local charts with t=1, and every root has logarithmic height at most log 58. The total credit-modulus product 3³·19=513 does not divide R-1=56. The 3-adic terminal valuation is literally r+A=8, independently checked below; the 19-adic assertion follows by the moment identity, without expanding the degree 19^5-1 jet.

The carrier is intentionally reducible; its cyclotomic symmetry is essential to the no-lift proof. For an irreducible/full-symmetric Galois carrier one can instead use the previously proved descended CRT procedure preserving these optimized local precision classes, with its explicit coefficient-height cost. This result does not claim the original absolute-shtuka source selects this polynomial, or that the global height inequality has been proved.

## Exact coefficient checks

At X=1,
    
    h_1 = [Z^(m-1)] (( (1+Z)^R-(1+Z) ) / ((R-1)Z))^(-m) / p^r.

Compute the coefficient modulo p^(r+A+1) by ordinary power-series inversion and exponentiation. For p=3,5,7, R≤100, 1≤s<ord with P<R-1 and m≤300, the 23 eligible positive-credit charts all agree with the exact valuation. Includes (p,R,m,A)=(3,6,27,1),(3,12,81,2),(3,57,243,3),(3,81,3,3),(5,25,5,1),(7,49,7,1).

```js
function ord(p,n){let x=1;for(let j=1;j<=n;j++){x=x*p%n;if(x===1)return j}throw Error("ord")}
function val(x,p){let n=0;while(x&&x%p===0n){x/=p;n++}return x?n:Infinity}
function inv(a,M){let b=M,x=1n,y=0n;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("inv");return(x%M+M)%M}
let count=0;
for(let p of [3,5,7])for(let R=p;R<=100;R+=p){let N=R-1,f=ord(p,N);for(let s=1;s<f;s++){let P=p**s;if(P>=R-1)break;let r=f-s,m=p**r;if(m>300)continue;let A=val(BigInt(R-P),BigInt(p));if(A===0)continue;let M=BigInt(p)**BigInt(r+A+1),B=BigInt(N),bi=inv(B,M),Q=[1n],ch=BigInt(R);for(let j=1;j<R;j++){ch=ch*BigInt(R-j)/BigInt(j+1);Q.push(ch*bi%M)}
let U=Array(m).fill(0n);U[0]=1n;for(let i=1;i<m;i++){let x=0n;for(let j=1;j<=Math.min(i,R-1);j++)x+=Q[j]*U[i-j];U[i]=(M-x%M)%M}
let C=Array(m).fill(0n);C[0]=1n;function mul(a,b){let c=Array(m).fill(0n);for(let i=0;i<m;i++)if(a[i])for(let j=0;j<m-i;j++)if(b[j])c[i+j]+=a[i]*b[j];return c.map(x=>x%M)}
let e=m;while(e){if(e&1)C=mul(C,U);e>>=1;if(e)U=mul(U,U)}if(val(C[m-1],BigInt(p))!==r+A)throw Error("valuation");count++;}}
if(count!==23)throw Error("census")
```

Three fresh archives:
- [June self-converse perspective/cyclotomic carrier](https://github.com/eliottcassidy2000/math/blob/651c04b83728bef1bfc5593ea9c71f06374fbc62/07-reflections/sc-perspective-flip-cyclotomic-carriers-s629.md) distinguishes the actual lifted action from a quotient involution: keeping the literal root-of-unity action makes all but one normalized moment vanish identically, not just mod p.
- [August Keller renewal Pell-57 spinor plane](https://github.com/eliottcassidy2000/math/blob/651c04b83728bef1bfc5593ea9c71f06374fbc62/07-reflections/keller-renewal-pell57-spinor-pythagorean-plane-codex-20260816.md) shows how the discriminant 57 identifies an exact multiplicative quadratic carrier, different from the 57-node cyclotomic register here. Both use multiplication to preserve a named invariant; no equality of the two mechanisms.
- [July polygonal/polyhedral Vandermonde truncation](https://github.com/eliottcassidy2000/math/blob/651c04b83728bef1bfc5593ea9c71f06374fbc62/07-reflections/the-vandermonde-truncation-law-polygonal-vs-polyhedral-opus-S317.md) keeps the leading coefficient band rather than the entire triangle. Here the short coefficient criterion and cyclic moment sum eliminate all but one row, while the same number 57 appears there as a polygonal row sum.
