# Exact ternary root-read budgets at seven, eight, and nine modes

The [punctured valid-root recursion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/10a59cae924323323d2ea23e9a637ca43a120c66/notes/project11-valid-root-weighted-puncture-distance-recursion.md) assigns a weight to each digit address from the number of distinct legal substitutions selected there. The [marked Newton lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) supplies the useful distinction: several legal roots can have the same top-torsion address without being the same physical read.

Take p=3 and k=7,8,9, with L available substitutions per two-digit address, and target distance Δ≥1. Then the minimum number of distinct substitutions is:

| Modes | Δ even (Δ=2u) | Δ odd (Δ=2u+1) |
| --- | ---: | ---: |
| 7 | 9u | 9u+6 if u≥1; 7 if u=0 |
| 8 | 9u | 9u+8 |
| 9 | 9Δ | 9Δ |

For seven and eight modes the distance is feasible iff Δ≤2L. For nine it is feasible iff Δ≤L. Thus the counts at distance 1,2,3 are respectively (7,9,15), (8,9,17), and (9,18,27), provided enough distinct lifts are available. Distance 3 handles one wrong reply or two known erasures. In the cyclic model the three k values occur with s=1 at precision n=9,10,11 respectively (choose a≥n−1); each read can therefore be made at a distinct legal substitution.

## Proof and optimal banks

There are three branches according to the low digit v. In one branch sort the high-digit multiplicities as t≤b≤c. For seven or eight modes the local condition is t+b≥Δ. The global one is that the three branch minima t_v have Reed–Solomon distance ≥Δ: for seven modes this is Σ t_v≥Δ, and for eight it is the sum of the two smallest t_v≥Δ. The recursion proves that these conditions are sufficient as well as necessary. At an assigned minimum t the local cheapest bank is

    (t,m,m),   m=max(t,Δ−t),

with cost φ(t)=t+2m. The local cap is respected whenever both t and m are at most L.

One never needs t<u=floor(Δ/2): increasing t up to u decreases the cost and cannot harm a lower bound on the global distance. At Δ=2u, use t=u in all three branches; they meet both global tests. At Δ=2u+1, the local cheapest cost is 3u+2, and changing t from u to u+1 costs exactly one more. For seven modes the three baseline minima already suffice if u≥1; at u=0 one branch must be raised. For eight modes at least two branches must be raised to make the two-smallest sum at least 2u+1, and raising exactly two suffices. All these banks fit the cap when Δ≤2L. At nine modes the torsion words are arbitrary functions of the nine addresses, so each address needs at least Δ observations, giving the stated budget and feasibility.

The jump from 17 to 27 reads at distance three reflects the extra mode making entire individual digit addresses protectable on their own; it is not an erasure of a chart or a reconstruction of the point-invisible Fourier row. These budgets are for fixed nonadaptive legal substitutions on the supplied cyclic model, not a claim that a Lean source chart supplies the requisite addresses.
