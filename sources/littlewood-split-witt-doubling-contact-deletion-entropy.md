# Independent contact deletions give exponentially many doubled packings

The [doubling lift](split-witt-doubling-lift-preserves-named-contact-matching.md) turns the [closed eight-cube frontier](https://github.com/eliottcassidy2000/math/blob/27034ee395303d7d3ea35781eb4c991c6c31f061/research/split-witt-eight-cube-complete-frontier-and-one-sided-extension.md) into witnesses in larger cubes. In the lifted 21-center, 19-mark template, the independently deletable contacts also give an **exact interpolation and count within the template**. At dimension 16 they give at least 2^67 inequivalent 2560-word binary distance-three packings. Neither 2560 nor the orbit lower bound is asserted to be a global optimum.

Let N=8·2^r for r≥1 and K=2^(N−8−r). The lift from n to 2n has K_step=2^(n−1) copies per named center; multiplying those factors gives K. Starting from the 21-center witness with exactly one contact, the N-cube template therefore has 21K centers, of which 19K are marked, and exactly K independent contact edges. For every 0≤d≤K, the exact largest number of marked centers in a subset of 21K−d centers is 19K+d. There are exactly
```
binom(K,d) 2^d
```
subsets attaining it **inside this fixed named template**.

The reason is that deleting a marked center loses a mark, deleting one endpoint of an intact contact gains one mark, and deleting a second endpoint loses the newly gained mark. Attaining the upper bound requires each deletion to break a distinct intact contact, and this condition is also sufficient. In particular at d=K every survivor is marked and there are 2^K distinct code sets, each of size 20K and minimum distance at least three. Intrashore distance is at least four and cross-shore distance has no remaining one-edges. The group of all Hamming isometries has order 2^N N!, so the number inequivalent even under that full group is at least
```
2^(K−N)/N!.
```
For N=16, K=128, giving the claimed bound and size 2560. More generally a template with c centers and m marks yields the same interpolation, replacing 21,19 by c,m and K edges by (c−m)K/2.

## A named orientation freedom in the doubling map

The standard lift uses (u,u+x) with u even. One can actually prescribe the parity of u independently for each base center x. The output parity remains that of x. Writing v=x+x' and w=u+u', the doubled distance is |w|+|w+v|≥|v|. Within a single base fiber distinct allowed u differ in even nonzero weight, so the distance is at least four. A cross contact at v=e_i lifts by u'=u if the two fiber parities agree, or by u'=u+e_i if they differ, uniquely in either case. No new contact is possible above a base noncontact. Thus the matching and interpolation remain exact, while the contact carries a named bit deciding which physical copy is paired. The orbit count above does not need to count that extra freedom. This is a finite cube construction, not arithmetic descent or a classification of larger-cube frontiers.
