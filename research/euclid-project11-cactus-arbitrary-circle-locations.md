# The finite rotating optimum survives arbitrary positions and class weights

The [finite cactus price relaxation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3d02b973a1211c3df72a77f116c28d07f575777e/research/euclid-project11-cactus-finite-class-quadrature-deficit.md) leaves open whether unequal class weights improve the rotating construction. The answer is **no within the full circular-distance model**, even if the class positions need not be equally spaced and the resulting matrix is not circulant.

Place m classes at distinct points x_i in cyclic order on R/Z. Let a_i=x_(i+1)−x_i cyclically, so a_i>0 and Σa_i=1. Write d_ij=(x_j−x_i mod 1), in [0,1), and let the normalized price matrix be T_ij=K^d_ij. The diagonal is one, and the cross-ratio is at most K: between two columns, all rowwise log-price differences are either their cyclic separation or that number minus one. Allow arbitrary positive class weights ν_i summing to one, and define the weighted cost of one common column by C_j=Σ_i ν_i T_ij.

Moving from column j to j+1 adds a_j to every log-price, except in row j+1 where one wrap is subtracted. Thus
```
C_(j+1) = K^a_j C_j − (K−1)ν_(j+1).
```
Summing the updates once around the circle gives the exact flux identity
```
Σ_j (K^a_j−1) C_j = K−1.
```
Consequently, for **every** choice of positions and weights,
```
min C_j ≤ (K−1)/Σ_j(K^a_j−1)
        ≤ (K−1)/[m(K^(1/m)−1)].
```
The second inequality is Jensen. For any fixed nonuniform positions, the first bound is itself sharp: choose ν_(j+1)=(K^a_j−1)/Σ_i(K^a_i−1). The update then has the constant solution C_j=(K−1)/Σ_i(K^a_i−1). It is the actual solution because the homogeneous one-turn multiplier is K>1, hence there is only one periodic solution. The global equality case for distinct positions has equal spacings and equal weights. At K=1 every cost is one.

Thus the apparent gain from nonuniform quadrature is not realizable in this particular compatible family. Any broader finite optimization improving the rotating value must use a normalized log matrix not representable by such circular differences. This is a priced cactus result, not integral descent.
