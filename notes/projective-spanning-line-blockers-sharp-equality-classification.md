# Every minimum spanning veto bank for lines is a hyperplane plus one point

The [elementary primitive-blocking bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9493afa6542d8a5efb384f6d1acadbf560a6c574/notes/projective-primitive-blocking-banks-and-spanning-budget.md) proves the minimum for a spanning bank that meets every projective line in PG(r-1,q) is |PG(r-2,q)|+1. It gives the Fano-plane-plus-one construction in rank four. In fact **these are the only equality cases** for all finite fields and r>=3. The exact number of labeled banks is q^(r-1)(q^r-1)/(q-1); at r=4, q=2 this gives 120 as in the replay.

## One collision in every external projection

Let B be a bank of the minimum spanning size, and project from any x outside B. Because every line through x is blocked, every point in the quotient projective hyperplane has at least one lift in B. Exactly one quotient fiber has two lifts, and none has more. In particular any line containing at least three bank points is a full line: projection from a missing point on it would have two collisions.

A useful plane lemma follows. A line blocker of size q+2 in PG(2,q) must contain a full line. Otherwise, by the same one-collision observation, every pair gives a distinct secant and there are no three collinear marked points. Each marked point then has q+1 distinct secants through it (one for each other mark), so there are no tangents. At most binom(q+2,2) lines meet the bank, strictly fewer than q^2+q+1. Contradiction. For a plane blocker of size q+1 the corresponding projection has no collision, so every line of two marks is full and the bank is a single line.

## The local choices of lift must agree

Write the ambient vector space as k x + V for k=F_q. Let P=k p in V be the doubly occupied quotient point. Away from P, the unique lift of kv has a representative v+f(v)x; f is homogeneous. Normalize the two lifts of P as p+A x and p+B x.

For any two-dimensional quotient subspace U, its inverse image with x is a projective plane. Its intersection with B blocks all lines of that plane, with q+1 marks if P is outside U, and q+2 if P is inside. The plane lemma proves:
* off P, f restricts linearly to U;
* through P, the full line in the plane projects isomorphically onto U, giving one linear extension on U with p-value either A or B. These values are distinct and exactly one works, since two lines would require more than q+2 marks.

If u,v are independent modulo P, both spans (u+p,v) and (u,v+p) omit P. Their linearity at the common vector u+v+p gives f(u+p)-f(u)=f(v+p)-f(v). This identifies the p-value on their two sections through P. All sections through P are connected by this comparison; if dim V=2 there is only one. Thus the same p-value works everywhere. Extend f homogeneously on P by that value. Its restriction to every two-space is now linear, so f itself is linear by additivity on every pair. The entire graph of f is a hyperplane in B, and the other lift of P is its unique extra point.

Conversely a hyperplane hits every projective line and one outsider makes it span. For r>=3 two distinct hyperplanes differ by q^(r-2)>=2 points each, so the hyperplane inside a minimum bank is unique. There are (q^r-1)/(q-1) hyperplanes and q^(r-1) choices of the point outside each. This classifies only the elementary line-veto sector, not blockers for all finite-index lattice quotients.
