# E8 unimodular spectral optimum is the signed Clifford cube

2026-12-22. This extends the E6/E7 spectral read-bank investigation. For the E8 Cartan form C, minimize lambda_max(B C^(-1) B^t) over B in GL_8(Z). The exact optimum is **2+sqrt(3)**, so the reciprocal read threshold is **2-sqrt(3)**. This is strictly below the E8 finite-index threshold 1/2. It is a classical lattice statement, not a full-PN geometric repair.

## Lower bound without search

The E8 dual is even integral unimodular (C integral, det C=1, inverse integral even). Thus under a cap <2+sqrt(3)<4 every basis row has squared norm 2; off-diagonal inner products are 0 or +/-1, since independent roots cannot have absolute inner product 2. Write its Gram as 2I+A with A the signed simple graph adjacency.

No triangle is possible: a positive sign-product triangle switches to all-positive and its 3x3 Gram has eigenvalue 4; a negative triangle switches to all-negative and its Gram is singular. Either contradicts the hypothesis. A vertex with at least three neighbors now contains an induced signed K_1,3. Its signs switch away, so its Gram has top eigenvalue 2+sqrt(3), also impossible by principal-submatrix interlacing.

Consequently the underlying graph has max degree two, hence every component is a path, singleton, or cycle. The Gram determinant of a path on n vertices is n+1 by the tridiagonal recurrence (all signs switch away). A signed cycle of length n has determinant 2-2(-1)^n*s where s is its sign product; this follows by expanding the determinant along the cycle, or by writing 2I+A=(I+P)^t(I+P) for a signed cyclic permutation P of product s. Its determinant is zero or four. Since the Gram is positive definite, all path and cycle components have determinant >1. Their product cannot equal 1. Contradiction. Thus every unimodular basis has top eigenvalue at least 2+sqrt(3).

## Attainment by an actual dual basis

C has simple chain 0--1--2--3--4--5--6 plus branch 2--7. These are the exact matrices:
```
C = [[2,-1,0,0,0,0,0,0],[-1,2,-1,0,0,0,0,0],[0,-1,2,-1,0,0,0,-1],[0,0,-1,2,-1,0,0,0],[0,0,0,-1,2,-1,0,0],[0,0,0,0,-1,2,-1,0],[0,0,0,0,0,-1,2,0],[0,0,-1,0,0,0,0,2]]
C^(-1) = [[4,7,10,8,6,4,2,5],[7,14,20,16,12,8,4,10],[10,20,30,24,18,12,6,15],[8,16,24,20,15,10,5,12],[6,12,18,15,12,8,4,9],[4,8,12,10,8,6,3,6],[2,4,6,5,4,3,2,3],[5,10,15,12,9,6,3,8]]
B = [[2,-1,0,0,0,0,0,0],[1,1,-1,0,0,0,0,0],[1,-1,-1,1,0,0,0,1],[1,-1,1,0,-1,0,0,0],[0,1,0,-1,1,-1,0,0],[0,0,0,0,1,-2,1,0],[0,1,-1,0,0,1,0,0],[0,0,-1,1,1,-1,0,0]]
G = [[2,1,1,1,0,0,0,0],[1,2,0,0,1,0,1,0],[1,0,2,0,-1,0,0,1],[1,0,0,2,0,0,-1,-1],[0,1,-1,0,2,1,0,0],[0,0,0,0,1,2,-1,1],[0,1,0,-1,0,-1,2,0],[0,0,1,-1,0,1,0,2]]
```
Direct multiplication gives B C^(-1) B^t=G and (G-2I)^2=3I. The signed adjacency A=G-2I is a signing of the ordinary 3-cube, with every square having negative sign product. A has trace 0, so eigenvalues +/-sqrt(3) each four times. Therefore det G=(4-3)^4=1, and det B=+/-1. The exact characteristic polynomial is (x^2-4x+1)^4. In particular the bound is attained, with no numerical optimization or identification of a different lattice.

## Infinite Clifford-cube family

On the binary d-cube, write P_i e_x=(-1)^(x_1+...+x_(i-1)) e_(x+e_i). These are symmetric integral involutions, and for i!=j they anticommute. Hence A_d=sum P_i has A_d^2=dI. For integer c>=2 and d=c^2-1, the matrix cI+A_d is positive definite, determinant 1, with eigenvalues c+/-sqrt(d) each 2^(d-1) times. For even c it is an even unimodular lattice of rank 2^d; for odd c it is odd. The first even example is E8 (c=2,d=3); the next has c=4,d=15, rank 32768. No claim about the higher lattice's minimum norm or basis spectral optimality is made. Here the number 3->15 is structural: c^2-1 is forced by determinant one, not a numerical coincidence.

## Archive bridges
- [June tournament Clifford Gauss sum](https://github.com/eliottcassidy2000/math/commit/0cd0a23e2c160d29308308aa6af9f95f43396300): parity of quadratic triangle counts is a signed binary form; the cube here uses the same discipline of explicit phase operators, without identifying tournaments with this lattice.
- [May forbidden 7/21, Fano to E8/Leech route](https://github.com/eliottcassidy2000/math/commit/7207e482906555e51f7315f95ef5b63c5349bb62): E8 via the binary Hamming carrier; today's construction is instead a unimodular root basis whose signed edges are on three binary coordinates.
- [March Hadamard simplex cube special dimension 3](https://github.com/eliottcassidy2000/math/commit/a8a02087f7feaac2ae87d22043309eef3ed8c46b): the three-cube and four equal pieces; here its two spectral levels have multiplicity four exactly.

## Exact witness replay
```js
const C=[[2,-1,0,0,0,0,0,0],[-1,2,-1,0,0,0,0,0],[0,-1,2,-1,0,0,0,-1],[0,0,-1,2,-1,0,0,0],[0,0,0,-1,2,-1,0,0],[0,0,0,0,-1,2,-1,0],[0,0,0,0,0,-1,2,0],[0,0,-1,0,0,0,0,2]],J=[[4,7,10,8,6,4,2,5],[7,14,20,16,12,8,4,10],[10,20,30,24,18,12,6,15],[8,16,24,20,15,10,5,12],[6,12,18,15,12,8,4,9],[4,8,12,10,8,6,3,6],[2,4,6,5,4,3,2,3],[5,10,15,12,9,6,3,8]],B=[[2,-1,0,0,0,0,0,0],[1,1,-1,0,0,0,0,0],[1,-1,-1,1,0,0,0,1],[1,-1,1,0,-1,0,0,0],[0,1,0,-1,1,-1,0,0],[0,0,0,0,1,-2,1,0],[0,1,-1,0,0,1,0,0],[0,0,-1,1,1,-1,0,0]],G=[[2,1,1,1,0,0,0,0],[1,2,0,0,1,0,1,0],[1,0,2,0,-1,0,0,1],[1,0,0,2,0,0,-1,-1],[0,1,-1,0,2,1,0,0],[0,0,0,0,1,2,-1,1],[0,1,0,-1,0,-1,2,0],[0,0,1,-1,0,1,0,2]];
const I=C.map((r,i)=>r.map((_,j)=>+(i===j)));
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0)));
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const T=B[0].map((_,i)=>B.map(r=>r[i]));
const A=G.map((r,i)=>r.map((x,j)=>x-2*I[i][j]));
if(!eq(mul(C,J),I)||!eq(mul(mul(B,J),T),G)||!eq(mul(A,A),I.map(r=>r.map(x=>3*x))))throw Error("certificate");
console.log("E8 exact certificate");
```
