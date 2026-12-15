# Three unequal AND blocks: exact binary character support budget

The [equal-block theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/3dbc930898e31455f74620a7f05d4d6fbd97681e) admits a much shorter lift, and the same construction solves all unequal block sizes. For positive lengths a≤b≤c, let q be the parity of three disjoint ANDs on a+b+c Boolean coordinates. Its genuine digit is at 2^c. An integral rational character vanishing at the identity with f/2^c mod2=q requires exactly

    2^max(0,a+b−c−1)−1

additional erased marks beyond the leading support. Thus a long block of length at least a+b−1 removes the spill entirely. This number is the minimum, not the support size of every lift.

**Construction.** Translate each block by its all-ones vector. Let A,B,C indicate zero in the blocks with lengths a,c,b respectively. Let h=max(0,a+b−c−1), and let H indicate an h-dimensional linear subspace in the third (length-b) block, chosen so it does not contain the translated all-ones vector. This is possible since h<b. The normalized lift is simply

    d = B − C − A + 2 A H.

Its parity is A+B+C. On the even-activation set d is zero except at A=B=1, C=0 and H=1, where d=2. There are 2^h−1 such marks, and the original identity is never moved. For the unnormalized Walsh transform of d, the individual A,B,C terms have free-coordinate factors 2^(b+c),2^(a+b),2^(a+c), all divisible by 2^(a+b). The term 2AH has a free factor 2^c and third-block Fourier sums 0 or 2^h, so is divisible by 2^(1+c+h), hence also by 2^(a+b). Thus f=2^c d has integer Walsh coefficients and is a virtual character. This simplifies the seven-term symmetric construction to four terms.

**Lower bound.** If a+b−c−1≤0 there is nothing further to prove. Otherwise write Q for the ordinary sum of the three ANDs and d=f/2^c≡Q+2g mod4. The binary character degree divisibility shows deg g≤c+1 (d modulo 4 has degree ≤c+1). Put Z={q=0} and E={x in Z : d(x)=2 mod4}. For every monomial M of degree at most h−1=a+b−c−2, the sum of M g on Z is zero mod2: it is the full-cube sum of M(1+q)g, of degree at most a+b+c−1. The sum of M Q/2 on Z is one mod2: for each of the three choices of two fully active blocks, there are an odd number of completions of the remaining block that are not full, since deg M<a. Thus E together with the all-ones point is a nonzero dual Reed–Muller word orthogonal to evaluations through degree h−1. Its weight is at least 2^h, proving the bound. No connection to the projective Lean endpoint is assumed.
