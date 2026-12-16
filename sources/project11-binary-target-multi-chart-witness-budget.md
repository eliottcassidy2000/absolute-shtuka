# Project 11's binary target has an exact multi-chart witness budget

The [sharp two-chart target](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7b50177822ffa4b454e5462d300f2e2aed42b3c4/sources/heraclitus-rational-abc-sharp-asymmetric-binary-target-20261216.md) separates one common target from the cofactors used in its local ideal decompositions. The distinction is literal in the original [P.M34862 source](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M34862.lean#L54-L106): the argument named `key` takes the two homogeneous cofactors afresh when it is applied with Y and X+Y. Here is the exact cost of sharing some of those cofactors across more charts. This is a separate algebra theorem prompted by the source, not an extension of the released abc theorem.

Let K be infinite, 1<=d<q, and L_1,...,L_s distinct projective linear forms in K[u,v]. Seek a nonzero homogeneous fixed target F of degree N, such that for every nonzero homogeneous h of degree at most d one can use **at most k distinct h-cofactors** G for the s conditions
```
F − h G_i is divisible by L_i^q.
```
The assignment of cofactors to charts, including its partition into sharing groups, may depend on h. The residual quotient in each chart is unrestricted. Assume 1<=k<=s.

The minimum degree is
```
k=1:   s q;
k>=2:  max(s d, q ceil(s/k) + d − 1).
```
For k>=2, at that degree the optimal targets are exactly the nonzero homogeneous multiples of product_i L_i^d. For k=1 the optimum is the product of all L_i^q up to scalar.

## Upper bound

Put g=ceil(s/k), and split the s charts into at most k fixed groups of size at most g. For a group I, let P_I=product_(i in I) L_i^q. Having a common cofactor on I is equivalent to membership in the binary ideal (h,P_I).

Take any F of the asserted degree divisible by product_i L_i^d. Write h=C H where C contains all the linear-factor powers of h supported on I. Then C divides P_I and F; H and P_I/C are homogeneous and relatively prime. If H is constant there is nothing to prove. Otherwise their complete-intersection ideal in two variables contains the entire homogeneous component in every degree at least deg H+deg(P_I/C)−1. This follows directly from the two-generator Koszul resolution: at such a degree its quotient Hilbert function is zero. The degree of F/C is at least this cutoff, since N>=|I|q+d−1 and deg h<=d. Thus F/C is in that ideal and F is in (h,P_I), with a single common cofactor on I. Both cofactors can be taken homogeneous of the required degree. For k=1 take F=P_all and G=0.

## Lower bound even for an adaptive partition

First the tests h=L_i^d force L_i^d to divide F for every i; hence N>=sd. If k=1 and N<sq, a common cofactor would force F=hG outright, which cannot hold for infinitely many distinct linear h.

Now k>=2. Suppose N<gq+d−1, and choose a linear form v avoiding all the charts and a complement u. Use certificates h_lambda=(u−lambda v)v^(d−1). Fix any subset I with |I|>=g. If F−h_lambda G=P_I R, then either N<deg P_I and R=0, or R has degree at most d−2. Reducing modulo v^(d−1) **pins R independently of lambda**: P_I is a unit in the local chart u=1 modulo v^(d−1), and the degree of R is small enough for these coefficients to determine it. For d=1 only R=0 is possible in this degree range. Thus, unless F lies in the principal ideal (P_I), there are only finitely many lambda for which that I can share a cofactor: u−lambda v must divide the fixed nonzero residual F−P_I R.

There are only finitely many I. Choose one lambda outside all their exceptional sets (infinite K is used here). Any group of size >=g must now consist of charts i with L_i^q dividing F. Let T be the set of these charts. There must be a large group, so |T|>=g, and the lower-degree tests above imply
```
N >= q |T| + d(s−|T|) >= qg+d(s−g).
```
For k>=2 and s>=2 one has s>g, contradicting the assumed N<gq+d−1. This proves the bound even when the group partition is chosen separately after reading each certificate.

## What this says about the released binary stage

For d=kappa and q=3kappa+2, with k=s (free local witnesses) the cost is max(s kappa,4kappa+1). Thus a third or fourth distinct binary chart still fits the (4kappa+1) target degree; for kappa>=2 the fifth has a genuine new degree cost. In contrast even the two released charts would require (6kappa+4) if one insisted on the same h-cofactor for every input. For three charts and only two h-cofactors, the price is (7kappa+3). The additional forms can be chosen nonzero at a marked torus point, so a product of their powers preserves nonvanishing there. Extending the other local hypotheses or Witt-weight bounds to more charts has **not** been proved here.

The exact algebraic mechanism is therefore **one target and flexible local decompositions**. Keeping the h-cofactor globally identical is strictly more expensive and not something the original binary argument does.
