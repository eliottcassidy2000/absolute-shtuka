# Unit correction makes the index-two shifted-norm screen exact

For kernel (2ω,1), every bare norm representation in the [shifted-norm test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a6a2b597e1724256d00466d0629035e96773e9c2/sources/three-point-eisenstein-two-sided-shifted-norm-shell-test.md) can be moved to the named lattice by multiplying by a unit. Thus the least feasible multiplier norm at determinant magnitude N is the least Eisenstein norm h for which Nh−6 or Nh+6 is a nonnegative Eisenstein norm. For determinant tN, replace 6 by 6t. This does not select the minimum-height witness among different representations.

## Two residues and one unit

Write O=Z[ω], θ=1+2ω, κ=1−ω, and Λ=Z+2ωZ. Fix α=Δγ and suppose Norm(W)=Norm(α)±6t. The recovery map is u=(W−α)/θ, v=α−κu. Integrality of u means W≡α modulo θ. In O/(2)=F4 we have θ=1. If α=a+bω mod 2, demanding u,v in the scalar F2 forces u=b, and then W≡α+b=bar(α) mod 2. Thus there are just two conditions:
```
W ≡ α      mod θ,
W ≡ bar(α) mod 2.
```
Norm equality gives matching zero/nonzero status in both fields: at 2 use the field norm, and at θ use Norm(z)≡z² in F3. The six units map bijectively to F4^*×F3^*: ω of order three gives the former coordinate and −1 the latter. Therefore any W can be rotated to match both target residues. The recovery map then gives u,v in Λ with bracket ±2t, a basis for t=1.

Even h can be discarded for t=1: even Eisenstein norms are divisible by four, so Nh±6≡2 mod 4. At γ=0 the test reduces to 6t being an Eisenstein norm, equivalent to t being twice an Eisenstein norm by the inert-prime parity criterion. This gives the [determinant repair t=2](https://github.com/eliottcassidy2000/absolute-shtuka/blob/063fe3907ecca1174f813c9c181b67274a93d2bd/sources/weil-eisenstein-kernel-exact-determinant-multiplier.md) in the index-two chart. The old [Eisenstein parity and shifted-grid study](https://github.com/eliottcassidy2000/math/blob/a01e5e93f90446761d8ccfb277ff5048d17bc407/05-knowledge/results/eisenstein_two_grids_13_37_fourth_powers_20261027.md) also separates quadratic values from named congruence classes. Here unit correction proves compatibility in one chart; it does not extend automatically to arbitrary kernel lattices or prove a bounded menu works at every depth.

```js
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d];
const norm=([a,b])=>a*a-a*b+b*b;
const sub=([a,b],[c,d])=>[a-c,b-d];
const units=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]];
function lift(A,W,s){
 for(const e of units){
  let U=mul([-1,-2],sub(mul(e,W),A));
  if(U.some(x=>x%3))continue;
  U=U.map(x=>x/3);
  const V=sub(A,mul([1,-1],U));
  if(U[1]%2||V[1]%2)continue;
  if(U[0]*V[1]-U[1]*V[0]!==2*s)throw Error("bracket");
  return true;
 }
 return false;
}
const B=40, R=new Map();
for(let a=-B;a<=B;a++)for(let b=-B;b<=B;b++){
 const W=[a,b],n=norm(W);
 if(!R.has(n))R.set(n,[]);R.get(n).push(W);
}
let count=0;
for(let a=-15;a<=15;a++)for(let b=-15;b<=15;b++)for(const s of [-1,1]){
 const A=[a,b];
 for(const W of R.get(norm(A)+6*s)??[]){
  if(!lift(A,W,s))throw Error("missing unit correction");
  count++;
 }
}
if(count!==11592)throw Error("check total "+count);
```
