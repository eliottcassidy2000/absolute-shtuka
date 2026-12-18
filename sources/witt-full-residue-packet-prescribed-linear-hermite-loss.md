# A full residue packet can place, but not remove, its two linear bottlenecks

The [local Hermite reciprocal formula](https://github.com/eliottcassidy2000/abstract-structures/blob/35e3d7b6d8da4eeb12f8ad4ddf9bf33b76faf880/abstract-concepts/witt-many-center-hermite-worst-smith-precision.md) turns the linear precision loss of a complete odd-p packet into a reciprocal sum. The worst-case loss is fixed, as in the [full-packet saving theorem](https://github.com/eliottcassidy2000/math/blob/108140402a1dc559c38c67c568b38f7a5a081d4f/research/littlewood-witt-hasse-full-residue-packet-exact-one-digit-saving.md). Here the *marked centers* carrying it can be prescribed.

Let p be odd, u_i congruent to i modulo p for 0≤i<p, and put
```
S_i(u)=Σ_(j≠i) 1/(u_i−u_j).
```
Every S_i belongs to p Z_p. **At least two have valuation exactly 1.** Conversely, fix any two named centers r,s and hold their actual normalized values u_r,u_s at arbitrary specified lifts in Z_p. At each of the other p−2 named centers independently prescribe any target from p Z_p for S_i. There is a **unique** tuple of lifts at the remaining centers attaining those targets. In particular one can kill the linear inverse coefficient exactly at p−2 named centers, leaving the two predetermined centers at valuation exactly 1.

## The conserved residues

Pairing terms gives exact identities
```
Σ_i S_i = 0,
Σ_i u_i S_i = p(p−1)/2.
```
The full residue packet gives S_i=0 modulo p, by summing the inverses of all nonzero field elements. Therefore the first nonzero digits Y_i=S_i/p mod p obey
```
Σ_i Y_i = 0,     Σ_i i Y_i = (p−1)/2 mod p.
```
The second right-hand side is a unit; these identities exclude both zero and one occupied label. If only r,s remain, their digits are opposite and are determined by (r−s)Y_r=(p−1)/2.

In fact these are the only first-digit conditions. The derivative calculation below gives the entire space of changes as the polynomials of degree at most p−3 evaluated on F_p. This is a p−2 dimensional space and is exactly the intersection of the two homogeneous constraints. It follows that every vector of first digits satisfying the two affine constraints occurs.

## The marked tangent map and exact lifting

For h≥1 change the lifts by p^h t_j. The change in S_i divided by p^h, modulo p, is
```
−Σ_(j≠i) (t_i−t_j)/(i−j)^2 = Σ_j (i−j)^(p−3) t_j.
```
For p>3 the equality follows by the vanishing sum of reciprocal squares over F_p^×, with a zero diagonal. For p=3 expand the degree-zero polynomial kernel at every j, including j=i: the original diagonal difference is zero, and the sum of the p diagonal-normalizing kernel weights is zero in the field. The formula therefore holds there as well.

Expanding the kernel gives degree at most p−3 in i, and all binomial coefficients are nonzero modulo p. The moments Σ j^k t_j for 0≤k≤p−3 can be assigned independently (a Vandermonde matrix on the whole field has full row rank). Thus the image has dimension p−2. The kernel is exactly t_j=A+Bj: both sequences lie in the kernel by the same power-sum vanishing, and its dimension is two. Fixing the two anchor lifts eliminates precisely this kernel. Evaluation of a polynomial of degree ≤p−3 on the p−2 nonanchor labels is invertible. Consequently each lifting step solves one invertible linear system on those labels, starting with the automatic agreement modulo p. Completeness of Z_p gives existence and the same one-digit uniqueness at each stage gives uniqueness of the full packet. The all-orders statement concerns p-adic centers; truncating the construction gives ordinary integer centers at any desired finite precision.

## Which local Hasse columns pay

For two reads per center at a_i=b+p^d u_i with d≥1, set D=2d(p−1). Each local constant inverse coefficient has loss D. Its linear coefficient is that constant times −2p^(−d) S_i, so its loss, when nonzero, is D+d−v_p(S_i). For d≥2, at least two centers remain at the worst loss D+d−1, but the other p−2 centers can all be reduced to D for that local inverse column. For d=1 the constant already attains the same worst loss. With arbitrary equal multiplicity m the same linear-coefficient placement applies with 2 replaced by m; no claim is made here about the other inverse coefficients for m>2.

At p=5, fix u_0=0,u_1=1 and kill the other three sums modulo 5^6. One tuple of least positive residue representatives is
```
(0,1,5837,7813,9789) mod 15625.
```
The first digits at 0 and 1 are 3 and 2. At depth d=2 those two centers pay 17 digits, while the other three pay 16 on this local inverse test. This is a statement about named inverse columns in one Hermite comparison, not a new global Smith profile or a cross-prime shtuka gluing. In particular it is compatible with the [lift-independent global two-jet profile](https://github.com/eliottcassidy2000/math/blob/595c6827b576e1b7d884a5c09842e2371ce6cb34/research/riemann-witt-full-wild-packet-two-jet-smith-profile.md).

## The zero-target packet has a closed polynomial form

Hold the two anchors at 0 and 1 for notation. If all other reciprocal sums vanish, the monic root polynomial P has P'' vanishing at those p−2 simple roots. Thus
```
x(x−1) P'' = p(p−1) P.
```
The monic solution is unique by descending coefficients: at every lower degree j<p the diagonal differs from p(p−1). An explicit formula is
```
P(x) = [p!/(2p−2)!] (d/dx)^(p−2) [(x²−x)^(p−1)].
```
To verify it, put X=x²−x and F=X^(p−1), then differentiate X F'=(p−1)X'F a total of p−1 times. The X' terms cancel and X''=2 gives X F^(p)=p(p−1)F^(p−2). This also shows the geometry behind the anchor choice: only the affine normalization of the endpoint pair matters. For arbitrary anchors r,s in Z_p with distinct residues, apply the affine change of variable taking their actual lifts to 0,1 and make the polynomial monic. The Hensel proof above shows it splits into the one root per residue required by the marked packet. Thus the exact cancellation construction has a single root polynomial, not just compatible independently chosen approximate jet readouts.

## Exact modular replay

~~~js
const mod=(x,m)=>(x%m+m)%m;
function inv(x,m){let a=mod(x,m),b=m,u=1n,v=0n;while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}if(a!==1n)throw Error("inverse");return mod(u,m);}
const sum=(u,i,M)=>mod(u.reduce((a,v,j)=>a+(i===j?0n:inv(u[i]-v,M)),0n),M);
function gauss(A,p){for(let i=0;i<A.length;i++){let j=i;while(j<A.length&&!mod(A[j][i],p))j++;if(j===A.length)throw Error("rank");[A[i],A[j]]=[A[j],A[i]];let f=inv(A[i][i],p);A[i]=A[i].map(x=>mod(f*x,p));for(j=0;j<A.length;j++)if(j!==i){const g=A[j][i];A[j]=A[j].map((x,k)=>mod(x-g*A[i][k],p));}}return A.map(r=>r.at(-1));}
function lift(p0,depth,a,b,ar=a,br=b,want=null){
 const p=BigInt(p0), U=Array.from({length:p0},(_,i)=>BigInt(i));U[a]=BigInt(ar);U[b]=BigInt(br);
 const I=U.map((_,i)=>i).filter(i=>i!==a&&i!==b);let pow=p;
 for(let h=1;h<depth;h++){
  const M=pow*p;
  const Q=I.map(i=>{const r=mod((want?BigInt(want[i])*p:0n)-sum(U,i,M),M);if(r%pow)throw Error("prior precision");
   return [...I.map(j=>mod((BigInt(i)-BigInt(j))**(p-3n),p)),r/pow];});
  const dt=gauss(Q,p);I.forEach((i,j)=>{U[i]+=pow*dt[j];});
  for(const i of I)if(mod(sum(U,i,M)-(want?BigInt(want[i])*p:0n),M))throw Error("target");
  pow=M;
 }
 if(!want){
  const q=sum(U,a,p*p)/p,r=sum(U,b,p*p)/p;
  if(mod(q+r,p)||mod(BigInt(a)*q+BigInt(b)*r-(p-1n)/2n,p))throw Error("conservation");
 }
 return U.map(String);
}
let n=0;
for(const p of [3,5,7,11,13,17,19])
 for(let a=0;a<p;a++) for(let b=a+1;b<p;b++){lift(p,6,a,b,a+2*p,b-p);n++;}
for(const p of [3,5,7,11,13])for(let t=0;t<15;t++){
 const v=Array.from({length:p},(_,i)=>(7+i*t+3*t*t*i)%(p**3));
 lift(p,5,0,1,0,1,v);n++;
}
if(n!==549||lift(5,6,0,1).join()!=="0,1,5837,7813,9789")throw Error("replay");
~~~
