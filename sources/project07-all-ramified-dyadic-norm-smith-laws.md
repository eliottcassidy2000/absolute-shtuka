# Project 07: the norm-conditioned Smith law at every ramified dyadic quadratic face

Extend the [single-field norm-conditioned example](https://github.com/eliottcassidy2000/absolute-shtuka/commit/32672f8f63c036beb995e9e7626eb467a1d8e7b0), using the [conjugate slope condition](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e244d3401ac5826615a62613543f0998c11a4b8a) and the [joint affine operator ledger](https://github.com/eliottcassidy2000/absolute-shtuka/commit/853c1dcf9b28b3c981b5ca40fe0fbb454aceb344). The even-pole norm law has two genuinely different shapes. In the second, the norm does not even determine the first parity of the transverse coordinate.

Write E=Q₂(√D). Representatives for the six ramified classes are D=2,6,10,14 and D=3,7. Indeed a square class is determined by valuation parity and odd unit mod 8; the remaining nonsquare class is represented by 5, whose integral generator (1+√5)/2 has irreducible reduction X²+X+1 and yields the unramified quadratic. For even D use π=√D; for odd D=3,7 use π=1+√D. Both have Eisenstein minimal polynomials. Normalize v_E(π)=1; the different r=v_E(τπ−π) is 3 for the even D and 2 for the odd D.

Fix an even pole depth d>0 and choose a uniform shift of that depth by β=2^(-d/2)(u+zπ), with u independently Haar odd and z Haar integral. Condition the unit norm A=N(u+zπ) on any admissible fixed residue modulo 2^h, h≥3. The middle Smith exponent is L=min(d,s,r+2v₂(z)), where s is the slope-collision depth. For a **conjugate integral slope** one requires s≥r and s≡r mod 2. The inverse bill in degree at most n is n(s+d−L). At odd pole depth the coefficient rule already fixes L, so no norm condition can alter the bill on a nonempty fiber.

## Even radicand: a parity selector

For D even the norm equation is u²=A+Dz². There are four roots modulo 2^h exactly when the right side is 1 mod 8, and otherwise none. This condition is A≡1 for even z and A≡1−D for odd z. The norm class determines z parity, and higher digits do not change the conditional law of z. Thus v₂(z)=0 in the non-1 class; in class 1 the law is 1+G, where Pr(G=j)=2^(-j−1) for j≥0. The admissible non-1 class is 7 for D=2,10 and 3 for D=6,14.

## Odd radicand: an equal mixture

For D=3 or 7 put x=u+z, so the norm is x²−Dz² and x,z have opposite parity. Given A:
- For even z, x is odd. The equation x²=A+Dz² has four roots exactly for z≡0 mod 4 if A≡1 mod 8, or z≡2 mod 4 if A≡5 mod 8. Given the even branch, z is uniform in its class.
- For odd z, x is even. Solve instead z²=(x²−A)/D. There are four roots exactly when x²≡A+D mod 8, prescribing one of the two even classes mod 4. This branch only needs the valuation v₂(z)=0, not a uniform distribution of its odd z values.
- No other norm class is possible: odd-square and even-square residues are 1 and {0,4} modulo 8. Either allowed class gives 2^(h−2) free choices in each branch, each with four solutions. Hence the two branches have equal probability for **every** admissible residue, without any further norm digits changing the valuation law.

Consequently for norm 1 mod 8 the law of v₂(z) is the equal mixture of 0 and 2+G. For norm 5 mod 8 it is the equal mixture of 0 and 1. Unlike the even-radicand case, there is no deterministic leading parity bit in either norm class.

## Exact source-compatible illustrations

Take d=8 throughout. For even D use s=9 (rather than 8, because a conjugate slope has odd collision depth here). For each non-1 norm class the degree-one inverse bill is 14; for class 1 it is 12,10,9 with probabilities 1/2,1/4,1/4. For odd D, s=8 is allowed: class 1 gives 14,10,8 with probabilities 1/2,1/4,1/4, while class 5 gives 14 and 12 equally. The slope values can be attained by choosing a with π-coefficient 2^((s−r)/2). For a source-style normalization the marked integral coefficient can be selected as −kβ with v_E(k)≥d.

Replay at h=6: enumerate u odd and z arbitrary modulo 64. Compute A=u²−Dz² for even D or A=(u+z)²−Dz² for odd D. Every allowed A has 128 representatives. For odd D, class 1 has multiplicities 64,32,32 at bills 14,10,8; class 5 has 64,64 at 14,12. For even D use the same counts 64,32,32 at 12,10,9 or a single count 128 at 14. This classifies the local full-operator sampling law, not a specific polynomial's denominator or global descent.
