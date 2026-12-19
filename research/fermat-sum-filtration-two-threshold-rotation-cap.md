# Exact two-threshold ranks for uniform marginal filtrations

19 December 2026. This is a scalar measure-algebra result, following the [Lean source trace and joint-rank law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a49559f2531f2e6a8e89ebb06c6efa9a1d504ca/research/heraclitus-sum-filtration-joint-rank-and-sharp-left-hull.md). It does not establish comparison maps or cross-prime descent.

Let X,Y be uniform on [0,1] with arbitrary joint law. For a,b>0 put t=a+b and r=1−t floor(1/t). Then

    max Pr(X+Y ∈ {1−b,1+a}) = 1 − min(r,t−r,a,b).

The maximum is attained by a deterministic coupling. In particular both specified thresholds can support all the mass iff 1/t is an integer. When that holds the coupling supported on the two thresholds is unique up to null sets: in each block of length t use rotation by b modulo that block after reflecting Y. The weights at 1−b and 1+a are a/t and b/t respectively.

Proof. Put Z=1−Y and pass to residues mod t. On the desired event Z−X is b or −a, so Z mod t is the rotation by b of X mod t. Each marginal residue density (w.r.t. ordinary length on the circle) is k+1_[0,r), where k=floor(1/t). Thus the desired event has probability at most the overlap of the two residue laws after that rotation. Its lost mass is half the length of the symmetric difference of [0,r) and its translate by b, equal to min(r,t−r,b,t−b)=min(r,t−r,a,b); this identity follows by splitting at the two endpoints of the rotated interval, or using complements when r>t/2.

For attainment, write a point as x=s+i t, 0≤s<t, and put s'=(s+b) mod t. Match s+i t to s'+i t whenever both lie in [0,1). For fixed s this uses exactly the smaller of the two numbers of available indices; the map preserves length and all matched pairs have displacement b or −a. The unmatched source and target sets have equal length and can be coupled deterministically by their increasing quantile coordinates. They cannot add any mass to the two thresholds, by the upper bound already proved.

If r=0 and all mass is matched, conditional on s the source and target indexes i,j both have uniform distribution on {0,…,k−1}. For any fixed s, their differences j−i are all either 0 or +1, or all either 0 or −1, depending on whether s+b wraps. Their mean difference is zero, forcing i=j. The displacement probabilities are the lengths a and b of the two corresponding arcs, divided by t.

## The actual lost ranks

For the measure-algebra filtrations, each term in the raw join at threshold c corresponds to an upper rectangle and its intersection with the line x+y=c is at most a point. The marginals are atomless. Each such rectangle therefore already lies in the strict upper half-plane in the measure algebra. The reverse join bound follows from the countable rational split points covering that strict half-plane. Hence the raw rank at c is Pr(X+Y>c) and the left hull adds exactly Pr(X+Y=c). The displayed maximum is the largest **total** repair at the two marked thresholds. E.g. thresholds 2/3 and 4/3 can recover at most 2/3 jointly; thresholds 3/4 and 5/4 can recover all mass, with a unique coupling. This is a simultaneous constraint, not two independent one-atom bounds.

## Discrete replay

For uniform integer indices 0,…,N−1 and integer shifts −a,b, repeat the proof using counting measure on residue lanes. The maximum number of matches is N−min(r,t−r,a,b) with r=N mod t. An independent augmenting-path replay checked all 10,416 choices 2≤N≤32 and 1≤a,b<N. The continuous proof does not rely on the replay.
