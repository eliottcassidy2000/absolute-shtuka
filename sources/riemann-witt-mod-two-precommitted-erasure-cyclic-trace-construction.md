# Cyclic trace projections for precommitted top-rank erasures modulo 2

The [precommitted erasure test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20262eb2906bfe113a5d1eb5be90fc1023ebd115/sources/heraclitus-witt-precommitted-erasure-rank-parity-obstruction.md) asks whether deleting named terms from a fixed coefficient matrix leaves an invertible top basis. Over F₂ it is equivalent to having no short directed cycles in a projection. Here is a constructive family for that parity test, and a sharp answer for two erasures **over F₂**.

For k≥2 let n=2^k−1, let S be the cyclic shift matrix on n names over F₂, and put
```
P = S + S² + S⁴ + ... + S^(2^(k−1)).
```
In characteristic two the summands commute and square by doubling their exponents, so P²=P using S^n=I. Over F_(2^k) the cyclic shift diagonalizes at the nonzero field elements z. The corresponding eigenvalue of P is the field trace Tr(z), which is 0 or 1. The trace is not identically zero (its polynomial degree is 2^(k−1)<2^k) and is F₂-linear, hence P has rank exactly 2^(k−1).

The directed support steps are the powers of two through 2^(k−1). A directed cycle gives a nonempty sum of such steps divisible by n. If two equal steps occur, replace them by the next power of two; at the largest step the replacement is 1, since 2^k≡1 mod n. Each replacement preserves the residue and reduces the number of steps, never making the list empty. At the end the list has all distinct steps. A positive distinct-step sum divisible by n must contain all k steps, since their total is n. Thus the shortest cycle has length k; using each step once realizes a simple k-cycle (partial sums are strictly increasing and below n).

Consequently P passes the parity test for k−1 erasures. To obtain a literal precommitted bank over F₂, take an inclusion C of the image of P and a coordinate map A equal to projection P followed by coordinates on its image; then AC=I and CA=P. Block sums preserve the guarantee, so every rank divisible by 2^(k−1) admits such a bank with k−1 tolerable erasures. In particular for **two erasures** choose k=3: exactly the ranks divisible by 4 can pass, since the necessary power-of-two obstruction already forces this divisibility. The rank-four example uses seven names and the directed steps 1,2,4 mod 7. The support triangles are a literal seven-label orientation, not a claim identifying the underlying lattice with a tournament invariant.

For three erasures this construction works at ranks divisible by 8, whereas the necessary characteristic-polynomial bound only forces divisibility by 4. This note leaves that gap open. The construction so far is only over F₂; the integral two-erasure lift appears below. No common frame for the Lean source is claimed.

## Seven names are necessary in rank four

There is a dual redundancy obstruction as well as the girth obstruction. Write Q=I−P, the complementary projection of rank h=n−r, and factor Q=UV with U of size n×h and V of size h×n. Erasure protection through size f says every principal submatrix Q[J,J]=U[J,*]V[*,J] of size at most f is invertible. Thus every ≤f rows of U and every ≤f columns of V are linearly independent. In particular each transposed factor gives a binary parity-check matrix with redundancy h and no nonzero kernel word of weight at most f.

For f=2 the rows of U must be distinct nonzero vectors, hence n≤2^h−1. At rank four, n=4,5,6 would have h=0,1,2 and violate this bound. The Paley(7) construction therefore uses the **minimum possible number of named directions**. More generally the two parity-check codes obey the ordinary sphere-packing constraint sum_(j=0)^floor(f/2) binom(n,j)≤2^(n−r), by disjointness of radius-floor(f/2) balls around their codewords. For the seven-name example the f=2 bound is tight: the two codes are binary length-seven Hamming codes up to coordinate order. This is a dual coding interpretation of the same precommitment test, distinct from the fresh-recombination line-cover problem.

An integral projection cannot have exactly the loopless Paley support without creating extra even entries: if all off-diagonal products P_ij P_ji were zero, the diagonal of P²=P would force each P_ii to be 0 or 1, whereas single-erasure unimodularity forces 0 or 2. Positive rank needs some diagonal 2 and hence some nonzero reciprocal pairs. Thus simply lifting the 0/1 adjacency pattern cannot solve the integral problem.

## An integral rank-four lift: two erasures are sharp over ℤ as well

The extra even entries can be supplied. Take the seven rows u_i of U and seven columns v_i of V (listed as row triples) as follows:
```
U rows: [[1,1,1],[0,1,1],[0,0,1],[1,0,0],[0,1,0],[1,0,1],[1,1,0]]
V cols: [[-1,0,0],[0,1,0],[0,0,1],[1,0,-1],[1,-1,-1],[1,-1,0],[0,1,1]]
```
Then VU=I₃, so Q=UV is an integral rank-three projection, and P=I−Q is an integral rank-four projection lifting the Paley projection modulo 2. The one-element principal minors of Q, in index order, are [-1,1,1,1,-1,1,1]. The two-element principal minors, in lexicographic order, are [-1,-1,-1,1,-1,1,1,1,1,1,-1,1,-1,1,1,-1,1,1,-1,-1,1]. All are ±1, as required for deletion with fixed coefficients. Factoring P through an integer basis of its free image gives C,A with CA=P and AC=I₄, and hence a bona fide precommitted top bank on seven names. This is optimal in name count by the binary lower bound above. Taking direct sums proves **every positive rank divisible by four** admits two-erasure protection over ℤ; the parity obstruction proves necessity. No particular source witness is being assigned this bank.

```js
const U=[[1,1,1],[0,1,1],[0,0,1],[1,0,0],[0,1,0],[1,0,1],[1,1,0]];
const V=[[-1,0,0],[0,1,0],[0,0,1],[1,0,-1],[1,-1,-1],[1,-1,0],[0,1,1]]; // V's columns, each written as a row triple
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const Q=U.map(u=>V.map(v=>dot(u,v)));
for(let i=0;i<3;i++)for(let j=0;j<3;j++)
 if(V.reduce((s,v,k)=>s+v[i]*U[k][j],0)!==+(i===j))throw Error("not a projection");
for(let i=0;i<7;i++){
 if(Math.abs(Q[i][i])!==1)throw Error("single deletion");
 for(let j=i+1;j<7;j++)
  if(Math.abs(Q[i][i]*Q[j][j]-Q[i][j]*Q[j][i])!==1)throw Error("double deletion");
}
```

## Three erasures: the binary half-space bound cannot be met with equality

Let h=n−r be the complementary rank. For three-erasure protection, the rows of U and columns of V in Q=UV are sets of n distinct nonzero vectors with no dependent triple. Either set S in F₂^h is sum-free: for a∈S, S and S+a are disjoint. Thus n≤2^(h−1). If equality holds they partition the whole space. For any x,y∈S, S+x and S+y both equal the complement of S, so x+y stabilizes S under translation. Its stabilizer contains S+a, hence has size at least 2^(h−1); it is proper, so S is a coset of an index-two subgroup.

Apply this to both factors. The rows of U are an affine hyperplane not through zero, so there is a nonzero vector w with Uw the all-ones vector. The columns of V also form an affine hyperplane, whose sum is zero for h≥3. This gives VUw=0, contradicting VU=I_h. Consequently **n<2^(h−1)** when h≥3. In rank four it rules out eight names even modulo 2, and the simpler half-space bound rules out fewer. This is stricter than applying the binary code distance bound to one factor at a time: the two parity-check systems also have to multiply to the identity. Existence for rank four on nine or more names, and integral protection against three erasures, are not settled by this argument.
