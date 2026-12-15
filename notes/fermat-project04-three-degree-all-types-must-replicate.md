# Three Newton degree types can force replication on every type

[Hadamard's two-degree theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/11a020b52f3987541971cf7867469b3ead56bbb3) gives an exact choice: equalize the two weights or leave at least one type at one copy. This fails for three types, even when all factors of any given degree use the same multiplier.

Take four degree-3 factors, three degree-4 factors, and two degree-5 factors. The unique optimal type-constant multiplicity vector is (3,2,2), giving weights (9,8,10) and total comparison rank 80. All three types are replicated, and no two weights are equal. The native rank is 34.

For advantage or failure use the exact [cardinality-rigid subset sum criterion](https://github.com/eliottcassidy2000/absolute-shtuka/commit/f402c9a4ea9e8130b256221fd82e97968ec19c28). With multipliers (a,b,c), a bad signed transfer is an integer tuple (x,y,z) in [-4,4] x [-3,3] x [-2,2] with 3ax+4by+5cz=0 but x+y+z nonzero. Every transfer in the box is realizable as the difference of two selectors by taking positive and negative parts.

At (a,b,c)=(3,2,2), reduce 9x+8y+10z=0 modulo 9. It gives z=y modulo 9, hence exactly z=y by the box. Then x=-2y, so cardinalities always agree. For optimality, the following table includes all positive (a,b,c) with 12a+12b+10c<=80. Each row except the proposed optimum has the displayed exact collision; the short bounding inequality makes the certificate exhaustive.

```
a b c | x y z
1 1 1 | -4 3 0
1 1 2 | -4 -2 2
1 1 3 | -4 3 0
1 1 4 | -4 -2 1
1 1 5 | -4 3 0
1 2 1 | -2 2 -2
1 2 2 | -4 -1 2
1 2 3 | -3 3 -1
1 2 4 | -4 -1 1
1 3 1 | -4 1 0
1 3 2 | -4 1 0
1 3 3 | -4 1 0
1 4 1 | -2 1 -2
1 4 2 | -4 2 -2
2 1 1 | -3 2 2
2 1 2 | -4 1 2
2 1 3 | -3 -3 2
2 1 4 | -4 1 1
2 2 1 | -4 3 0
2 2 2 | -4 3 0
2 2 3 | -4 3 0
2 3 1 | -4 2 0
2 3 2 | -4 2 0
3 1 1 | -2 2 2
3 1 2 | -2 2 1
3 1 3 | -3 3 1
3 2 1 | -2 1 2
3 2 2 | pass
4 1 1 | -1 3 0
4 1 2 | -2 1 2
```

The valid weight vector is an arithmetic progression, so the middle weight is a natural modulus and every possible adjacent-weight imbalance is too short to wrap. This suggests looking for short centered weight vectors inside stoichiometric divisibility constraints, rather than equalizing weights or leaving some types unchanged. The certificate concerns only type-constant one-operator unweighted recovery. It does not minimize individually varying copies or several simultaneous operators, and it neither modifies nor rebuilds Lean.
