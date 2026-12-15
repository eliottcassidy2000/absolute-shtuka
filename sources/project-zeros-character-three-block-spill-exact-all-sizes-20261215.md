# Exact three-block character spill at every size

The [moment lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/commit/ab1701066f6155557698682aa236dddf4a933460) is sharp for every k≥2, not only the quadratic and cubic examples. A binary leading digit given by the parity of three k-fold ANDs requires exactly 2^(k−1)−1 extra erased marks. The extra marks may be placed on one punctured (k−1)-flat described below. In particular this is exponential in block size.

Translate each block by its all-ones vector, so its active bit is the indicator that its translated block is zero. Denote the three indicators by A,B,C, put N=2^k, and let H indicate any linear hyperplane on the third block which does not contain that block's translated identity (the all-ones vector). Define the normalized integer digit lift d by

    d = (N−1) C − 2N AC − N BC + N² ABC + 2 AH
        + (N−1) A + B − N AB.

The leading bit is A+B+C modulo 2. On its zero set the only nonzero values are d=2 at A=B=1, C=0, H=1: check the four possible even activation patterns. These are exactly N/2−1 points. In particular d is zero at the original identity. Translation of marks preserves integer Walsh spectra, as it just changes signs of Fourier coefficients.

**Integral lift check.** The unnormalized Walsh transform of d is divisible by N², term by term. Each term in A, B or C alone has the two unused coordinates' factor N². Terms AC, BC and AB have a free factor N and a displayed coefficient divisible by N. ABC carries the coefficient N². For 2AH the unused B block gives N, while the third-block hyperplane indicator has Walsh coefficients 0 or ±N/2. Thus f=N d has integer Fourier coefficients (divide its Walsh transform by |G|=N³). It is therefore an actual rational virtual character.

For comparison, the leading support has 3(N−1)²+1 marks, and the exact total erasure budget for this word is 3(N−1)²+N/2. The equality geometry is the lower-bound code's flat through the all-ones mark in original coordinates, punctured there. This gives an exact scalar comparison for this word in all sizes; it neither constructs a projective lift nor settles an arithmetic conjecture.
