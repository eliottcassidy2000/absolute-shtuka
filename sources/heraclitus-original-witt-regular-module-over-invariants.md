# The local Witt Hasse module is regular over its invariant ring

The released [M62172 shift/terminal coefficient identities](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-13/src/P/M62172.lean#L39-L104), mapped in the [unchanged reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/c3a8a4741ea9b063875c8935547df19f3f39c0c7/Edition/P/CoordinateModels/W/WittExponentialCoefficientIdentities.lean#L46-L119), give the [truncated digit presentation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/54299eed26779fa29737ac1fda2b7b631445f100/sources/heraclitus-original-witt-frobenius-kernel-operator-digits.md). The [terminal-omission argument](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-13/src/P/M82888.lean#L51-L121) and its [multidigit allowance](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d582a7182305138f5cb4e2381984c23292ce1bb3/sources/heraclitus-original-witt-terminal-omission-sharp-multidigit-elimination.md) give one surviving maximal derivative. Here is a stronger module statement that computes the intermediate kernels, not just the last surviving cost.

Work over a field K of characteristic p, with Witt slots of depths d_l (drop terminal coordinates first when using the terminal-free sector). As in the source, the shift on polynomial spaces may be read after passing to an infinite extension; all polynomial identities over the given field then descend by faithful scalar extension. Put q=p^k, B=K[x], A=K[x_i^q], M=(q−1,…,q−1), and H the box distribution algebra. Extra unshifted variables may be included in A as coefficients. Then

    A ⊗_K H → B,   D ↦ D(x^M)

is an isomorphism of A⊗H-modules. This uses the chosen Witt coordinates and not an asserted canonical comparison across charts or primes.

## Proof by two triangular changes of basis

The maps D_I are A-linear for I in the box: by Frobenius any nonconstant eta-term from a factor of A vanishes modulo eta_i^q. Apply every D_J to the ordinary A-basis x^E (E in the box). The resulting square matrix over B has determinant 1 when rows and columns use a common order refining Witt weight: entries are zero if wt(J)>wt(E), and if weights coincide the entries are constants given by evaluation at x=0, namely δ_(J,E).

Now use candidate columns D_I(x^M), indexed by their complement E=M−I, and apply the same D_J. Weighted homogeneity of Witt addition again forces zeros for wt(J)>wt(E). At equal weight all entries are constants, so compute the coefficient of x^J eta^I in (x+_W eta)^M. No term has ordinary total degree below |M|, because every Witt sum coordinate has zero constant and its ordinary linear part is x_i+eta_i. Therefore the entry vanishes for |J|<|E|. When equality also holds, only the linear part contributes: within that sub-block the matrix is diagonal with entry ∏_i binom(q−1,I_i), a unit by Lucas. Order by increasing Witt weight, breaking ties by decreasing ordinary degree. The candidate matrix is triangular and has unit determinant. The A-coordinate change from the ordinary basis to the candidates therefore has unit determinant as well, so it is invertible over A. Associativity of translations makes this map H-linear.

## Intermediate ranks and a normalized trace

Use the original digit presentation g_(l,j)=D_(p^j e_(l,0)), with g_(l,j)^(h_l)=0, h_l=p^d_l. For any thresholds 1≤b_(l,j)≤h_l, the joint kernel of the powers g_(l,j)^b_(l,j) is A-free of rank ∏ b_(l,j): in the regular monomial basis retain exactly the exponents a_(l,j)≥h_l−b_(l,j). Simultaneous image conditions are computed by the same box filter. In particular the full kernel is the rank-one socle. The operator D_M itself is the ordinary A-linear coefficient of x^M in the box basis (all other box monomials have lower Witt weight); the pairing (f,g)↦D_M(fg) is perfect over A, since in that box basis the only exponent pair contributing to x^M modulo each coordinate q is E and M−E. This is a coefficient trace, not the field trace of a purely inseparable extension.

The binary test uses the original depth-two law modulo two, q=4, and the fiber at x_0^4=x_1^4=0. The orbit of x_0³x_1³ under the sixteen digit monomials is a basis, and exhaustive checks of all 65,536 binary inputs give kernel dimension a·b for each of the sixteen threshold pairs 1≤a,b≤4. The calculation verifies a local algebra consequence, not the availability of new budgets in the released proof or any global shtuka descent.

```js
// On the fiber x0^4=x1^4=0, [x0,x1]+[u,v]=[x0+u,x1+v+x0*u].
const e=(a,b,c,d)=>a+4*b+16*c+64*d;
function mul(A,B){let C=new Set();for(let a of A)for(let b of B){
 let s=0,ok=true;for(let i=0;i<4;i++){let x=(a>>(2*i)&3)+(b>>(2*i)&3);if(x>=4){ok=false;break;}s+=x<<(2*i);}
 if(ok){if(C.has(s))C.delete(s);else C.add(s);}
}return C;}
const x=new Set([e(1,0,0,0),e(0,0,1,0)]),y=new Set([e(0,1,0,0),e(0,0,0,1),e(1,0,1,0)]);
function op(u,v){return Array.from({length:16},(_,a)=>{
 let T=new Set([0]);for(let j=0;j<(a&3);j++)T=mul(T,x);for(let j=0;j<(a>>2);j++)T=mul(T,y);
 let m=0;for(let s of T)if(s>>4===u+4*v)m^=1<<(s&15);return m;
 });}
function app(A,m){let z=0;for(let i=0;i<16;i++)if(m>>i&1)z^=A[i];return z;}
const G=[op(1,0),op(2,0)], F=(a,b,m)=>{for(let i=0;i<a;i++)m=app(G[0],m);for(let i=0;i<b;i++)m=app(G[1],m);return m;};
const orbit=Array.from({length:16},(_,i)=>F(i&3,i>>2,1<<15));
if(new Set(orbit.reduce((A,v)=>A.concat(A.map(x=>x^v)),[0])).size!==65536)throw Error('not a basis');
for(let a=1;a<=4;a++)for(let b=1;b<=4;b++){
 let n=0;for(let m=0;m<65536;m++)if(F(a,0,m)===0&&F(0,b,m)===0)n++;
 if(n!==2**(a*b))throw Error('kernel');
}
console.log(orbit);
```
