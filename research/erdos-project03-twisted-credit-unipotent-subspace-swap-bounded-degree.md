# Optimal twisted collective Hermite credit at arbitrary odd p, with exact small splitting degree

Dec. 22, 2026. Generalizes [Heraclitus's descended ternary line construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3a4f0f745a4d79440cfe8e075076501eea692044/research/heraclitus-project03-descended-arbitrary-twisted-credit-trace-zero-fibers.md) and complements [Euler's sparse Frobenius-stable polynomial](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9cbb9ba8f761de85c12f175d56e0ea8e830b6f18/research/euler-project03-frobenius-stable-optimal-credit-sparse-polynomials.md), which does not bound the splitting degree. The key is an invariant additive subspace with one unipotent Frobenius block, then a two-fiber swap.

## Theorem

Fix any odd prime p and inverse Frobenius offset s≥1, and require credit A≥s. Set P=p^s, R=P+p^A (the minimum possible R>P for credit A). There is an explicit monic squarefree g in F_p[T] of degree R whose first P−1 nonleading coefficients vanish, and whose **exact** splitting field degree is O_(p,s)(A). In particular the arbitrarily large credit family for every p and every fixed s can be selected in bounded linear growth residue degree, without recruiting individual Frobenius orbits.

For A>s, take L the least p-power ≥A. Write F=T↦T^p for Frobenius as an F_p-linear endomorphism and let

    U=ker((F-I)^A), V=ker((F-I)^s) inside F_(p^L).

Write L_j(T)=sum_(i=0)^j (-1)^(j-i) binom(j,i) T^(p^i), the monic linearized polynomial expressing (F-I)^j. Define

    W(T)=(T^P+L_s(T))/2,
    g(T) = [L_A(T)/L_s(T)] W(T)(W(T)-1).

All divisions are over F_p, exact (not rational root polynomials). Define Q(Z)=(Z^s+(Z-1)^s)/2, and J the multiplicative order of Z in the finite unit group (F_p[Z]/Q)^*. Then the exact splitting degree is

    f=lcm(L,J).

Write s=p^a s0, p not dividing s0, and D=ord_(2s0)(p). Since J | p^a(p^D−1), and the p-part is already absorbed by L, we have f | L(p^D−1). Hence f< p A (p^D−1) for A>s (a bound with fixed p,s, no claim that this construction is universally degree-minimal). At s=1, J=ord_p(2), so f=L ord_p(2). For p=3,A=3 this constructs the degree-30 stable chart in residue degree SIX, whereas the previous line selection used 18. For p=3,s=2,A=3, f=24, R=36. The r used for multiplicity can be exactly f-s, giving p^r controlled by this bound.

At A=s use instead

    g(T)=(T^P-T-1)(T^P+T),   f=2ps.

