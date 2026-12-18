# Sharp fault distance for the odd-prime oriented triangle register

Extend the [prime-alphabet physical construction](split-witt-prime-alphabet-homometric-triangle-register.md) from reconstruction to minimum distance. Let V=F_p^r with p odd and N=|V|>=19. Use the complete **ordered** triangle bank (x,y)∈V² and the report g(x)+g(y)−g(x+y), with g(0)=0. The exact distance on phases modulo linear functions is **3N−5**. Equality occurs precisely for a single changed nonzero point, up to the linear gauge and the choice of nonzero amplitude. This is the ordered bank, including repeated roles; merging duplicate physical measurements does not preserve this distance.

## A close report has a sparse discrepancy representative

Let f be a nonadditive difference of two phases and let ε be the fraction of nonzero reports on its ordered bank. If its weight is at most 3N−5 then ε<3/N<=3/19<1/6. For fixed x form D_x(y)=f(x+y)−f(y). For random independent y,z, D_x(y)=D_x(y+z) if the checks at (x+y,z) and (y,z) both pass. Thus two independent samples of D_x agree with probability at least 1−2ε (the pair y,y+z is uniform). The largest atom has probability at least this much, since the collision probability is at most the largest atom. Let L(x) be that unique majority value.

The identity D_(x+x')(y)=D_x(x'+y)+D_(x')(y) implies L(x+x')=L(x)+L(x'): all three majority statements hold simultaneously for some y, by the union bound 6ε<1. Hence L is linear. If f(x)≠L(x), then its row of triangle reports is nonzero at least a 1−2ε fraction of the time. The support h of f−L therefore satisfies
```
h <= εN/(1−2ε) <= 3/(1−6/N) < N/4.
```

## Count only triangles that hit the discrepancy exactly once

For S the discrepancy support, each of the three roles x,y,x+y lies in S on hN ordered rows; a specified pair of roles lies in S on exactly h² rows. Write T for the number where all three roles do. By inclusion-exclusion the number of rows with exactly one discrepant role is 3hN−6h²+3T. Every such row fails. For 2<=h<=N/4, the concave bound 3hN−6h² is strictly greater than 3N−5 (check the two endpoints; N>=19). Thus the only possible phase at or below the claimed minimum has h=1.

For a single nonzero discrepancy value c at a≠0, exactly 3N−6 rows have one discrepant role. There are three rows with two roles there: (a,0) and (0,a) cancel, while (a,a) reports 2c≠0 since p is odd. No row has three discrepant roles. Hence the exact weight is 3N−5 as claimed. The extra diagonal failure distinguishes the odd-prime count from the characteristic-two count.

Consequently the complete ordered bank corrects arbitrary e erroneous reports and s flagged erasures whenever 2e+s<3N−5, sharply as a uniform worst-case guarantee. This is finite phase recovery in the marked prime-alphabet model, not comparison between arithmetic primes.
