# A seven-clock cyclic chart lifts arbitrarily deep with the actual Lean coefficient cap

At the [3m boundary](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3014b433bce84e5ce1d3573e036d577447546802/sources/bombieri-lang-wide-alphabet-unipotent-component-gap-law.md), a cyclic three-shore chart dies at the next digit. Just below that boundary the conclusion changes sharply: fix the same four vertices and digits 0,1,3, use prime 7, and keep v₇(B−1)=1. By changing the size parameter in the actual Lean coefficient gate, this one chart lifts to any prescribed 7-adic precision. No member has a rational solution.

## The fixed tournament and its one obstruction

Blow up the first shore of a directed triangle A→D→E→A to two vertices, oriented arbitrarily inside A; the other shores are singletons. Give the three cross edges digits 1,3,3 in that order and the internal edge digit 0. The two A scalars are equal because their common arrows to D have matching digits, and their internal equation forces (B−1)z_A=0. Going around the three cross arrows forces (B³−1)z_A=−B(B²+3B+3). Since B is a unit and (B³−1)z_A vanishes, the exact local obstruction is F(B)=B²+3B+3. Conversely F(B)=0 modulo the test modulus allows z_A=0, z_D=B, z_E=−3. Over Q there is no solution because F(B)>0 for positive B.

## Actual source size and arbitrary precision

Write g=4+6t with t≥0, a=2^g−1 and B=a². Then a is divisible by 3. Fix r=2, and use the relation on an arrow i→j

`Y_j X_i²/a − a Y_i X_j² − (a ε_ij/3) X_i² X_j² = 0`.

Every coefficient passes the [literal per-coefficient source gate](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M33179.lean#L18): the coefficients are a, 1/a and integers of absolute value at most a, whose linear witnesses have mass at most a+1. Total degree is at most 4. In the fixed marked torus frame z=3Y/X² these are precisely the displayed digit equations; 3 is a unit at 7.

Now F(1)=7 and F′(1)=5. Hensel lifting gives a unique root α congruent to 1 modulo 7, with v₇(α−1)=1. The values 2^(4+6t)=16·64^t run through all units congruent to 2 modulo 7 at every finite precision, since v₇(64−1)=1 and the order of 64 modulo 7^N is 7^(N−1) by repeated binomial lifting. Subtracting 1 and squaring covers all B congruent to 1 modulo 7, since squaring is invertible on the principal 7-adic units. Choose t so that B≡α modulo 7^N. For N≥2 the resulting B still has v₇(B−1)=1. At g=4, B=225 gives F(B)=51,303=7²·1,047: the same chart passes at 49 and fails at 343. The least g in this progression that passes at 343 is 88.

## One marked integral witness, with a height price

At precision q=7^N, keep the two A values zero and the original coefficient Y_E/X_E²=−1. The only moving coefficient is C=Y_D/X_D², chosen as the centered integer representative of B/3 modulo q. This is one integral chart witness, with |C|≤(q−1)/2. It is not a characteristic-zero solution. In this frame F(3C) is divisible by q and is a positive integer, so 9(C+1/2)²+3/4≥q. In particular its height must grow at least on the square-root scale. This is an explicit distinction between arbitrarily long local consistency and one bounded global lift.

The replay constructs the gate size recursively through 18 digits without materializing the huge integer a.

```js

const pm=(a,e,m)=>{let y=1n;a%=m;while(e){if(e&1n)y=y*a%m;a=a*a%m;e>>=1n}return y};
const f=B=>B*B+3n*B+3n;
const val=x=>{let v=0;while(x%7n===0n){x/=7n;v++}return v};
if(val(f(225n))!==2)throw Error("size-four window");
let t=0n,step=1n, modulus=7n, out=[];
for(let N=1;N<=18;N++){
 if(N>1){
  modulus*=7n;
  const d=Array.from({length:7},(_,i)=>BigInt(i)).filter(i=>{
   let a=(pm(2n,4n+6n*(t+i*step),modulus)-1n+modulus)%modulus;
   return f(a*a%modulus)%modulus===0n
  });
  if(d.length!==1)throw Error("Hensel digit");
  t+=d[0]*step;step*=7n;
 }
 let g=4n+6n*t;
 let a=(pm(2n,g,modulus)-1n+modulus)%modulus,B=a*a%modulus;
 if(f(B)%modulus!==0n||(N>1&&val(B-1n)!==1)||g%6n!==4n)throw Error("witness");
 if(N<=8)out.push([N,g.toString()]);
}
console.log(out);

```
