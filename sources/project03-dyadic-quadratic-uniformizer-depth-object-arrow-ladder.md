# Uniformizer depth sharpens the dyadic quadratic object/arrow ladder

The [integer-modulus classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/main/sources/project03-dyadic-quadratic-truncation-entire-metagraph.md) sees only even uniformizer depths. Fill in the intermediate actual local rings O/(π^k). The six ramified quadratic fields split as follows:

    k≤3 : {3,7,2,6,10,14}
    k=4 : {3,7}, {2,6,10,14}
    k=5 : {3}, {7}, {2,6,10,14}
    k=6 : {3}, {7}, {2,10}, {6,14}
    k≥7 : six singletons

At each k≥7, the unit branch has 8 automorphisms, with reduction images of sizes **4,2** from k+1,k+2. The even branch has 16, with sizes **8,4,2** from k+1,k+2,k+3. Odd intermediate depths therefore locate the exact thresholds: full local field identity at depth 7, genuine arrows after two (unit) or three (even) uniformizer digits of lookahead. This refines [the integer-depth arrow diagnostic](https://github.com/eliottcassidy2000/absolute-shtuka/blob/200bc500d1bd5d2b2ec19eb0b7a70afebf6d4b95/sources/project03-dyadic-quadratic-automorphism-ghost-depth.md) without supplying global gluing.

For radicand u choose t=√u if u is even and t=√u−1 if odd. Then t²+B_ut+C_u=0, with B_u=0, C_u=−u in the first case and B_u=2, C_u=1−u in the second. Since v₂(C_u)=1 and (t²)=(2), coordinates in basis (1,t) at depth k have scalar modulus S=2^ceil(k/2) and linear modulus T=2^floor(k/2). For k≥2 an isomorphism must send the other uniformizer to a+bt with a even and b odd, and the conditions are exactly

    a²−b² C_u+B_v a+C_v ≡ 0 mod S,
    2ab−b² B_u+B_v b ≡ 0 mod T.

The erased linear relation Tt=0 is respected because a is even when S=2T. Triangular invertibility on these coordinates proves sufficiency. The finite enumeration through k=7 is below; persistence of separation follows from reduction by a power of the unique maximal ideal.

For k=2m+1≥7 and u even, the automorphisms have a a multiple of 2^(m−1) modulo 2^(m+1), and b²=1 modulo 2^m. All four a and four b choices work. Reducing to an even depth, or reducing from the adjacent even depth described in the integer ladder, gives 8 then 4 then 2 by dropping dimensions first in a, then among the square roots b. For example from odd k+1 to even k the two surviving a values and four b values give 8; at k+2 only a=0 remains, and at k+3 only b=±1.

For u odd at odd depth, write the image of √u, rather than t, as a+b√u with b represented modulo 2^m. The scalar condition is a²+2ab+(b²−1)u=0 modulo 2^(m+1); the linear condition is 2ab=0 modulo 2^m. Hence b is one of the four roots modulo 2^m, and a/2^(m−1) has a specified parity but two choices modulo 4. Reduction to even depth immediately below retains the four b choices and one scalar choice per b. Reduction from even depth just above retains b=±1 at the lower linear modulus and two scalar choices. For odd-to-odd reduction two levels down, write b≡±1+δ2^m modulo 2^(m+1) at the higher level. The scalar equation there forces a≡δ2^m modulo 2^(m+1), so converting back to the t basis cancels the extra term on reduction. Only the true identity and conjugation survive. The corresponding even-to-even reduction is the integer-depth calculation.

```js
const iso=(k,u,v)=>{
const B=x=>x%2?2:0,C=x=>x%2?1-x:-x;
if(k===1)return [[0,0]];const S=2**Math.ceil(k/2),T=2**Math.floor(k/2),out=[];
for(let a=0;a<S;a+=2)for(let b=1;b<T;b+=2)if((a*a-b*b*C(u)+B(v)*a+C(v))%S===0&&(2*a*b-b*b*B(u)+B(v)*b)%T===0)out.push([a,b]);return out;};
const U=[3,7,2,6,10,14];
for(let k=1;k<=10;k++){
 const Q=[];for(const u of U)if(!Q.some(B=>B.includes(u)))Q.push(U.filter(v=>iso(k,u,v).length));
 const img=(d,u)=>new Set(iso(k+d,u,u).map(([a,b])=>[a%2**Math.ceil(k/2),b%2**Math.floor(k/2)].join(","))).size;
 console.log(k,Q,[3,2].map(u=>[iso(k,u,u).length,...[1,2,3].map(d=>img(d,u))]));
}
```
