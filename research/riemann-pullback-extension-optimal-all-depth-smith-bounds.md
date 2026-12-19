# Sharp simultaneous Smith bounds for two square pullback constraints

The [two-pullback correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bab945297b7f95ba20c73220ecc4c2582ad39c9/research/heraclitus-two-pullback-clipped-defect-correction.md) keeps a comparison map that the separate Smith lists lose. In the square, full-rank chart one can still give the exact best and worst envelopes from the two lists alone, and **the same choices attain the envelopes at every depth**.

Split the source into a complement of ker F and ker F itself. Suppose the constraints in this split take the form

    M = [ F₀  0 ]
        [ K   H ],

where F₀ and H are square and injective over the DVR and K is freely variable. Let a,b be the descending Smith exponent lists of F₀,H (pad by zeros as needed), and let E_h denote clipped Smith length. Then

    sum_i min(h,a_i+b_i) ≤ E_h(M) ≤ sum_i min(h,a_i)+sum_i min(h,b_i).

The upper bound is attained by K=0. The lower bound is attained by taking equal-rank-index pairs of nonzero pivots in Smith frames and using a unit in K at each such pairing; unmatched pivots are kept separate. An individual paired block [p^a,0;1,p^b] has exponents 0,a+b. Thus the lower envelope is not merely a separate optimum at each h.

## Proof

There is an exact sequence 0→coker H→coker M→coker F₀→0. The injection is induced by the lower target, since a source with vanishing F₀ coordinate must have zero complement coordinate; top projection gives the quotient. Taking quotients modulo p^h is right exact, yielding the upper bound. The total unclipped lengths add exactly.

For a finite DVR module X with descending exponents c, the maximum length of a k-generated submodule is sum_(i≤k)c_i. This follows from the elementary-divisor classification of submodules (equivalently, each p-layer can have at most k independent directions and no more than the corresponding dimension in X). For a k-generated submodule of coker M, its image in coker F₀ is k-generated, and so is its intersection with coker H: a submodule of a k-generated finite module over a DVR needs no more than k generators. Their lengths add. Therefore each leading k-sum of the joint exponent list is at most the leading k-sum of the aligned list a+b. Finally, for any descending list c,

    sum_i min(h,c_i) = sum_i c_i − max_k [sum_(i≤k)c_i−kh].

Equal total length and dominance give the lower bound. In particular, the loss compared with perfect additivity has exact maximum sum_i[min(h,a_i)+min(h,b_i)−min(h,a_i+b_i)].

For a=(1,1), b=(2), at h=2 the three lengths are E_h(F₀)=2, E_h(H)=2, and the optimal joint lower envelope is 3, not merely their maximum 2. This is an ordinary square DVR constraint; rectangular excess constraints or a fixed K require additional data and are not included. It connects the [identified-source Smith intervals](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3f212c70f0b6525d94794aee3f9ee1c3cdd34a5e/research/hardy-identified-source-multiblock-smith-defect-interval.md) to the [successive Smith-profile problem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/10fba2898a9cc0851d85be3329967e8b615189bf/research/riemann-frobenius-orbit-successive-smith-profile-realization.md): the relevant split here is a short exact sequence, not a sum of independent frames.
