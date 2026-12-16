# Two unequal conjugate poles: every denominator depth from 8 through 14

In the degree-eight Project 07 conjugate frame over Q(√17) at a split prime above 2, keep pole depths (2,1), the unit leading monomial (UV)^4, the two named degree-seven coefficients, and the translating point all fixed. Allow the *other* degree-seven and lower coefficients to vary integrally subject to conjugate symmetry. The exact attainable local polynomial denominator depths are **8, 9, 10, 11, 12, 13, 14**. This does not contradict the [9–12 interval](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba1060c3dd6dec93e6673817f21cb15cb1226366/sources/project07-split-shift-sharp-nine-digit-floor.md), which fixes **all** degree-seven coefficients. The present construction changes two other degree-seven slots.

## Protected lower and upper bounds

Work at the place where b has depth 2 and its conjugate b′ has depth 1. The coefficient of V^4 in G(U+b,V+b′) gets b^4 from the unit top term, of valuation −8. For any lower term U^iV^j that can contribute, j≥4 and i+j≤7, so 2i+j−4≤6; its contribution has valuation at least −6. Said differently, keeping one entire high-degree column protects a low entry even when the constant cancels. This forces depth at least 8. The degree-eight term weighs 12; all lower terms weigh at most 14, giving the upper bound.

## Attaining the floor in a fixed global conjugate frame

First consider the local model b=1/4, b′=1/2 and
```
G0 = U^4V^4 − U³V^4 − 2U^4V³ + 2U^5V² + U^6 + 8U^6V.
```
Translation by those two values is the prescribed normalization: the two named coefficients are −1 and −2. Multiplying the result by 256 makes every coefficient integral; the V^4 coefficient in the scaled polynomial is −3. The integer replay verifies all coefficients.

To turn this into actual conjugate coefficients, let θ=(1+√17)/2 and choose the split place where θ≡1 mod 2. The conjugate θ is 0 mod 2 there. Four iterations of z↦3z²−2z³ give an integral element η equal to 1 mod 2^16 at that place and 0 mod 2^16 at the other: the map at least doubles the valuation of the error from the appropriate endpoint. Put ρ=η−2, so the actual prescribed shift b=−ρ/4 is congruent to 1/4 up to error of valuation 14, and its conjugate b′ is congruent to 1/2 up to error of valuation 14. Replace the two marked coefficients by ρ and τρ. In each of the displayed remaining lower terms replace its coefficient c by cη, and add the conjugate term with U,V exchanged. The resulting integral conjugate-symmetric G agrees with G0 coefficientwise mod 2^16 at the first place.

For this support, every original weighted degree is at most 13. A coefficient perturbation of valuation ≥16, or a shift perturbation improving the corresponding pole by ≥16 digits, changes each translated coefficient by a term of valuation at least 16−13. Hence the exact depth 8 survives the global symmetric construction. The second split place has the same cost by conjugation.

Finally add 2^s(η U^7+τη V^7), for s=0,…,5. This does not alter the marked degree-seven pair or the shift. Its constant has exact depth 14−s, because the first summand has a unit coefficient before multiplication by 2^s and the conjugate term weighs only 7. The floor model has depth 8, so it cannot cancel that leading negative valuation. These six choices attain 14 through 9, and adding nothing attains 8.

This prices a genuine local coefficient lattice with the source normalization held fixed. It does not give a global descent theorem or make the two split pole depths interchangeable with a fixed-place depth.

```js
const P=[[4,4,1],[3,4,-1],[4,3,-2],[5,2,2],[6,0,1],[6,1,8]];
const C=(n,k)=>k<0||k>n?0n:!k?1n:C(n-1,k-1)+C(n-1,k);
for(let i=0;i<=5;i++)for(let j=0;j<=8;j++)if(i+j<=8&&j>=4&&i+j<=7&&2*i+j-4>6)throw Error("protected coefficient");
for(let i=0;i<=6;i++)for(let j=0;j<=4;j++){
 let c=0n;
 for(const [r,s,z] of P)if(r>=i&&s>=j)c+=BigInt(z)*C(r,i)*C(s,j)*2n**BigInt(13-2*(r-i)-(s-j));
 if(c%32n)throw Error("not integral after scaling by 2^8");
 if(i===0&&j===4&&c/32n!==-3n)throw Error("wrong witness");
}
// The two simple residues of X²−X−4 mod 2 give unique lifts mod 2^16.
function root(r){
 for(let j=1;j<16;j++){let m=2n**BigInt(j+1);if((r*r-r-4n)%m)r+=m/2n;}
 return r;
}
function idem(t){for(let j=0;j<4;j++)t=(3n*t*t-2n*t*t*t)%65536n;return t;}
if(idem(root(1n))!==1n||idem(root(0n))!==0n)throw Error("wrong local idempotent");

```
