# Sharp order for simultaneous donor meet and join failure

**PROVED.** For integer B≥3, the least order of a simple strongly connected period-two affine chart in which a single mass cap breaks both meet and join in one marked fractional orbit is B+4. The minimum already occurs at span B.

The [B+5 simultaneous construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e14e216b9af128b65089e8586b8a00c622161324/sources/bombieri-lang-donor-mass-caps-neither-lattice-operation.md) did not optimize order. The [meet-only lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1ffaef4512eaa032a75b203ea1522c66f79b7a22/sources/bombieri-lang-donor-arc-mass-first-meet-failure-period-two.md) applies here: the two disjoint differences from a rejected meet require two negative-weight vertices, with weight B·outdegree−indegree. Opposite shores would each need at least B+1 vertices. On the same shore at order at most B+3, the only possibility is a two-vertex shore and an opposite shore with B+1 vertices. The negative vertices each have outdegree one, so the opposite shore cannot be reachable.

## Construction at B+4

Take left vertices n1,n2,p and right vertices r0,…,r_B. All right vertices send to n1,n2; additionally r1 sends to p. On the left, n1 sends only to r0, n2 only to r1, and p sends to r1,…,r_B (not r0). Strong connectivity follows from r0→n2→r1→p and the outgoing star of p; n1 and n2 connect every right vertex to those paths. A two-cycle exists, and bipartiteness makes the period two.

Fix the marked phase digits (0,1) at span B. A binary lift is legal exactly when every active right vertex has all its left neighbors active: for a left→right arc the label is B h_left−h_right, and for a right→left arc it is 1+B h_right−h_left. Both scalars' fractional parts, 1/(B²−1) and B/(B²−1), leave room for binary carries. In particular the active r0 requires n1,n2 but does not require p. The base mass is M0=2B+3; weights at n1,n2,p,r0 are −1,−1,B²−1,2B−1.

Use cap C=(B+1)²=M0+(B²−1)−1.

- The lifts {p,n1} and {p,n2} each have mass C. Their meet {p} has mass C+1.
- The lifts {p,n1} and {n1,n2,r0} both pass (the latter costs 4B). Their join {p,n1,n2,r0} costs C+2B−2 and fails.

At B=3 the board has seven vertices and cap 16. The construction uses a right state that touches both negative-weight bits but avoids the one heavy positive-weight bit. No modified norm or divisor activation is involved. This is the affine model, not the source coefficient gate.
