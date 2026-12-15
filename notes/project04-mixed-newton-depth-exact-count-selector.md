# The exact extra count needed after a mixed-degree Newton read

The [nonsplit Newton calculation](https://github.com/eliottcassidy2000/math/blob/3ff7524fc355c2b5c502c99e9e75bbd78ce2fba2/research/ramanujan_project04_nonsplit_newton_sharp_packets.md) exhibits two different unweighted valuation lists with the same characteristic polynomial. The loss occurs because a factor of degree d contributes an entire packet of d identical slopes. Here is an exact information bound for recovering the *unweighted* list from the degree-weighted histogram, without trying to recover the factor names. The model is the histogram represented by the Newton polygon, not all characteristic coefficients.

## Two degree types

Suppose there are n_1 factors of degree d_1 and n_2 factors of degree d_2, where d_1<d_2. At each depth t (including a clipped terminal bin if desired), let (x_t,y_t) count the two types. The normalized Newton read gives w_t=d_1 x_t+d_2 y_t. Let
```
g=gcd(d_1,d_2), A=d_2/g, B=d_1/g,
T=min(floor(n_1/A), floor(n_2/B)).
```
The exact minimum *uniform extra alphabet per depth* is T+1. Exactly one additional binary bit suffices for the (degree-1,degree-1,degree-2) counterexample, and none can suffice in that model. The bound here allows the decoder to use the other depths' weighted values and both global type totals.

For a given depth solve the integer equation in the box [0,n_1]×[0,n_2]. All feasible pairs lie on a consecutive integer interval of the line (x,y)=(x_0,y_0)+s(A,−B). Its length is at most T+1. The nonnegative index s from its first feasible point is the extra mark. The unweighted count x+y changes by A−B on a step, so all indices in the interval differ. Conversely put (sA,(T−s)B) at the first of two depths and its componentwise remainder at the second. For every s=0,…,T both weighted depths and the global totals agree; the first depth's unweighted count takes T+1 different values. Thus even a *joint* repair of that two-bin family needs T+1 reports. The selector uses no splitting identities between fields, just the marked degrees.

If the only allowable extra test is the unweighted count mod M, it works **exactly when**
```
M/gcd(M,A−B)>T .
```
A nonzero collision difference is j(A−B) for 1≤j≤T and all these differences occur in the two-bin witness. Hence the smallest alphabet T+1 and the smallest raw residue modulus can differ: for degrees 1 and 3, with three degree-one factors and one degree-three factor, T=1 and the smallest residue modulus is 3 even though the interval index is one bit.

## More degree types

For each weight w form the attainable count set
```
S_w = {sum_i x_i : 0≤x_i≤n_i, sum_i d_i x_i=w}.
```
The exact uniform selector alphabet is max_w |S_w|: encode the unweighted count by its order within S_w. The complementary two-depth construction applies to each vector attaining a different count in a fixed S_w, proving the lower bound with the entire weighted histogram and type totals held fixed. Thus the ordinary characteristic read loses no unweighted histogram information precisely if every S_w is a singleton. A bounded packing recurrence follows by taking the support of product_i (1+u v^(d_i)+…+(u v^(d_i))^(n_i)): v records degree-weight and u records the requested unweighted count. Only supports matter, not the number of arrangements realizing one pair of exponents.

This is related to the [marked Newton depth register](https://github.com/eliottcassidy2000/absolute-shtuka/blob/688680c55ac65edfb65e621a6b3834a8041e63dd/notes/project04-norm-to-newton-precision-after-comparison-base-change.md), but separates the loss from mixing unequal packet sizes from the coefficient precision needed to read an ordinary Newton polygon. It does not recover the named factors or assert that a selector survives the released Witt elimination.

## Optimal single-Newton-operator replication for two types

In the [modular replication repair](https://github.com/eliottcassidy2000/absolute-shtuka/commit/f402c9a4ea9e8130b256221fd82e97968ec19c28), changing the number of copies of each block changes the slope weights. For two degree types there is an exact smaller search, with no need for a common comparison modulus. Let effective weights be p=d_1 a and q=d_2 b for positive integral copy counts a,b. The unweighted histogram is universally recoverable iff
```
p=q, or q/gcd(p,q)>n_1, or p/gcd(p,q)>n_2.
```
This follows from the same primitive transfer vector as above, with effective degrees in place of d_1,d_2. It is necessary even if the whole replicated characteristic polynomial is observable: realize the two depths by the central scalars 1 and pi, for which the characteristic polynomial only depends on their total effective weights.

Minimize rank n_1 p+n_2 q. **An optimal bank either equalizes both weights at lcm(d_1,d_2), or leaves one entire type at one copy.** If the inequality using q holds, decreasing a to 1 can only decrease gcd(p,q), so it does not break that inequality. The direction using p is symmetric. For equal weights take the least common multiple. The two one-copy lanes are one-dimensional integer searches and can stop at the equalized rank bound. For instance (d_1,d_2)=(2,3) and (n_1,n_2)=(3,2) collide at native weights (2,3); weights (4,3) give optimal rank 18 instead of the equalized rank 30. The first suitable inverse-modulus choice L=7 instead gives rank 54. This is a statement about integral block replication with a fixed mark per degree type, not about changing the field or allowing fractional copies.
