# Positive-density empty-support quartic returns with prescribed splitting

**Unconditional on this comparison family, not a shtuka reconstruction.** Fix any finite assignment of the two *marked* unramified splitting signs at odd primes at least 7. The [marked local-profile construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8642b990474879635703addfc2c65018882065b8/sources/octavic-quartic-rung-local-profile-realization-20261216.md) produces individual witnesses, including a higher-digit fully split class at 7. Here a positive-density subfamily of parameter values realizes the same signs and has strictly increasing, explicitly known absolute field discriminants. In each chosen admissible progression, the number of these fields of discriminant at most Y is asymptotic to a positive constant times Y^(1/8).

## Marked coordinates and the fixed exceptional place

Write r=2s+1, β=(9−r²)/2, and
```
A(s)=s²−2,     B(s)=(s+1)²−2.
```
The original two radicals f_−, f_+ are 4A, 4B. Thus the named comparison field is F_s=Q(sqrt(A),sqrt(B)), with the original unit-coordinate/empty-support realization. Choose one residue class s=s₀ mod Q realizing the prescribed signs by the cited construction. For primes at least 11 we use one chosen class where both radicands are units. At 7 choose one class with both factors units if no full split is prescribed; include a modulus-7 restriction even if 7 was not prescribed. For the fully split case choose s≡9 mod 343: A(9)=79 is a square unit mod 7 and B(9)=98 has 7-valuation exactly 2 and square unit part. Write c=1 in this fully split case and c=0 otherwise. We remove the factor 49^c from B.

For s≥2, A and B are positive, and any odd prime dividing both must be 7: a common root has 2s+1=0 in the residue field, and then A=−7/4. Exactly one factor is even, and its 2-valuation is 1. Divide out the specified 49^c from B and require the resulting two positive factors to have no squared prime divisor anywhere else. They are then coprime squarefree positive integers, both larger than 1 for sufficiently large s, giving an actual degree-four field.

## Elementary simultaneous squarefree density

At any odd prime ℓ outside Q the two quadratics have either zero or four distinct roots modulo ℓ²: there are four exactly if ℓ≡1 or 7 mod 8. The roots of either quadratic lift uniquely and they cannot overlap outside 7. Therefore the candidate density among all integers is
```
D_Q = (1/Q) product_{ℓ odd, ℓ∤Q, ℓ≡1 or 7 mod 8} (1−4/ℓ²).
```
The squarefree conditions at finitely many such primes are independent by CRT, and the product converges to a positive number. To justify passing to all primes it suffices to bound the omitted large-square tail. This is the quadratic-squarefree sieve of the kind studied in [Square-free values of quadratic polynomials](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/F7023D0C01F0F50F6BDDCB6586475B63/S0013091508000989a.pdf/div-class-title-square-free-values-of-quadratic-polynomials-div.pdf), but the required bound for these two polynomials has a short proof:

* For z<ℓ≤X^(2/3), at most two residue classes modulo ℓ² divide either individual quadratic. Over s≤X, summing O(X/ℓ²+1) gives O(X/z+X^(2/3)).
* For ℓ>X^(2/3), write x²−2=mℓ² with x=s or s+1. Then 0<m=O(X^(2/3)). A square m yields no solution to (x−sqrt(m)ℓ)(x+sqrt(m)ℓ)=2. Otherwise work in the real quadratic field Q(sqrt(m)). The element α=x+ℓ sqrt(m) is integral, totally positive, has norm 2 and sits in [1,2(X+1)]. Its ideal has norm 2, so there are at most two possible ideals. For each ideal, two totally positive generators differ by a totally positive unit of norm one; distinct such unit multiples have logarithmic separation at least log((3+sqrt(5))/2), since any such unit u>1 satisfies u+u^(-1)∈Z and at least 3. Thus each m contributes O(log X) uniformly, for a tail O(X^(2/3) log X).

The same bounds work after intersecting the progression. The finite-prime densities tend to D_Q, and taking the upper limit of the omitted proportion and then z→∞ proves the exact D_Q density. No simultaneous prime-values conjecture or squarefree-values conjecture for a general quartic is used. The point is to count large squares in each **quadratic** separately, while preserving the shared exceptional place.

## Discriminants, distinctness and counting by Y

Write A′=A and B′=B/49^c on the chosen subfamily. The absolute discriminant is
```
Disc(F_s) = 64 (A′B′)² = 64 [ (s²−2)((s+1)²−2) / 49^c ]².
```
Indeed, the three quadratic subfields have squarefree radicands A′, B′, A′B′. At 2 the even radicand, odd radicand and their product have fundamental discriminant exponents 3, 2 and 3: the odd radicand is 7 modulo 8, unchanged by division by 49. At every odd prime dividing A′B′ the discriminant exponent is 2, since the factors are coprime; 7 is excluded by construction. This is also consistent with the [full even-return discriminant calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5b2581f1ae3403b9644815799714af5c382b18ac/sources/octavic-even-return-exact-odd-ramification-discriminant-20261216.md). The product increases strictly with integer s≥2, so different retained s give different absolute discriminants and nonisomorphic fields without forcing a fresh prime one at a time. Consequently the asymptotic in this squarefree subfamily is
```
# { F_s : Disc(F_s) <= Y } ~ D_Q (49^c/8)^(1/4) Y^(1/8).
```
This is a count of fields **inside the selected progression and squarefree subfamily**, not a total count of octavic comparison fields. At s=9 the radicands reduce to 79 and 2, and the discriminant is 256·79², with 7 fully split.

## Archival transfers and source boundary

- [Pollock local densities](https://github.com/eliottcassidy2000/math/commit/a2195afef8d952724e9aca95c241e797c17dd0c9) separate a finite residue envelope from an actual global integer result. Here the quadratic norm-2 tail is precisely what upgrades the local Euler product to a density theorem; this does not settle Pollock.
- [Gaussian divisor symmetry](https://github.com/eliottcassidy2000/math/commit/6817e646015f0bd2c1da926d9ef12aeeeffcb124) converts a common divisor assignment into a unit quotient. In this different setting each ideal of norm 2 permits one unit orbit, and uniform spacing controls the large-square range.
- [Synchronized Type-II rows](https://github.com/eliottcassidy2000/math/commit/8ea158c6390a49d667a430eb8957418519bde9fc) preserve multiple named local congruences under CRT. Here the congruences prescribe Frobenius signs, with a higher digit at 7 that cannot be dropped; this is not a type-II Egyptian-fraction bound.

This reads the arithmetic of the exact comparison family. It does not replace the source Lean declarations, build Lean, make the four coordinates simultaneous rational-ratio powers, or construct the full absolute shtuka.

## Finite arithmetic replay

```js
function sf(x){
 for(let p=2;p*p<=x;p++)if(x%p===0){x/=p;if(x%p===0)return false;}
 return true;
}
const fd=x=>x%4n===1n?x:4n*x;
function test(s,c){
 let a=s*s-2,b=(s+1)**2-2;
 if(c&&b%49!==0)throw Error('bad seed');
 b/=49**c;
 if(!sf(a)||!sf(b))return false;
 const A=BigInt(a),B=BigInt(b);
 const old=fd(A)*fd(B)*fd(A*B), direct=64n*(A*B)**2n;
 if(old!==direct||a<=1||b<=1||a%7===0||b%7===0)throw Error('fixture '+[s,c]);
 return true;
}
let totals=[0,0];
for(let s=2;s<=10000;s++){
 if(s%7===0&&test(s,0))totals[0]++;
 if(s%343===9&&test(s,1))totals[1]++;
}
if(String(totals)!=='1373,29')throw Error(totals);
```
