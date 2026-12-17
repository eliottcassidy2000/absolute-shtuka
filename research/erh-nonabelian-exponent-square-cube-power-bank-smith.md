# Exact power-count Smith factors for arbitrary groups of exponent p² or p³

For a finite p-group G of order N and exponent p^a, take rows indexed by powers p^i (0≤i≤a), columns by exact output order p^j, and count the elements in each cell. No commutativity is needed. Replace columns by the total and the nested upper tails (a unimodular cumulative sum), subtract the final row from every other row, reverse the order of the non-total columns, and put the final row first. The block decomposition is N ⊕ T, where T is triangular Toeplitz with reversed order tails. Indeed the output order under p^i is p^{max(j−i,0)} on an element of order p^j. The determinant is N x^a, where x counts the elements of order exactly p^a.

## Exponent p²

Put x=N−#{g:g^p=1}, z=N−1, d=gcd(x,z), and t=min(v_p(N),2v_p(x)). Then the Smith factors are

    1, d p^t, N x²/(d p^t).

In fact the remaining triangular block is [[x,z],[0,x]]. The gcd of all entries is 1 because gcd(N,z)=1. The gcd of the two-minors is gcd(Nx,Nz,x²)=gcd(Nd,x²)=d p^t. This proves the rule, including for nonabelian groups where the low-order set might not be a subgroup. For D8 (the dihedral group of order 8) the factors are (1,4,8); for Q8 they are (1,4,72); for C4×C2 they are (1,8,16). Same order and exponent, three distinct integer defects.

For C_p^s × C_(p²)^r one has N=p^{s+2r}, x=p^{s+r}(p^r−1), so t=s+2r and d=p^{gcd(r,s)}−1 (gcd(r,0)=r). This is also a direct short proof at height two of the adjacent-height abelian case.

## Exponent p³

Set x=#{g:ord(g)=p³}, y=#{g:ord(g)≥p²}, z=N−1. Let

    h = gcd(x,y,z),
    j = gcd(x²,xy,y²−xz),
    A = gcd(N h,j),
    B = gcd(N j,x³).

Then the factors are (1,A,B/A,Nx³/B). Indeed the triangular block is [[x,y,z],[0,x,y],[0,0,x]]. Its one- and two-minor gcds are h and j. The nonzero minors of the direct sum either lie in that block or include the N entry as a factor. Again gcd(N,z)=1. In particular the compound term y²−xz matters: bounding or recording x alone is not an integer saturation calculation.

For direct products of p-groups of coprime orders, prime-power output coordinates and row powers separate exactly: the count matrices are Kronecker products. Thus the low-exponent formulas compute the entire Smith bank for any such product, including every finite nilpotent group whose Sylow exponents do not exceed their respective cubes. Form all products of the local diagonal entries, then sort the valuations separately at each prime before reassembling divisibility-ordered factors.

This extends the cyclic/adjacent-height question to nonabelian groups at low exponent. These are raw count matrices, not Artin order lattices, and the integer defect does not imply any zero location.
