# The dyadic common-basis height can be linear in its required modulus

The [optimal fixed-product directional toll](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f69715b09c07079f8025c6adf6efe3e013a02d9b/sources/project11-fixed-product-optimal-common-witt-directions.md) gives one determinant-one integral basis, but existence does not bound its height. For a single dyadic place, there is a sharp worst-case height bound, attained already by a power of a linear form. This does not impose or construct the terminal Project 11 nonvanishing witness.

Let D be the two-column integral derivative matrix, let a≤b be its Smith valuations at the prime p, and let e≤f be positive shift depths. Use the sup norm on the four entries of an integral basis. At any precision k≤min(e+b,f+a) where scalar one is possible, define r=max(0,k−e−a). **There is always an integral determinant-one basis of height at most max(1,floor(p^r/2)).** At p=2 this is the exact worst case over such fixed products and depths, for every r≥1. In particular a uniform square-root-of-modulus bound fails already at one place.

## Reduction to a marked projective line

The deeper vector automatically reaches k, since f+a≥k. If r=0 the original axes suffice. Otherwise, locally divide D by p^a and apply content-preserving Smith row operations. The first Smith coordinate is then a unit condition on a linear functional, and the second row is divisible by p^(b−a) with b−a≥r. Thus the shallower vector must be in the kernel modulo p^r of a row with at least one unit coefficient.

Writing M=p^r, that kernel has a primitive generator of the form (c,1) or (1,c) modulo M, obtained by solving for the coordinate with unit coefficient. Choose a centered integer representative for c. The obvious second column (−1,0) or (0,1) respectively gives determinant one and proves the height bound. There is no need to choose arbitrary higher digits of a local Smith basis.

## Sharp dyadic example

For r≥1 let M=2^r and c=M/2. Use the fixed product G=(U−cV)^3, depths e=1, f=r+1, and target k=r+1. The derivative content of a shallow column (x,y) is v₂(x−cy), because the scalar coefficient 3 is a unit and the squared linear form is monic. Thus scalar one requires exactly

    x ≡ (M/2)y mod M.

If y is even, x is even and this column is not primitive. For odd y, x is congruent to M/2 modulo M, so |x|≥M/2. The basis with columns (M/2,1), (−1,0) attains equality. The short kernel vector (0,2) is precisely the trap: it passes the linear congruence but cannot be the first column of an integral unimodular basis.

The linear example G=U−cV with c=p^(r−1) proves a lower bound p^(r−1) on the worst height at any odd prime p: a primitive first column with x≡c y mod p^r must have y a unit mod p, and then nonzero x is a multiple of c. This is a local, single-target result, not a sharp multiprime CRT height estimate. It illustrates why even an exact marked kernel or scalar toll need not price the smallest common basis.

[Related marked-lattice vocabulary](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md): preserve primitive lifts, not only generated residues or a short nonprimitive kernel vector.
