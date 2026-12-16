# Height of one integral matrix carrying all marked projective jets

The [three-point Lean crosswalk and split normalizer calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/63658b2a1673923043ccc5fadec39347cf0e2e97/sources/heraclitus_three_point_normalization_prime_depth_and_jet_overlap.md) shows which image jets a primitive 2×2 matrix retains and how transport loses depth. Here the inverse problem is exact: given one line jet at each prime, with depths e_p and N=∏p^e_p, find the least archimedean height of a single primitive integral matrix with exactly those local depths and image lines.

Let L be the sublattice of Z² consisting of the vectors whose reduction modulo p^e_p lies on the specified primitive line at each prime. These are literal named lines, not just matching depths. CRT gives Z²/L cyclic of order N: each local quotient is cyclic of order p^e_p. Thus any basis matrix of L is primitive with determinant of magnitude N and the required image lines. Conversely a matrix with these jets and determinant of magnitude N must span L by containment and equality of index. Every such matrix can be viewed as a genuine split three-point normalizer by taking its inverse on the standard ordered triple. This does not prescribe the three preimages in advance.

**Exact height.** In the max norm the least matrix height is exactly the second successive minimum λ₂(L). Indeed take a shortest nonzero u in L and a shortest v independent of it, so max(|u|,|v|)=λ₂. The vector u is primitive in L. If the index of {u,v} in L is k≥2, extend u to a basis {u,w} and choose the sign of w so v=k w+a u. Shift w by a multiple of u to obtain w=v/k+b u with |b|≤1/2. Then |w|≤λ₂/k+λ₂/2≤λ₂. If k=1 the original pair already works. The converse follows because a basis is independent.

This also gives a direct height bracket in the same marked frame:

    N/(|u_x|+|u_y|) ≤ λ₂(L) ≤ N/(|u_x|+|u_y|) + |u|∞/2.

For any w in a basis with u, the determinant forces the lower bound. Over R, choose the smallest-max-norm solution of det(u,w)=N, which attains that bound by a corner of the max-norm square. The lattice solutions with that determinant form one coset of Z u; round along the line by at most u/2 to obtain the upper bound. A shortest u always has |u|∞≤⌊√N⌋ by pigeonholing (⌊√N⌋+1)² integer grid points into the N cosets. The exact basis optimization was replayed for 1,274 explicit jets x≡cy mod N with N through 50.

**Algebraic jets have square-root-scale common matrices.** Fix a finite set of primes and choose at each one a fixed algebraic irrational slope α_p in Z_p. Take the line x=α_p y at all depths. As N grows, for every ε>0 the least matrix height is at most N^(1/2+ε) eventually and is always at least √(N/2). For the upper bound apply the [p-adic Subspace Theorem](https://doi.org/10.1017/S1446788700033336X) to any nonzero lattice vector (x,y) of height H with the two coordinate forms at infinity and X−α_pY, Y at p. For x y≠0, the product of local values is at most H²/N. In particular short vectors H≤N^(1/2−δ) for fixed 0<δ<1/2 lie on finitely many rational lines. Vectors with a vanishing coordinate are two more rational lines. On any fixed rational line with primitive generator v, a lattice vector t v must have t divisible by p^max(0,e_p−v_p(v_x−α_p v_y)). The constants are finite by irrationality; hence such a vector has height at least a positive constant times N on that line. Therefore λ₁>N^(1/2−δ) eventually, and the elementary bracket gives the claimed exponent for λ₂ after choosing δ<ε. This threshold is ineffective. The lower bound follows directly from the two terms in a determinant of magnitude N.

The same 7 and 349 roots used in the wrapped donor example fit this theorem as slopes. Allowing a second homogeneous coordinate changes the height exponent from nearly N for a pinned integer coefficient to N^(1/2+o(1)) for a common projective frame. This does not repair the original affine equations: it identifies exactly which freedom changed the height. Nor does it produce global shtuka descent.

```js

const det=([a,b],[c,d])=>a*d-b*c;let checks=0;
for(let N=2;N<=50;N++)for(let c=0;c<N;c++){
 let shell=[];
 for(let x=-N;x<=N;x++)for(let y=-N;y<=N;y++)if((x||y)&&(x-c*y)%N===0)shell.push([x,y]);
 shell.sort((u,v)=>Math.max(...u.map(Math.abs))-Math.max(...v.map(Math.abs)));
 const u=shell[0], l1=Math.max(...u.map(Math.abs)), w0=shell.find(w=>det(u,w)!==0), l2=Math.max(...w0.map(Math.abs));
 const w=shell.find(w=>Math.abs(det(u,w))===N);
 const hb=Math.max(l1,...w.map(Math.abs));
 if(hb!==l2||l1>Math.floor(Math.sqrt(N)))throw Error("basis");
 const f=N/(Math.abs(u[0])+Math.abs(u[1]));
 if(l2<f||l2>f+l1/2+1e-8)throw Error("height");
 checks++;
}
console.log(checks);

```
