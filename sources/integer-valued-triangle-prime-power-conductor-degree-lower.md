# Higher prime-power carry costs more degree than the first digit gap

The [global conductor construction](https://github.com/eliottcassidy2000/math/blob/6cf202129b67f26be12542974c8810c35c3e50ad/research/integer-valued-triangle-global-carry-conductor.md) realizes every conductor. The sharp first-appearance degree for input digit loss is not the sharp first-appearance degree for the stabilized conductor. In one variable, conductor divisible by p^e, e≥2, requires
```
degree >= 2p^e − p^(e−1).
```
For p=2,e=2 this is sharp: degree six suffices and the global conductor is exactly four.

## Bound from the highest unit Newton coefficient

Suppose d<2p^e−p^(e−1), and write h=Σ a_n binom(X,n), a_n integers. Write c_i for the Newton coefficients of h'. By the [derivative order formula](integer-valued-triangle-eventual-carry-orders-smith.md), an order divisible by p^e forces v_p(c_0)≤−e. Since d<p^(e+1), all derivative denominators lose at most e. Hence v_p(c_0)=−e and every nonconstant derivative coefficient must be integral, or the negative valuation β would lower the order.

The constant derivative coefficient is Σ_{n>=1} (−1)^(n−1) a_n/n. A pole of order e requires a unit coefficient at an index divisible by p^e. Below the degree bound the only such index is p^e. Let n be the largest index with a_n a p-unit, so n>=p^e. In the derivative coefficient at positive index i=n−p^(e−1), the contribution of a_n has valuation −(e−1). Contributions from smaller indices have denominators j<p^(e−1), so have strictly higher valuation. Contributions from larger indices are divisible by p in their numerator, and their denominators satisfy j<=d−n+p^(e−1)<p^e, so again have strictly higher valuation. There is no cancellation. Thus c_i is nonintegral, a contradiction.

## Smallest conductor four

Take
```
h(X) = binom(X,4) + 2 binom(X,6).
```
Its derivative Newton coefficients from index 0 to 5 are
```
−7/12, 11/15, −1, 5/3, −1, 2.
```
At 2 only the constant has a pole, of order two, giving carry order four. At 3 the constant pole is matched by a nonconstant pole, so no carry obstruction survives. At 5 the constant is integral, so again none survives. Other primes do not enter. The polynomial is integer-valued by construction. Hence degree six is minimal for global conductor four, even though degree four first exhibits a two-digit phase loss.

This is a degree bound for the exact stabilized polynomial comparison, not a height inequality for arbitrary arithmetic shtukas.
