# The different is the exact wild surcharge in quadratic swap descent

Extend the [quadratic norm and tame-motion test](https://github.com/eliottcassidy2000/math/blob/bea9fc3f492daa8a5a1977baca21fb4b3271d217/research/quadratic-swapped-board-norm-descent-and-minimum-lattice-motion.md) to every quadratic extension of characteristic-zero local fields, including the dyadic wild case. Let L/K be the extension, involution s, and J(x)=lambda/x for lambda in K minus 0 and 1. Assume a norm solution z with z s(z)=lambda, exactly the generic projective obstruction already established. Normalize v_L on the extension; write delta for the exponent of the different of L/K. Then the smallest Smith gap of a projective frame h satisfying s(h)=h∘J is

```
|v_L(z)| + delta  =  |v_L(lambda)|/2 + delta.
```

**Proof.** For any projective solution H we have s(H)=u H J and N(u)lambda=1. Multiplying H by a scalar can normalize u=1/z by quadratic Hilbert 90: the ratio of the two multipliers has norm one. Explicitly, if t has norm one and t≠−1, (1+t)/(1+s(t))=t; for t=−1 use any nonzero trace-zero element. Thus in each row the second entry is z times the conjugate of the first. Write
```
H = [ a    z s(a) ]
    [ b    z s(b) ] .
```
Invertibility means a,b are a K-basis of L. Swap the rows if needed so v_L(a)≤v_L(b), and set alpha=b/a. The smallest entry valuation is v_L(a)+min(0,v_L(z)), and det H=z a s(a)(s(alpha)−alpha). The Smith gap is therefore |v_L(z)|+v_L(s(alpha)−alpha).

It remains to minimize the last term over integral alpha not in K. In the unramified case, take a lift of a residue not fixed by conjugation, which gives zero. In the ramified case choose an extension uniformizer pi. Every integral alpha is A+B pi with A,B integral over the base: the two summands have valuations of opposite parity, so cancellation cannot make a nonintegral coefficient integral. Thus s(alpha)−alpha=B(s(pi)−pi), whose valuation is at least v_L(s(pi)−pi), with equality for alpha=pi. This is precisely the different exponent (the derivative at pi of its monic quadratic minimal polynomial). Taking a=1 and b=pi attains the bound; no choice of a different norm solution changes v_L(z).

**Examples.** In Q_2(sqrt(2))/Q_2, the surplus is 3 because conjugation moves pi=sqrt(2) by 2pi. In Q_2(i)/Q_2, pi=1+i has conjugation displacement 2i, giving surplus 2. Taking lambda=4, with norm solution z=2, costs respectively five and four steps; the dyadic unramified quadratic costs one. Thus determinant parity by itself underprices at least one wild case. The calculation gives a local optimization and does not choose one global projective frame to be simultaneously optimal at all primes.
