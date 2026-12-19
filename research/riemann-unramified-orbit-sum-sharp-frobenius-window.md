# A rank-length window suffices for an unramified Frobenius orbit sum

In the [orbit-sum lattice test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0e0d378a70bb1938d9edbfd0addad26e93394a79/research/marked-projective-descent-all-ranks-exact-orbit-sum-smith-defect.md), let Λ be a full-rank lattice of rank r over the integers O of a finite unramified extension of degree f, in an ambient vector space with its semilinear Frobenius σ. Let M be the sum over the f conjugates. Write d for the dimension of the image of Λ in M/pM, where p is a base uniformizer. Then

    M = Λ + σΛ + ... + σ^(k−1)Λ,   k ≤ min(f,r−d+1) ≤ r.

The bound uses the **first consecutive conjugates**, not a choice of convenient conjugates. It is independent of the depths of the Smith defects.

## Proof

In M/pM let U be the image of Λ and let F be the induced semilinear automorphism. The spaces W_j=U+F(U)+...+F^(j−1)(U) increase. If W_(j+1)=W_j, then F(W_j)⊂W_j, so W_j contains all further iterates. But the full orbit spans M/pM by definition. Until the full space is reached each new conjugate thus raises the dimension at least one. The initial dimension d is nonzero since otherwise every conjugate lies in pM, contradicting their generation of M. After at most r−d+1 conjugates their lattice sum surjects onto M/pM; Nakayama makes it equal to M.

Applying the result to the dual lattice and dual semilinear action gives the corresponding at-most-r window for intersection of conjugates. The sum and intersection can have different sharper bounds because the two initial residual dimensions need not agree.

## Sharp example

Take f≥r and choose a residue element alpha whose first r Frobenius conjugates are distinct; take a generator of the degree-f residue extension, for example. Let v lift (1,alpha,...,alpha^(r−1)) and put Λ=O v + p O^r, with coordinatewise Frobenius. The first r conjugate residue vectors have nonzero Vandermonde determinant, while fewer vectors cannot span. Thus M=O^r, d=1, and exactly r conjugates are necessary, no matter how large f is. Replacing p by p^h for any h≥1 gives the same sharp window with relative Smith depths h on r−1 directions.

This sharpens how much orbit data the [one-step lattice-distance calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20931bbfc65ee6bd34b29ed4c299f873561b1295/research/marked-projective-board-integral-descent-exact-lattice-distance.md) needs beyond rank two. It is different from the [fixed-jet count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/58d488bb6d6273ce45d4369990faa2440201aa30/research/riemann-wild-fixed-jet-exact-smith-defect-count.md): the orbit sum assumes one given Frobenius action, while a wild invariant unit jet can still fail base descent. There is no cross-prime identification here.
