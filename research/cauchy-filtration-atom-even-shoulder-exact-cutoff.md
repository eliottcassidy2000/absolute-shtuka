# Exact even-dimensional rigidity cutoff for a maximal hidden sum atom

Combine [Shannon's conditional rigidity](https://github.com/eliottcassidy2000/abstract-structures/blob/9888138a4e12bb2e14cdc718ec6082f952daecd7/research/shannon-sum-filtration-even-shoulder-rigidity.md) with [the parity trade outside the half-unit shoulder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f7688aa03a0394be48ca9b95cd5cb061aa7205fb/research/cauchy-filtration-atom-odd-dimension-rigidity-exact-cutoff.md).

**Theorem.** In even arity r=2m>=4, with every proper marginal independent uniform on [0,1), the maximal atom at threshold c has a unique extremizing law exactly when |c−m|<=1/2. That law is the modular coupling. Outside the interval the parity trade supplies a continuum of extremizers (at or beyond the trivial endpoints the atom is zero anyway). Together with Euclid's central polynomial argument and the parity trade, odd arity has the corresponding exact interval [floor(r/2),ceil(r/2)].

## The small cube does not need a high-degree polynomial

Reflect coordinates if necessary and write c=m+eta, 0<eta<=1/2 (eta=0 is the known central case). As in Shannon's proof, conditioning on coordinate x_i=t gives a conditionally extremizing odd-arity law for c−t almost everywhere: integrating its unit-band upper bound gives exactly the full unconditioned bound. For t>=eta and t<1 the conditional threshold lies in [m−1,m], the sharp interval in odd arity r−1. So the candidate extremizer and modular law agree outside C=[0,eta)^r. In particular their restrictions to C have the same proper projected measures, by subtraction of the common exterior measure. All following expectations are under those restrictions.

For every i let T_i=S−x_i. In the modular law on C, T_i must lie in one of the intervals

    I_j = (c+j−eta, c+j],    j integer,

because S lies on a layer c+j and x_i<eta. This property of T_i holds for the other law as well from its projected measure. **The interval label is independent of i** in either law: any two T_i differ by |x_i−x_l|<eta, whereas consecutive intervals are separated by at least 1−eta>=eta. Thus the event of having label j within C is measurable from *each* proper chart and has the same projected measures in both laws.

On that event the modular law has S=c+j. Each monomial of (S−c−j)^2 uses at most two coordinates, so integrate it using a proper chart retaining those coordinates and the common label event. These integrals agree with their modular counterparts. Hence the variance certificate has value zero on label j for the other law too, and forces the same sum S=c+j. This works for every label, including at eta=1/2, where the strict within-cube difference still separates intervals. We conclude S≡c mod 1 everywhere. The first r−1 weights have their prescribed independent law, forcing the last one to be frac(c−sum_{i<r}x_i), which proves uniqueness.

The key is to read the layer from a *separated proper-coordinate interval* before applying the second moment, not to fit a polynomial vanishing at every layer at once. The parity trade begins strictly beyond this interval, so there is no shoulder left undecided. This proves only a measure-algebra rank model result, not an arithmetic comparison or descent.
