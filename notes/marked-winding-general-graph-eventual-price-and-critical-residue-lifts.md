# Eventual physical winding prices on general finite comparison graphs

2026-12-16. The [parallel-path law](https://github.com/eliottcassidy2000/math/blob/7ff4acf7304e24b1865dca37b098335396ac6209/research/marked-winding-all-targets-eventual-residue-cost-and-sharp-onset.md) prices all targets when the rings have a common terminal. The [circulation-plus-connector identity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb70d7aa2d2a9329ca4d8aac0c3104056eb47e44/notes/unit-clock-repair-circulation-and-steiner-cost.md) explains why arbitrary ring sums are not physical walks. A lifted-state construction retains the connectors and extends the eventual law to **every** finite connected comparison graph, without assuming the cheapest-slope circuits meet.

## Setup

Use a finite connected undirected graph with each edge traversable both ways, positive integer edge costs, and antisymmetric normalized integral step marks. On the original M-clock, choose integer representatives x(v) of vertex labels and replace the raw signed edge carry w by (w−x(v')+x(v))/M. This is integral, and for a closed walk its sum is the original winding. Define C(k) as the least physical cost of one closed walk of winding k, with basepoint free. Assume gcd of all simple circuit windings is one. Then every integer target is feasible, by connecting chosen signed circuits and retracing each connector.

Take the least ratio λ=b/d>0 of cost to positive winding among all oriented simple circuits, in lowest terms, and define the integer reduced mark of an edge to be d times cost minus b times normalized step. Individual edge marks can be negative. Every closed walk has nonnegative total reduced mark because it can be split into oriented simple circuits and two-edge return steps; circuits with nonpositive winding cost strictly positive reduced mark. A critical circuit has ratio λ; its winding is positive.

## Exact two-coordinate calculation at a critical basepoint

Let V* be the set of vertices on critical circuits. At each v∈V* fix one critical circuit through v, with winding a_v. Make the finite lift with states (u,r), r mod a_v, and traverse edges with their actual normalized step modulo a_v. For each residue r take the lexicographically least pair
     
    (D_v(r), S_v(r))
     
of (total reduced mark, signed integer winding) along paths from (v,0) to (v,r). A path here is a literal physical walk closed at v; it is not a sum of detached circuit rows. There is a feasible walk for each residue. These minima can be computed by a shortest-path algorithm with lexicographic edge weights: any closed loop in the lifted graph has nonnegative reduced mark, and if it is zero then its winding is strictly positive, since its actual cost is positive. Hence deletion of a repeated lifted vertex strictly improves the pair. Simple paths suffice, even when some reduced edge marks are negative.

For k≡r mod a_v the least cost C_v(k) of a walk based at v always obeys
    
    C_v(k) ≥ (b k + D_v(r))/d,
    
with equality **if and only if** k≥S_v(r). Equality needs the minimizing reduced mark and cannot have an earlier signed lift; conversely append (k−S_v(r))/a_v copies of the selected critical circuit, with no extra transportation. If G is the maximum absolute normalized edge step, then |S_v(r)|≤(N a_v−1)G, by the simple path bound. This recovers the exact local onset, while charging any connector in the path itself.

## The free-basepoint law and a finite uniform onset

Pick one critical vertex v₀. Put D*=max_r D_(v₀)(r), W equal to the largest absolute simple circuit winding, and S*=max_(v∈V*,r) S_v(r). For positive targets
     
    k ≥ max(1, S*, WD*+1)
     
the exact price is
     
    C(k) = (b k + min_(v∈V*) D_v(k mod a_v))/d.
     
For the proof, the v₀ bank gives a physical candidate with reduced mark ≤D*. If a walk avoids V*, every simple circuit in its decomposition has strictly positive integral reduced mark. The same is true of the two-edge returns. With total reduced mark ≤D*, there are at most D* pieces, each of absolute winding ≤W. Thus it cannot reach k>WD*. An optimal walk must visit V*, and rotating its chosen start to a visited critical vertex turns it into one of the local problems, for which k≥S* gives equality.

Thus the eventual residue correction has period dividing **lcm of the selected a_v**, regardless of how critical circuits overlap. This is an explicit period bound, not a statement that its least period equals the lcm. The local onset is exact; the global bound is only sufficient, and the avoidance term can be loose. The negative side follows by reversing physical walks. In the common-terminal bundle, walking around any ring is possible at the critical basepoint, and the lifted-state method specializes to the exact residue-path law without an avoidance term. The quadratic-onset theta examples in the linked bundle note remain valid in the larger class.

## Example: a connector changes the eventual correction

Take two disjoint cycles joined by a bridge of positive length ℓ, one cycle of winding 2 and length 4 and the other of winding 1 and length 3. The least ratio is 2 on the first cycle alone. Odd targets become priced at 2k+1+2ℓ as soon as using both cycles this way is better than using only the odd cycle; the latter costs 3k. The first-cycle residue table has correction 1+2ℓ, with representative winding 1 (walk the bridge in both directions). Free basepoint gives C(k)=min(3k,2k+1+2ℓ) on odd k≥1 and C(k)=2k on even k≥2. The connector is invisible to the winding but remains in the persistent residue price. This example is a legitimate normalized clock graph (the marks may first be assigned to integral edges; only their cycle sums matter here).

Archive links: [same-address joint table seams](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/signed-table-joint-seam-law.md) separate quotient addresses from actual landings; [the exact one-free-phase breakpoint rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbfc2da40e9abd4f1c530c0f3ef8026ea72dbbe4/notes/marked-winding-one-free-phase-exact-breakpoint-repair.md) similarly pays for changed support; [wheel-mask bridge counts](https://github.com/eliottcassidy2000/math/blob/64f873bd43cb54e208a71e5ea8427cc52dabc521/research/gilbreath-wheel-forced-bridge-counts-by-coverage-compression.md) keep a different kind of marked physical bridge. Nothing in this proof identifies the operator with an absolute shtuka or yields a prime-gap estimate.
