# The first extension with a root determines the whole binomial Frobenius menu

For the [minimal binomial wing](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4afacfcf886902b8df4f6c4ea5b7b60434d91616/sources/project11-minimal-binomial-packet-local-frobenius-menu.md), keep the selected unramified prime p and wing degree t with p∤t. On its distinct **noncentral** roots Frobenius is the affine map f_b(x)=p x+b on Z/t. There are exactly **τ(gcd(p−1,t)) distinct cycle inventories** as b varies. More strongly, the smallest j>=1 with a noncentral root over F_(p^j) already determines the whole inventory. Do not include the always-present central root in this measurement.

## Formulas and proof

Put g=gcd(p−1,t). For each prime ℓ|t let E=v_ℓ(t), A=min(E,v_ℓ(p−1)), and B=min(A,v_ℓ(b)), using infinite valuation at zero. If B=A the local offset is removable by a translation: multiplication by p−1 has image precisely the multiples of ℓ^A. If B<A, a local fixed point of f_b^j must satisfy
    (p^j−1)x = −b S_j mod ℓ^E,  S_j=1+p+...+p^(j−1).
Since p^j−1=(p−1)S_j and B<v_ℓ(p−1), this is solvable exactly when v_ℓ(S_j)>=E−B.

For odd ℓ, and for ℓ=2 with p≡1 mod4, the binomial lifting identity gives v_ℓ(S_j)=v_ℓ(j) whenever A>0. Thus a nonremovable offset requires precisely ℓ^(E−B)|j. At ℓ=2 with p≡3 mod4, A=1 and the only nonremovable B is zero. Odd j fails and an even j works precisely when v_2(j)≥max(1,E−v_2(p+1)+1), by applying the lifting identity to p². This is the only exceptional exponent rule. A removable offset imposes no divisibility requirement at all.

The smallest j is therefore the product of these prime powers. From its valuation at each ℓ one can tell whether the offset is removable, and if not exactly B; even in the exceptional dyadic case there is only one nonremovable possibility. Hence the first extension recovers gcd(b,g). That gcd also classifies the affine maps up to affine conjugacy: translations change b by a multiple of g, units in Z/t act by scaling b modulo g, and the unit group mod t surjects onto the unit group mod g. Equal gcds therefore give conjugate maps, and different gcds have distinct first extension degrees. This proves the stated τ(g) count.

An explicit all-depth reconstruction is
    Fix_j = gcd(p^j−1,t)  if gcd(p^j−1,t)|bS_j, else 0,
and the number of j-cycles is (1/j) Σ_(d|j) μ(j/d) Fix_d. The first extension is one integer mark, not a list of all rational point counts.

## Example and scope

At p=7,t=72, g=6. The nonremovable 2-part requires only one binary step in the extension (even j), whereas the nonremovable 3-part requires j divisible by 9. The four first-extension degrees are **1,2,9,18**. The three nontrivial cases all have zero noncentral rational roots, yet the first existence read separates all of them. This certifies a local arithmetic menu; it does not identify a terminal Project 11 auxiliary witness or descend the geometry on Spec Z.

Three related carriers: the [Pell exact-prime clock](https://github.com/eliottcassidy2000/abstract-structures/blob/76164b97bc1d63f66a8fd2d0105df5e4d98a133e/abstract-concepts/fourth-power-pell-seed-and-exact-mark-tower.md) uses the same lifting split between order and depth; [primitive-root action versus active field](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/primitive-root-action-to-active-field-preservation.md) distinguishes a grouped return from the real field; and the [Paley quadratic observer](https://github.com/eliottcassidy2000/abstract-structures/blob/main/tournament-frobenius-local-switches/projective-paley-quadratic-class-reads.md) explains why labeled conjugacy, not equal aggregate counts, is the natural target. Here the precise transfer is the smallest extension degree, not just a shared carrier.
