# Exact precision at every Witt digit of multiplication by p

This extends the [first deflated shift calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9bc1a393c851cba6ac3f0b1e9e16f78bc78290f8/research/heraclitus-project11-first-witt-forward-shift-defect-mod-p2.md): the neglected tail does not have uniform behavior at odd primes and at 2.

Write c_i for the coordinates of p times the Witt multiplicative unit over Z. Directly from the ghost recursion, c_0=p, c_1=1−p^(p−1), and for every i≥2:

* Odd p: c_i ≡ p^(p−1) (mod p^p), so every deeper digit first becomes visible at the same precision p^p.
* p=2: v₂(c_i)=1+2^(i−2). Thus digits 2, 3, 4, 5 first become visible modulo 8, 16, 64, 1024 respectively. No claim is made about recovering these digits from a restricted bank of physical reads.

**Odd proof.** In the numerator for p^i c_i, the term p(1−c_1^(p^(i−1))) equals p^(i+p−1) modulo p^(i+p). Indeed the linear binomial term gives that monomial and for k≥2 the valuation of its coefficient is at least i−1−v_p(k); (k−1)(p−1)−v_p(k)≥1. The c_0 term has valuation p^i≥i+p. By induction the term indexed by 2≤k<i has valuation k+(p−1)p^(i−k)≥i+p (use i−k≥1 and p≥3). Divide the numerator by p^i.

**Binary proof.** c_2=−4, and for i≥3 the c_1 contribution cancels p exactly. Assuming the formula for the previous tail, term k (2≤k<i) in the remaining numerator has valuation k+2^(i−k)+2^(i−2), strictly minimized at k=i−1, where it equals i+1+2^(i−2). The c_0 term has larger valuation 2^i. The unique minimum survives and division by 2^i gives the asserted formula.

**Sharp action cutoff.** In length d, write T_j(u) for translation by parameter u placed only in digit j. Additivity and Teichmüller scaling give
```
T_j(u)^p = product for 0≤i<d−j of T_(j+i)(c_i u^(p^i)).
```
This is an exact identity, before reducing. The terms with v_p(c_i)≥h disappear modulo p^h. Every included term is necessary in this separated-factor chart: evaluate both translations at the zero Witt vector and compare digit j+i, where deleting it deletes exactly c_i u^(p^i). Disjoint single-digit vectors sum to their coordinate union by the ghost formulas. Thus for odd p the deeper tail arrives in one step at h=p, whereas at p=2 and h≥3 the last included index, if present, is 2+floor(log₂(h−2)). This cutoff concerns the translated coordinates, not valuations of every operator extracted from a restricted subalgebra. It is a local precision law, not global descent or a claim to reconstruct the unpublished definition.

## Dependency check

[Original Project 11](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L208-L275): w150186 translates a sum by composition; w424485 gives coefficient-operator commutation; w111345 removes unused truncated coordinates; w047974 evaluates coefficients; w308340 proves base change. The new valuation formula is proved here, not attributed to Lean. The [reading edition pinned main](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) was unchanged. [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) is the separate audit of the released statements.

Replay below checks 108 ghost coordinates. Reduction of previously computed coordinates modulo p^K is valid before division: replacing c_j by c_j+p^K a changes its p^(i−j)-th power by a multiple of p^(K+i−j), by successive p-th powering.

```js
function v(n,p){let k=0;while(n%p===0n){n/=p;k++}return k}
function pow(a,n,m){let y=1n;a%=m;for(;n;n>>=1n,a=a*a%m)if(n&1n)y=y*a%m;return y}
let n=0;
for(const q of [2,3,5,7,11,13,17,19]){
 const p=BigInt(q),L=q===2?16:12,H=q===2?2+(2**(L-2)):q+2,K=BigInt(H),cs=[];
 for(let i=0;i<=L;i++){
  const d=p**BigInt(i),m=p**(BigInt(i)+K); let z=p;
  for(let j=0;j<i;j++)z-=(p**BigInt(j))*pow(cs[j],p**BigInt(i-j),m);
  z=(z%m+m)%m;if(z%d)throw Error('nonintegral');cs.push(z/d);n++;
  if(i>=2 && (q===2?v(cs[i],p)!==1+2**(i-2):cs[i]%(p**p)!==p**(p-1n)))throw Error(i);
 }
}
if(n!==108)throw Error(n);
```
