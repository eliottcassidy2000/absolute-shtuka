# A seven-atom correlated clock beats the independent horizon

Improve the upper bound in the [named harmonics question](https://github.com/eliottcassidy2000/math/blob/ac841f5b1dc8ef44fe0d0da7b7a446948b88e274/research/riemann-artin-named-harmonics-shared-clock-exact-obstruction.md) for spectrum {0,δ,2δ}. Use time units 2π/(7δ), and put equal mass on the seven sites

    (0,4), (1,6), (2,1), (3,3), (4,5), (5,0), (6,2).

The horizon is 9 units, or **18π/(7δ)**, strictly less than 8π/(3δ) for independent inputs. There is no approximation or limiting distribution.

Let S={(0,0), ±(1,0), ±(0,1), ±(1,1)}. Define the hex norm H(a,b)=max(0,a,b)−min(0,a,b). Every difference of two S points has H≤2; conversely S−S contains the entire H≤2 hexagon. (The 12 outer points are the doubles of the six nonzero S points and sums of adjacent nonzero S points.) The map (a,b)↦a+2b modulo 7 sends S bijectively onto F₇: the six nonzero values are ±1,±2,±3. Thus it kills no nonzero difference of S. On the displayed clock the pair of coordinates modulo 7 is (k,2k+4), so each requested nontrivial moment is a constant phase times a complete nontrivial seventh-root sum, hence zero. The seven frequency names fit the seven clock sites exactly.

Seven atoms are a sharp lower bound on the support size at *any* horizon. Under any admissible clock, the seven characters indexed by S are orthonormal in L² of the clock law. If it has seven atoms, its evaluation matrix weighted by the square roots of the masses is square unitary. Each row norm being one forces all seven masses to be 1/7. This does not claim the seven sites are the only possibility.

The horizon 9 is also sharp **within seven-point affine cyclic grid cosets**. Every viable line on the F₇ grid can be written y=sk+c, x=k, since the vertical and horizontal moments rule out constant coordinates. The six residues ±1,±s,±(1+s) must all differ; only s=2,4 pass. For c=0,…,6 the maximum of the sum of the two least nonnegative representatives is [11,12,10,11,9,10,10] for s=2, and [11,10,11,12,10,9,10] for s=4. Any alternative nonnegative representatives only enlarge times. The exact unrestricted correlated horizon is still open.

The hexagonal set of seven frequency names is doing the work here: one modular linear read separates every required pair, whereas taking independent three-point clocks pays for nine joint sites. This is an exact finite spectral comparison, not divisor location or an Artin holomorphy theorem.
