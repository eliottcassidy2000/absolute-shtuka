# Unit winding on a cactus has sharp worst-case constant one quarter

The [quadratic physical-repair bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/02a310bf9ae65e05bbde5322dc894d24ccd97099/notes/marked-winding-saturation-versus-quadratic-repair-length.md) separates a generating lattice from a short marked walk. For cactus comparison graphs the leading constant is exactly **1/4**, larger than the consecutive-Fibonacci example. A cactus is a connected graph in which two simple cycles share at most one vertex. As before, edges have steps in {−1,0,1} compatible modulo M, and physical cost counts repeated traversals. This is a finite comparison model, not an absolute shtuka construction.

## Upper bound: price the residue detour, then pay travel once

Let the graph have N vertices and saturated winding lattice. Orient each nonzero simple-cycle winding positively by selecting an orientation. Their gcd is one because, on a cactus, deleting one edge from each simple cycle produces a spanning tree whose fundamental cycles are exactly those simple cycles. For a cycle of length A and winding a≥1 we have Ma≤A.

If a winding-one simple cycle exists, take it. Otherwise choose a base cycle of length A and winding a≥2, and let B be the largest length among the other nonzero-winding cycles. Their signed windings generate Z/a. In the connected undirected Cayley graph on these a residues, residue 1 can be reached in h≤floor(a/2) steps. Indeed a connected finite vertex-transitive graph has no cut vertex (a spanning tree has noncut leaf vertices, then use transitivity). Thus every intermediate distance layer on a path to a vertex at maximal distance contains at least two vertices, giving diameter ≤floor(a/2); the a=2 case is immediate.

Use h signed other-cycle traversals to get an integer winding S≡1 mod a. They cost at most hB and |S|≤hB/M. Correct at the base cycle with (1−S)/a repetitions. The sum of cycle traversal costs is bounded by

    hB + A(1+hB/M)/a
      ≤ AB/M + A/a
      ≤ (N+1)²/(4M) + A/a.

The last inequality uses A+B≤N+1, since these two cycles share at most one vertex. Combine repeated appearances of each chosen cycle in the bookkeeping. To realize the walk, take a tour of a spanning tree and insert each chosen cycle's signed traversals at one of its vertices on that tour. The entire extra travel costs at most 2(N−1), independently of the number of cycle traversals. In particular the physical minimum is at most (N+1)²/(4M)+3N. The same argument applies whenever a set of named simple cycles already has winding gcd one and the base cycle and every other cycle in that set meet in at most one vertex.

## Lower bound: almost equal windings beat the Fibonacci ratio

Take two disjoint rings of lengths M(b−2) and Mb, with a one-edge bridge, for odd b≥5. They have winding a=b−2 and b, coprime; all ring edges step forward and the bridge has step zero. This gives N=M(2b−2). For a winding-one walk, let x,y be net traversals of the two rings. Then
     
    (b−2)x+by=1,    x≡(b−1)/2 (mod b).

On the least positive representative the cycle cost in units of M is 2(b−2)x−1=(b−2)(b−1)−1; on the least negative representative it is 2(b−2)|x|+1, larger. All other representatives have greater cost. Both rings must be used, so the bridge adds exactly two traversals. The exact minimum is

    2+M[(b−2)(b−1)−1].

Dividing by N²/M and letting b grow gives 1/4. For every fixed M this gives the limit for the worst case on exactly N vertices, not only a limsup: choose the largest admissible odd b with M(2b−2)≤N (the deficit is less than 4M), and pad by zero-step pendant vertices. They do not change the shortest winding walk, since each excursion to them can be deleted. Thus the worst cost is N²/(4M)+O(N) as N/M grows, with an absolute constant in the additive error. This does not prove the sharp constant for arbitrary graphs where winding-generating cycles can share long paths.

The near-equal oscillator phases are deceptive here: the winding difference is only two, but the unit Bèzout relation still requires a coefficient nearly half a full ring winding. A lattice-index check or a list of local clock periods cannot see that traversal bill.
