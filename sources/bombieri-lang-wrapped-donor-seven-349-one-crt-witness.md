# One marked donor lift at 7 and 349 simultaneously

The [four-vertex wrapped donor chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d6a27fc7f523cceb1e62d1d2f6615b406105ce27/sources/bombieri-lang-seven-clock-wrapped-donor-arbitrary-depth-source-gate.md) with digits 1,3,3 has exact obstruction F(B)=B²+3B+3, where B=(2^g−1)². Its lack of a rational solution does not go away after adding a second prime. The same orientation, the same digits, the same marked frame, **and the same Lean size g** pass any prescribed depths N at 7 and M at 349 simultaneously. Only g changes when a requested precision grows.

Restrict g=4+348t. This retains degree 4 and keeps a=2^g−1 divisible by 3, so the source coefficients a, 1/a and aε/3 all pass the same gate. At t=0, B=225 and F(225)=7²·3·349. Modulo 7 and 349, respectively, the two selected B-roots are 1 and 225; they are simple since F′(1)=5 and F′(225)=453. Meanwhile direct modular arithmetic gives

- 2^348 ≡ 1+4·7 mod 7²;
- 2^348 ≡ 1+325·349 mod 349².

Thus for either p in {7,349}, t modulo p^(depth−1) runs bijectively through the p-adic principal unit choices of (2^348)^t at that depth. This follows by successive binomial lifting: increasing t by p^j changes exactly the next digit by a nonzero multiple. Multiplying by 16, subtracting 1, and squaring is invertible on the selected local branch because the relevant derivatives 16 and 2a are units. The simple F-root therefore prescribes a single congruence on t at either place. CRT combines these two congruences on the same integer t without changing the comparison labels.

For instance at N=3 and M=2 the congruences are t≡7 mod 49 and t≡279 mod 349. The least common t is 7,259, giving g=2,526,136 and Q=7³·349²=41,777,743. The centered integral witness uses Y_A/X_A²=0, Y_E/X_E²=−1 and C=Y_D/X_D²=2,582,326. All four vertices use this *one* integral witness modulo Q. In general choose C as the centered representative of B/3 modulo Q. The same positive quadratic identity 9(C+1/2)²+3/4 divisible by Q gives a square-root height floor in the product Q, not just in the larger individual prime power. The upper bound remains |C|≤(Q−1)/2. Completing the square also shows the obstruction is the chosen square-root branch of −3, rather than the mere existence of square roots separately.

Minimality of g above is only in the chosen progression and branches. This gives common local consistency at an arbitrary pair of depths, not an integral characteristic-zero solution.
