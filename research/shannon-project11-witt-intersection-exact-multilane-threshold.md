# Exact weighted Witt alias intersections via coordinate descent

[Heraclitus's alias graph](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a3bc59d8340f1b53fbdfa25794f936f4f4bcb5a7/research/heraclitus-project11-finite-field-witt-intersection-alias-graph.md) has an exact weighted dimension formula. Write a=p^f−1, b=p^g−1, and put all exponent-index vectors v of weighted sum W(v)<N in the graph. Assume integer weights and cutoff (the stable-vertex formula itself works also for real weights and cutoff). Along a coordinate, the permitted elementary moves are ±a and ±b between positive exponents; zero remains isolated. These single-coordinate moves generate the full two-color alias graph: a jump between two indices in one field's class factors through their coordinatewise minimum, then through monotone steps increasing to the destination. All intermediate weights are admissible.

For the one-coordinate graph on exponents 0,...,M, let d(e) be the smallest M≥e where e connects to some smaller exponent. If none exists, set d(e)=∞. In particular d(e)=e for e>a (subtract a), and d(e)=∞ exactly for 0≤e≤gcd(a,b). All other d(e) are obtained in the single interval through a+b−gcd(a,b).

## Normal form and exact dimension

For a current v, freeze the other coordinates, then lower v_i to the least exponent in its connected component in that coordinate's available slice. Only perform nontrivial lowerings. This terminates because the sum of the exponents decreases. It is confluent: if coordinates i and j both admit reductions, either first reduction frees budget for the other, and the other can reach the same intermediate value (or a still lower value). More formally, to join the two first steps allow any lower endpoint reachable in its available slice, rather than requiring the least endpoint. The two steps then form a commuting diamond because the original witnessing paths still fit after lowering the other coordinate. Termination and the diamond imply a unique normal form; taking the minimum gives the same answer. Along every graph edge the higher endpoint can reduce to the lower, so the normal form is constant on components. Conversely every reduction is a graph path.

Consequently each component has exactly one stable vector. For v its stability interval in N is precisely

    W(v) < N ≤ W(v)+min_i w_i(d(v_i)−v_i).

A last endpoint ∞ means it never dies. Thus the dimension is a sum of explicit interval indicators over the box 0≤v_i≤a. This also gives the *last cutoff with surplus* by maximizing the finite right endpoint over vectors with positive delay. The permanently surviving vectors have coordinates 0,...,gcd(a,b) and give exactly the common-field dimension at each respective cutoff. For integral data the positive-delay intervals are nonempty; if weights are not integral one can instead take their literal union. This counts the final surplus without constructing a weighted multidimensional graph.

## F4 versus F8: sharp all-depth answer

Here a=3, b=7, and d(2)=8, d(3)=9. Both excess exponents have delay 6. For any nonempty set S of excess coordinates, the highest surplus cutoff comes from exponent 3 on S and exponent 1 elsewhere. The exact last surplus cutoff is

    Σ_i w_i + max_(∅≠S) [2Σ_(i∈S) w_i + 6 min_(i∈S) w_i].

The maximum only needs weight upper tails: once the minimum is fixed, including every coordinate of at least that weight increases the expression. For a single binary depth-d lane, w_i=2^i, 0≤i<d, dropping the lowest weight from a nontrivial upper tail increases the objective (by 4 times that weight). Thus only the top coordinate is needed and the last surplus cutoff is 5·2^d−1. In particular the first permanently stable cutoffs are 10, 20, 40, 80, rather than an upper bound obtained by parking all other exponents at 3. This is about a filtered finite-field operator comparison, not integral descent.
