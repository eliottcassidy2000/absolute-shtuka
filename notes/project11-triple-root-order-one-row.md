# One Fourier row retains the six orders at a balanced cubic cusp

In the [synchronized cubic gate](https://github.com/eliottcassidy2000/math/blob/e859af322b7659fc4a8816b3400c09cfd8364534/research/project11-synchronized-coset-witt-triple-root-cubic-gate.md), fix a nonzero balanced split point at p≡1 mod 3, p>3. Keep the three *named* cosets and write their names b_i as the averages of the h-th powers over each coset, as in the [oriented double-root chart](project11-double-root-oriented-selector-precision.md). Let a=S/3, j>0 be the common collision depth, and let ω be a chosen primitive cubic Teichmüller root. Introduce a separate row

    F = b_0 + ω b_1 + ω² b_2,
    D = (b_0−b_1)(b_0−b_2)(b_1−b_2).

The second expression D is an optional safeguard. At depth j the rescaled roots have residues s,ωs,ω²s for a nonzero s, and 1+ω+ω²=0 makes F divisible by p^j for all orders. Modulo p, the digits F/p^j for the six orders are the three distinct nonzero values 3s,3ωs,3ω²s for one cyclic orientation and zero for the other cyclic orientation. Thus F alone distinguishes rotations on only one orientation. The usual alternating sign D alone distinguishes the two orientations, not the rotations.

There is a **single row** that distinguishes all six. Use weights (1,−1,0):
    G=b_0−b_1.
The six first digits are ±s(1−ω)ω^k for k=0,1,2. They are distinct for every p≡1 mod 3, including p=7, since −1 has order two and does not lie in the order-three subgroup. This row is also the difference of the two named coset power averages and uses no Teichmüller coefficient ω in its definition. At precision p^(j+1) it distinguishes all six orders relative to the fixed unordered roots. No polynomial with integral coefficients evaluated on the three names can distinguish any of these orders at precision p^j, since all the names are equal there. The bound is exact.

The rescaled cubic unit is separately read from the symmetric coefficient at precision p^(ν+3j+1), where ν is the Bernoulli precision cost; the exact order can be read earlier with the named difference. If the given chart already proves the balanced cusp relation, the two observations can even be combined: the first digit g of G/p^j satisfies g³=−(1−ω)³ a·v or its negative depending on the order, where v is the leading unit of u/p^(3j). Squaring gives a phase-independent check, but does not determine v without its sign. Thus the cubic coefficient and the order should remain different fields when both are requested. This proves a comparison in the marked local fixture; the released Project 11 scalar has not been shown to admit the new named row.
