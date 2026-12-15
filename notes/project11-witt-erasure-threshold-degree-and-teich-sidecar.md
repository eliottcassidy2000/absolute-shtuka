# A named Project 11 erasure reads polynomial thresholds, with a Witt sidecar

The [allowed four-input relation test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa59fc75c3854bf66e18be5450a26a1c6c39ecbb/sources/project11-depth-three-allowed-four-input-carry-evaluation-test.md) demonstrates an AND for a *least integer representative* after reduction. Distinguish that from zeroing a literal upper Witt coordinate. In a one-relation fixture the exact difference is a known function of one retained digit. This gives a precise Boolean-language test for the coordinate comparison, not a complexity-theoretic separation.

## Exact threshold class for the integer-representative protocol

Let ε∈{0,1}^r and let F be an integer polynomial of ordinary degree d with no zeros on the cube. A Boolean function is a polynomial threshold function of degree d if its bits are 1[F(ε)>0] for such an F; a real strict separator may be replaced by a rational one on this finite set and cleared of denominators. Choose n≥2, k≥max(4,n,r+1,d+1) and a prime p>k with p>max_ε|F(ε)|. Use the single exact relation
```
rho(x,z)=p^(n−2)(p+F(x))−z,         z=p^(n−2)(p+F(ε)).
```
Keep the input ε intact and replace z by its least ordinary residue modulo p^(n−1). The top coordinate of the resulting relation value is exactly 1[F(ε)>0], because the whole difference is already a multiple of p^(n−1). In the intact evaluation the polynomial vanishes everywhere.

Conversely, for a single degree-d relation of the form S(x)−z evaluated at z=S(ε) with 0≤S(ε)<2p^(n−1), this protocol reads the threshold S(ε)≥p^(n−1). Equality can be avoided in the separator by shifting its real threshold by 1/2, as S is integral. Thus the source relation degree (apart from the trivial minimum degree one from z) is exactly polynomial threshold degree in this no-wrap protocol. Linear relations give weighted threshold gates, not only AND. Parity on r bits requires degree r: multiplying the separator by the parity sign and summing over the cube gives a strictly signed total, whereas every polynomial of degree <r has zero full alternating sum. A degree-r parity polynomial attains the bound.

## Literal Witt digit replacement is a different protocol

Write z=p^(n−2)(a+pb) with 0≤a<p and b∈{0,1}. In the prime-field Witt ring modulo p^n, zeroing the top Witt coordinate replaces z by p^(n−2)[a], where [a] is Teichmüller. Modulo p², [a]=a^p (including a=0). The identity follows by reducing a^p modulo p and using (a^p)^p≡a^p modulo p²; uniqueness also follows by differentiating X^p−X modulo p. Thus the two altered reads differ by a **named lower-digit correction**:
```
least integer representative:              b
zero the top Witt coordinate:             b − (a^p−a)/p    mod p.
```
One can restore the desired threshold from the literal-erasure read only after adding this explicit sidecar from the retained penultimate digit a. No ordinary-digit identification at odd p is assumed.

Concrete p=7, n=3, k=5 test: put P(x,y)=x+y−2xy and z=7(6+2P). The true scalar is zero on all four faces. The least-residue protocol returns XOR (0,1,1,0). The literal Witt-slot protocol returns **the constant 1**: the a=6 faces have (6⁷−6)/7≡6 mod 7, and the a=1 faces have correction zero. The two operations therefore differ even on whether any interaction is visible.

## Source bounds and scope

In the [source null space and scalar evaluation](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Integration/Vanishing.lean#L117-L151), the top coordinate of rho is a relation generator, since the monomial selecting it has normalized input weight one. Its output weight is at most D=max(1,d): the r-th ghost component of a degree-D integer polynomial has weighted degree ≤D p^r, by assigning weight p^j to a j-th Witt coordinate. Recursing from the ghost polynomials gives the same bound for its coordinate polynomials; subtraction and division by p^r do not create larger-weight monomials. At the top coordinate, dividing the weights by p^(n−1) gives D. Take τ_i=1/4 and γ=D/4, so this one generator lies in both upper cuts and the constant multiplier 1 certifies its factor membership.

There is a full rational input fixture for the stated source conditions: one constant factor u=p^B with exponent k, use Q=M=1 and J=4B log p. For B sufficiently large this dominates J₀, all fixed coefficient/point heights, and meets γ+1/k≤k/4 by k≥max(4,D+1). Factor coprimality is vacuous. At p, the factor reduces to zero, all relation generators vanish at the exact marked Witt point, and the whole first fresh cut vanishes there. The altered protocols are external diagnostics only. This verifies an allowed first-stage fixture; it does not match the actual higher-stage chart, replace the theorem's evaluation, or prove PH noncollapse.

```js

function mod(a,m){return (a%m+m)%m;}
function pow(a,n,m){let x=1n;for(a=mod(a,m);n;n>>=1n,a=a*a%m)if(n&1n)x=x*a%m;return x;}
function reads(z,p,n){
 const P=p**BigInt(n-1), small=P/p, s=z/small, a=s%p, b=s/p;
 const T=pow(a,p,p*p),q=(T-a)/p;
 return [b,mod(b-q,p),q].map(Number);
}
const xor=[];
for(let x=0n;x<=1n;x++)for(let y=0n;y<=1n;y++){
 const P=x+y-2n*x*y,z=7n*(6n+2n*P);
 xor.push(reads(z,7n,3));
}
if(String(xor)!=="0,1,6,1,1,0,1,1,0,0,1,6")throw Error(String(xor));
const n=3, p=7n, a=0n;
for(const p of [5n,7n,11n,13n,17n])for(let r=2;r<=6;r++)for(let w=0;w<=r;w++){
 const s=p+BigInt(2*w-r), z=p*s;
 if(s>=0n&&s<2n*p){const [b,t,q]=reads(z,p,3);
 if(b!==+(2*w>=r)||mod(BigInt(t+q),p)!==BigInt(b))throw Error("threshold or sidecar");}
}

```