This covers the diagonal case with residue degree explicit as well. A<s is not treated by the bounded-residue-degree theorem (Euler's sparse construction covers degree and existence there).

## Proof of the invariant subspace swap

Frobenius F on the L-dimensional F_p space F_(p^L) satisfies (F-I)^L=F^L-I=0 because L is a p-power. Its fixed subspace is exactly F_p, dimension 1. Thus its nilpotent N=F-I has only one Jordan block of length L. Consequently ker N^j has dimension j for each j≤L, with literal nested marks. The monic linearized L_j has degree p^j, nonzero linear coefficient, and exactly those p^j distinct roots. In particular L_s divides L_A, and U contains V containing F_p. All of these root sets are Frobenius stable.

W is likewise additive and separable (linear coefficient (-1)^s/2), with p^s roots forming an F_p vector space V' of dimension s. But on F_(p^L) the operator W=Q(F) is invertible: Q(1)=1/2 and F-I is nilpotent. Therefore V' intersects F_(p^L) only at 0. Also for c∈F_p the single solution of W(x)=c in F_(p^L) is x=2c, as F is the identity on F_p. Both fibers W=0 and W=1 are entire disjoint affine translates of V', each intersects U in exactly one element of V. Remove V from U and insert the two fibers. The resulting union is disjoint, Frobenius stable, and has exactly p^A-P+2P=R distinct roots, described by g as above.

The first P−1 coefficients cancel by a short reciprocal identity. Let u be the normalized nonleading part L_s(T)/T^P-1 at infinity; its first possible exponent of T^-1 is Δ=P-p^(s-1)>P/2. Since A>s, L_A normalized has no terms below exponent P. Modulo T^-P, the normalized W and W-1 both equal 1+u/2. Thus the normalized g obeys

    g(T)/T^R ≡ (1+u/2)^2/(1+u) ≡ 1 (mod T^-P),

since u^2 has order >P. This is why *two* opposite affine repairs can be replaced by two half-coefficient kernels for every odd prime. Root distinctness and the missing entire band are exact.

## Exact splitting degree

The Frobenius action on V' satisfies Q(F)=0, and its minimal polynomial must be Q: any smaller-degree annihilator would give a nonzero linearized polynomial of degree less than p^s vanishing at all p^s elements of V', impossible. Thus the order of F on V' is exactly J. As W=0 is included in g, f must be a multiple of J. Also U\V contains a vector of full nilpotent depth A, with Frobenius orbit length exactly L (F^(p^k)-I=(F-I)^(p^k)). Therefore f is also a multiple of L. Both fibers lie in F_(p^J), since they are translates by 0 or 2; U lies in F_(p^L). This proves equality.

For the bound, Q=(Z^s0+(Z-1)^s0)^(p^a)/2 in F_p. Its distinct roots have form Z=1/(1-ζ), ζ^s0=-1, with ζ in F_(p^D), ζ≠1. (All are nonzero; 0 is not a root.) The underlying s0-degree polynomial is separable by that Möbius parametrization. Hence Q divides (Z^(p^D−1)-1)^(p^a), so J divides p^a(p^D−1). The p^a factor divides L.

For A=s, the first fiber T^P−T=1 lies in F_(P^p) by trace-zero solvability, contains no F_P point, and its differences span F_P. The second fiber T^P+T=0 lies in F_(P²) and also has differences containing a scalar multiple of F_P; the two full fields intersect in F_P. Thus the fibers are disjoint. Their splitting fields cannot be smaller than degrees sp and 2s respectively: containing a whole fiber means containing its difference space, hence F_P; the trace equation for the first needs extension degree divisible by p, and a nonzero anti-invariant in the second needs even degree. Again the complementary coefficient at offset P−1 cancels, all shorter offsets are zero, and f=2ps.

## Exact credit and compatible characteristic-zero carrier

Apply [the twisted normalized-moment theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ad84fa110e6fba594cf06dd4087f83ff238fa01c/research/heraclitus-project03-twisted-Frobenius-normalized-moment-ceiling.md) at r=f-s≥1 and m=p^r. The inverse-Frobenius polynomial on the nodes y is y^P. All earlier barycentric moments vanish up to index R−P, where the moment is exactly 1 by Lagrange interpolation. The remaining P−1 moments are complete homogeneous symmetric polynomials in the stable roots, and vanish because the first P−1 elementary coefficients vanish. Thus the sole nonzero marked moment is j=R−P=p^A, giving exact optimal top-jet normalized credit A. The forced moment at R−P also proves that no smaller R>P can have credit ≥A.

Frobenius-stability gives the descended normalized Hensel chart with the same credit. A monic integer polynomial G whose compatible lifted roots realize this credit is obtained by CRT modulo p^A and an irreducible degree-R polynomial modulo 2, centering nonleading coefficients. It is irreducible over Q, |g_j|≤p^A, and root logarithmic height ≤log(1+R p^(2A))/(2R) by the standard Mahler coefficient bound. The affine cluster 1+p^t X_i retains the actual pair-difference depth. This concerns the optimal **terminal normalized jet** credit, not automatically the last ordinary Smith exponent, because lower jets can dominate under twisted Frobenius. Nor is this a source-selected global absolute shtuka.

## Exact replay

32 polynomial fixtures for p=3,5,7,11, s≤3, s≤A≤s+2 with p^A≤5000. All verify degree, exact nested polynomial quotient, squarefreeness and the empty top band. The 25 fixtures of degree ≤700 additionally verify the claimed splitting field by direct modular Frobenius powers. The abstract proof establishes the exact minimal splitting degree of the construction.

```js
function make(p,s,A){
 const mod=x=>(x%p+p)%p,inv=x=>{for(let i=1;i<p;i++)if(mod(x*i)===1)return i;throw Error("zero")};
 const trim=a=>{while(a.length>1&&!a.at(-1))a.pop();return a};
 function add(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+(b[i]||0))))}
 function mul(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<b.length;j++)if(b[j])c[i+j]=mod(c[i+j]+a[i]*b[j]);return trim(c)}
 function div(a,b){a=a.slice();let q=Array(Math.max(1,a.length-b.length+1)).fill(0),z=inv(b.at(-1));while(a.length>=b.length&&!(a.length===1&&!a[0])){let k=a.length-b.length,t=mod(a.at(-1)*z);q[k]=t;for(let i=0;i<b.length;i++)a[k+i]=mod(a[k+i]-t*b[i]);trim(a)}return [trim(q),a]}
 function gcd(a,b){while(b.length>1||b[0]){[a,b]=[b,div(a,b)[1]]}return a.map(x=>mod(x*inv(a.at(-1))))}
 function pow(a,n,g){let b=[1];while(n>0){if(n%2)b=div(mul(b,a),g)[1];n=Math.floor(n/2);if(n)a=div(mul(a,a),g)[1]}return b}
 function lin(c){let a=Array(p**(c.length-1)+1).fill(0);for(let i=0;i<c.length;i++)a[p**i]=c[i];return trim(a)}
 function op(k){let v=[1];for(let i=0;i<k;i++)v=mul(v,[p-1,1]);return v}
 const P=p**s,R=P+p**A;let f,g,L=1,J=1;
 if(A===s){let u=Array(P+1).fill(0);u[P]=1;u[1]=p-1;u[0]=p-1;let v=Array(P+1).fill(0);v[P]=1;v[1]=1;g=mul(u,v);f=2*p*s}
 else{while(L<A)L*=p;let u=lin(op(A)),v=lin(op(s)),Q=op(s);Q[s]=mod(Q[s]+1);Q=Q.map(x=>mod(x*inv(2)));let W=lin(Q);
 let [ratio,rem]=div(u,v);if(rem.length!==1||rem[0])throw Error("not nested");let W1=W.slice();W1[0]=mod(W1[0]-1);g=mul(ratio,mul(W,W1));let x=div([0,1],Q)[1],z=x;
 while(z.length!==1||z[0]!==1){z=div(mul(z,[0,1]),Q)[1];J++;if(J>p**s*10)throw Error("order")};const igcd=(a,b)=>b?igcd(b,a%b):a;f=L*J/igcd(L,J)
 }
 if(g.length!==R+1||g[R]!==1||g.slice(R-P+1,R).some(Boolean))throw Error("top band");const der=g.slice(1).map((x,i)=>mod(x*(i+1)));if(gcd(g,trim(der)).length!==1)throw Error("not squarefree");
 let split=null;if(R<=700){let x=[0,1];for(let i=0;i<f;i++)x=pow(x,p,g);split=x.length===2&&x[0]===0&&x[1]===1;if(!split)throw Error("split")};
 return {p,s,A,R,f,L,J,split,nonzero:g.filter(Boolean).length}
}
for(let p of [3,5,7,11])for(let s=1;s<=3;s++)for(let A=s;A<=s+2;A++)if(p**A<=5000)console.log(make(p,s,A));
```

## Three archival routes

- [October THM-4804 tournament carousel as Frobenius on a normal basis](https://github.com/eliottcassidy2000/math/commit/993de01394dea261c50d4bd9c992f8bfd1325ecc) makes the marked permutation action rather than just the field size intrinsic. Here the single unipotent block determines exact kernel depths and field splitting degree; no normal-basis theorem is needed in the proof.
- [July THM-2022 p-dilated noncancellation face](https://github.com/eliottcassidy2000/math/commit/4e15d3c5d489c05b8f13eaf27b637d335b6c8056) separates genuine Frobenius powers from cancellation within a graded face. Here the coefficient band survives multiplication precisely via the reciprocal half-kernel identity, and the one binding moment is forced.
- [Unipotent Frobenius visibility logarithmic phase](https://github.com/eliottcassidy2000/math/commit/e9dea22dd88cab2b8b36926f67c36b21d03a2192) keeps the largest unipotent chain rather than just the aggregate size. In our explicit vector space the p-power length of that chain is exactly the field extension needed by a marked root.

The residue chart and its optimal credit are completely explicit. Optimizing the residue degree over all possible polynomials, handling A<s with a similarly small degree, and transporting these local credits into the original global height lemmas remain separate problems.
