# The split wild collision needs exactly 29 nonzero roots at seven

Continue the [prime-five minimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4b6857b627764e6896a8b5053028db99b5be4d7f/sources/project11-fully-split-wild-determinant-minimum-at-five.md). For p=7, e=1, a=8, use every powered base residue (e.g. shore exponent 5). The least number of nonzero integer roots, counted with multiplicity, that give the all-zero packet transcript but charge a different scalar is 29. The nominal degree is divisible by 7^8; zero roots pad to that degree.

**Lower bound.** As in the linked proof, put the normalized roots u_i=r_i/7 into residue clusters. Each nonzero residue u has multiplicity 7m_u. Write S_u for the sum modulo 7 of the first displacements (u_i−u)/7. The scalar can differ only if Σm_u u ≠ 0 mod 7. The power sum equations at the second digit for j=2,…,6 require
```
Σ_u (m_u u^j + j S_u u^(j−1)) = 0 mod 7.
```
A normalized-zero residue does not enter these equations; if absent, the same equation at j=1 is also mandatory. For fewer than 29 roots, Σm_u≤4. The exact ledger below gives no solutions with Σm_u≤3, and six with Σm_u=4. Each of the six fails j=1. Since 28 roots then already lie in nonzero residue classes, there is no room for a nonzero root of normalized residue zero to repair it.

**Witness.** Use the following normalized roots (repeat only where indicated):
```
72191; 12092, 3×6; 14949, 4×6; 1468, 5×6; 34, 6×6.
```
The first entry has residue zero and supplies the missing j=1 displacement. Starting with displacements (2,5,0,6,4) at the distinct residues (0,3,4,5,6), solve the next digit equations for the still-active moments j=1,…,5 by the ordinary Vandermonde in those five positions. At each subsequent digit the active rows form a shorter prefix, and the corresponding square Vandermonde still has unit determinant. Direct multiplication certifies
```
∏(1−7u_i z) ≡ 1 + 3·7^7 (z^7−z)  (mod 7^8).
```
The term vanishes at every base-ring input, but its linear coefficient has valuation 7, so the short-shift scalar changes from 1 to 7. No terminal weighted witness is claimed.

```js
const mod=x=>(x%7+7)%7;
const census=Array.from({length:5},()=>[0,0]);
function check(u,m,s,B){
 if(!mod(u.reduce((a,x,i)=>a+x*m[i],0)))return;
 const moment=j=>mod(u.reduce((a,x,i)=>a+m[i]*x**j+j*s[i]*x**(j-1),0));
 if([2,3,4,5,6].some(moment))return;
 census[B][0]++;
 if(!moment(1))census[B][1]++;
}
function rec(x,u,m,s,B){
 if(x===7)return check(u,m,s,B);
 rec(x+1,u,m,s,B);
 for(let k=1;k+B<=4;k++)for(let y=0;y<7;y++)
  rec(x+1,[...u,x],[...m,k],[...s,y],B+k);
}
rec(1,[],[],[],0);
if(JSON.stringify(census)!=='[[0,0],[0,0],[0,0],[0,0],[6,0]]')throw Error(census);
const u=[72191n,12092n,...Array(6).fill(3n),14949n,...Array(6).fill(4n),
 1468n,...Array(6).fill(5n),34n,...Array(6).fill(6n)];
let c=[1n];
for(const x of u){c.push(0n);for(let i=c.length-1;i>0;i--)c[i]-=7n*x*c[i-1];}
for(let i=0;i<c.length;i++){
 const target=i===0?1n:i===1?-3n*7n**7n:i===7?3n*7n**7n:0n;
 if((c[i]-target)%7n**8n)throw Error([i,c[i]]);
}
```

This is a concrete two-level analogue of the [marked homogeneous-guard Ferrers loss](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01d43a795ca1eaa3658d339625b8e3702f57ae5a/sources/project11-homogeneous-guard-exact-ferrers-loss.md): a slot invisible in the geometric residue inventory controls a higher-precision constraint. Unlike mere interpolation of numerical reports, the witness preserves integral splitness.
