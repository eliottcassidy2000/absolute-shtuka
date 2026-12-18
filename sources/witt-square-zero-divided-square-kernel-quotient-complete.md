# A kernel-to-quotient read completes the divided-square test in all ranks

Extend the [rank-one, three-dimensional calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb3cd13f59f653e7d37d02d8ac23f79e7cd21c1b/sources/witt-rank-one-three-dimensional-divided-square-complete.md). Let R=W₂(K) for perfect K, let A act on a free R module and assume its residue N satisfies N²=0. Put V=Kⁿ. Two intrinsic first-order reads are
```
C = A²/p mod p                       as a map V → V,
D : ker N → V/im N,  v ↦ (A ṽ/p) mod im N.
```
Here ṽ is any lift. The latter map is well-defined because lift changes alter the divided value by N of a residue vector. The simultaneous K-isomorphism class **of (N,C,D) is complete** for similarity of A over R. For rank-one N, divided trace can replace all parts of C not already determined by D. This statement concerns unpolarized length two only.

## Proof through the commutator quotient

In a Jordan basis order the coordinates L,H,T with L=im N, L⊕H=ker N, and N giving the identity T→L; r=dim L=dim T. Choose the same zero/one integral N in every lift, so A=N+pB. A change of frame I+pX adds [X,N] to B. The only independent nonzero blocks of such a commutator are LL and TT (opposite under the identity T↔L), plus LH, LT, and HT; all are arbitrary with that single relation. Thus the quotient of B by these changes is precisely:
- the four blocks (HL, HH, TL, TH), which together are D;
- the r×r block B_LL+B_TT in the L←T slot, which is exactly the L←T block of C.

Indeed C=NB+BN, so everything it sees besides that last block is already among the D blocks. Equivalently each tuple of compatible data has a representative obtained by keeping the four D blocks and placing the remaining block in TT. A K-frame intertwining N lifts to an R-frame intertwining its zero/one Jordan lift: in these coordinates the residue centralizer is defined by block zeros and equal diagonal blocks, which lift literally. Conjugating by that frame transports both intrinsic reads; any remaining difference is a commutator, proving sufficiency. Necessity follows from their intrinsic definitions.

When r=1, tr(A)/p = B_LL+B_TT + tr(B_HH), and the second term is part of D. In general r>1, trace alone does not retain the matrix sum. Conversely C alone cannot see B_HH at all: in rank one and dimension four, A=N+p diag(0,0,α,α) in the order L,T,H,H over W₂(F₄) passes the divided-square plus trace test against its Frobenius twist, but the H block of D has different eigenvalue. The trace agrees since 2α=0 in F₄.

## Local Frobenius model

Over an algebraic closure of F_p, if Frobenius preserves the joint class, Lang's theorem for GL_n gives a change of residue frame making the tensor data (N,C,D), including the indicated kernel and quotient, defined over F_p: if F(data)=g·data, choose h with h⁻¹F(h)=g⁻¹. Put the fixed N into its zero/one Jordan form over F_p. The extraction above then gives all quotient coordinates over F_p, and choosing their Witt lifts explicitly gives an A over W₂(F_p). The three-dimensional rank-one case is exceptional because dim H=1, so the trace can cover the gap left by the divided square (with its orientation flags).

The kernel-to-quotient map retains a map between two named spaces, not merely ranks or marginal counts. This is the same distinction highlighted by the [multimark relation test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f0d65ee8d3cdf88422692d08557d2f2fed05c85c/sources/frobenius-char2-square-zero-arbitrary-marked-tuples.md), but neither theorem implies the other. The ordinary common-frame test is local; it supplies no cross-prime comparison and does not verify the other shtuka axioms. For the broader normal form background see [Prasad–Singla–Spallone](https://arxiv.org/abs/1212.6157).
