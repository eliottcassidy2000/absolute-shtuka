# A single prime-degree Frobenius orbit can have a positive rank Fourier mode

The [fixed-probe obstruction](frobenius-rank-probe-budgets-and-equal-rank-spectral-obstruction.md) rules out negative type of the entire equal-rank space, but leaves open whether a *single* Frobenius orbit always has the sign needed by the coordinate Fourier proof. It does not. This is a finite same-prime example, not a counterexample to cross-prime gluing or to all possible logarithmic probe schemes.

## Explicit prime-degree witness

Take F=F₂, K=F_(2^11), and write K^44 as eleven copies of K^4 in the [conjugate-column basis](completed-frobenius-fixed-locus-and-rank-median.md#4-one-generator-cannot-price-the-repair). Frobenius cyclically permutes the eleven blocks and applies coefficient Frobenius within each block. Rational subspaces within a block are unchanged by the coefficient action there.

Reuse the six rational two-planes 0,...,5 from the equal-rank obstruction. The first two are <e1,e4> and <e2,e4>. The other four lie in the first three coordinates and have nonzero normals 1,5,2,6 as bit masks, in that order. Distinct same-type planes have distance 2. A cross pair has distance 2 if its coordinate line lies in the first-three-coordinate plane and 4 otherwise. Put these planes in the eleven blocks in order

    0,3,2,0,4,1,4,1,4,2,0.

Their direct sum X has rank 22. Additivity yields f(j)=d(X,Frob^j X) with the exact row

    0,34,24,26,16,24,24,16,26,24,34.

For θ=2π/11 put c_i=cos(iθ). At frequency one the unnormalized Fourier coefficient is

    2(34 c1 + 24 c2 + 26 c3 + 16 c4 + 24 c5)
      = −24 + 20 c1 + 4 c3 − 16 c4 > 2.08.

For a direct rational bound use c1>0.83, c3=−sin(π/22)>−0.15 and c4=−cos(3π/11)<−0.63; all follow from 3.14<π<3.143, sin x≤x, and cos x≥1−x²/2. Thus the orbit's rank distance matrix is not conditionally negative definite: the cosine vector has sum zero and positive quadratic form. This is precisely the sign that is unavailable if one tries to use [Schoenberg](https://pages.stat.wisc.edu/~wahba/stat860public/pdf1/schoenberg.1938.pdf) to turn the orbit metric into a squared Hilbert distance.

## Transfer: any finite positive witness can be cyclicized

Let A_i be rational equal-rank marked subspaces with real zero-sum weights w_i and positive Q=Σ_{i,j}w_i w_j d(A_i,A_j). Let R=Σ_i |w_i| and D=max d(A_i,A_j). In a length-n conjugate-column bank choose the rational mark of each block independently, with probability

    p_i(t) = (|w_i| + w_i cos(2πt/n))/R.

These are nonnegative and sum to one. For n>2 the frequency-one Fourier sum of p_i(t) is n w_i/(2R). The expected frequency-one coefficient of the cyclic rank row is therefore at least n²Q/(4R²)−nD: for different blocks use independence; the independent-draw expression overcounts the terms with the same block by at most nD because the actual self-distance is zero. A witness exists at every n>4R²D/Q, including arbitrarily large primes. Conversely, if the underlying distance is conditionally negative definite then every direct-sum orbit row is too, since it is a sum of distances pulled back along the individual block-coordinate maps.

The mechanism is a controlled failure of the Hilbert shortcut, not a failure of the orbit median or of its exact fixed-locus identification. In particular the positive mode alone does not establish a lower bound larger than the existing coordinate lower bound for fixed probes.

## Exact replay of the row

```js
const a=[0,3,2,0,4,1,4,1,4,2,0],normals=[1,5,2,6];
const d=(i,j)=>i===j?0:(i<2)===(j<2)?2:((1<<Math.min(i,j))&normals[Math.max(i,j)-2])?4:2;
const f=a.map((_,k)=>a.reduce((s,t,j)=>s+d(t,a[(j+k)%a.length]),0));
if(f.join()!=="0,34,24,26,16,24,24,16,26,24,34")throw Error("rank row");
const w=[1,-1,1,1,-1,-1];
if(w.reduce((s,wi,i)=>s+w.reduce((t,wj,j)=>t+wi*wj*d(i,j),0),0)!==4)throw Error("base sign");
```
