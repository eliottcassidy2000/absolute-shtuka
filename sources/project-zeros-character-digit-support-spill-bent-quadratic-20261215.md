# A quadratic digit that needs one extra scalar character mark

The [full graded-image theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/223f5e56576c19c0c3138fc5aa2c058725ab0de7) lifts every projective Reed–Muller digit, but does not control the support at higher precision. The following example needs exactly one additional mark, which can be any chosen nonzero mark outside the leading support.

Take G=F_2^6, put y_1=x_1x_2, y_2=x_3x_4, y_3=x_5x_6, and q=y_1+y_2+y_3 mod 2. Its support has 28 points. In the character model seek f, a virtual character with f(0)=0 and divisible by 4 everywhere, with f/4 mod 2=q.

**Obstruction.** Write d=f/4 and Q=y_1+y_2+y_3 using integer addition. The Boolean incidence coefficients of f are divisible by 2^j in degree j, since products of (1−sign character) form an integral basis. Hence d mod 4 has degree at most three and can be written Q+2h, with h a Boolean polynomial of degree at most three. Let Z be q=0. Summing h over Z gives zero mod 2: it is the sum of (1+q)h on F_2^6, a polynomial of degree at most five. If d vanished everywhere on Z, we would need h=Q/2 there mod 2, which has odd sum (nine points with exactly two active pairs). Thus at least one mark outside the leading support must move, and the number of such marks with d≡2 mod 4 is always odd. The identity is fixed, so it cannot pay that bit.

**Witness.** In binary order, encode the 64 entries of d mod 16 by
```
020b000300033330000100030003131000010003000313101310111011100001
```
This is q modulo 2; the sole nonzero entry outside its support is 2 at index 1. Its Walsh sums are all multiples of 16, so 4d is an integral combination of the rational sign characters. The chosen signed representatives are immaterial: changing d by a coordinate multiple of 16 changes f by an integer virtual character. A check:
```js
const d=[..."020b000300033330000100030003131000010003000313101310111011100001"].map(x=>parseInt(x,16));
const p=x=>x.toString(2).replaceAll("0","").length%2;
const q=x=>[3,12,48].filter(m=>(x&m)===m).length%2;
if(d.length!==64||d[0]!==0||d.some((v,i)=>v%2!==q(i))||
   String(d.map((v,i)=>v&&!q(i)?i:-1).filter(i=>i>=0))!=="1") throw Error("support");
for(let a=0;a<64;a++) if(d.reduce((s,v,x)=>s+v*(-1)**p(a&x),0)%16)
 throw Error("nonintegral Fourier coefficient");
```
Every nonzero isotropic vector is equivalent to index 1 under a linear symmetry preserving q. Write q(a,b)=a·b with a,b in F_2^3. Swap halves if needed to make a nonzero, use (a,b)→(A a,A^(-T)b) to make a=e_1, then use (a,b)→(a,b+Ma) with M alternating and first column b, which exists as b_1=0. This moves the spill to any chosen nonzero zero of q while preserving both q and the character lattice.

Thus this leading word needs *29 erased marks*, not 28, to lift with all retained marks fixed. This is separate from the minimum-weight erasure threshold: some other leading words lift on their exact support. It is a scalar character obstruction, not a projective Lean lift.
