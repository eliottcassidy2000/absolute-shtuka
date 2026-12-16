# One principal digit at five: the cheapest determinant can use a nonminimal reserve

The [reserve-circuit realization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/36b9284a49ac5e321431ef601b52c6567fe9358a/sources/two-anchor-prime-reserve-circuits-realization.md) identifies inclusion-minimal feasible supports. At the ternary digit, the [weighted optimum is also attained on a minimal support](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8bb3ea7a5a5afaecaf150d978a10d7e487fff828/sources/two-anchor-reserve-ternary-matroid-realization.md): every nonzero exponent residue costs just one prime factor. This implication already fails at five. Multiplicities in the determinant cannot be reconstructed from the support problem.

Consider the following column matrix and target over F₅:
\[
C=\begin{pmatrix}2&4&0&0\\1&3&1&0\\2&2&0&1\end{pmatrix},
\qquad t=(1,0,0)^{\mathsf T}.
\]
The matrix has rank three, annihilates \((1,2,3,4)\), and takes \((1,1,1,1)\) to \(t\). Thus the full affine solution set is \(x=(1,1,1,1)+k(1,2,3,4)\) for \(k\in\mathbb F_5\). At \(k=0\) the four-coordinate lift \((1,1,1,1)\) has total absolute exponent 4. For each \(k\ne0\), the residues are \(0,2,3,4\) in some order, with minimum absolute exponents \(0,2,2,1\), summing to 5. In particular each three-prime support is feasible and minimal, no pair is feasible, and comparable prime weights make the full support cheaper than every minimal support.

## Literal primes

Take \(D=1705=5\cdot11\cdot31\) and \(N=5\), so the modulus is 8525. Use fifth roots 6 mod 25, 3 mod 11, and 2 mod 31. The following primes, verified by trial division up to their square roots, have the corresponding CRT columns:
\[
\begin{array}{r|rrr}
q&\bmod25&\bmod11&\bmod31\\\hline
232411&11&3&4\\
113371&21&5&4\\
65101&1&3&1\\
219451&1&1&2
\end{array}
\]
The target multiplier \(\tau=1706=1+D\) maps to the root-enumeration vector \((1,0,0)\). Every reserve residue and the target have odd order, so changing the overall sign cannot create a further solution. An exponent representative of a given residue minimizes its determinant contribution only when its absolute value is least; this rep is unique in \(\{-2,-1,0,1,2\}\). The five products, in affine parameter order, are
\[
376429699163405181031,\quad
45196517551660402543886461,\quad
50237294453443467744600571,\quad
143858577797211622876559851,\quad
23139417667352534631866971.
\]
The four-reserve solution is therefore the unique determinant optimum in the named reserve. Its primitive frame has \(a=376429699163405181031\), \(d=1\) and \(c=220779882207275766\); direct reduction gives \(a\equiv1706\bmod8525\). The best inclusion-minimal reserve costs over 61,000 times as much. This does not optimize over arbitrary unnamed primes.

The coefficient phenomenon is not specific to this matrix. Over any odd prime field \(\mathbb F_p\), take an affine fiber \({\bf1}+k(1,2,\ldots,p-1)\) (quotient by that direction to obtain the linear map). For \(k\ne0\) the centered absolute-exponent sum is \((p^2-1)/4-1\), whereas for \(k=0\) it is \(p-1\). The former is strictly larger for all \(p\ge5\); equal positive weights, or small perturbations of them, make a nonminimal support uniquely optimal in this weighted finite model. The literal prime example realizes this at the first odd field beyond three. This is a limitation of a support-only optimization, not an obstruction to the fixed-reserve residue shortest-path algorithm or a result about unrestricted shtuka gluing.
