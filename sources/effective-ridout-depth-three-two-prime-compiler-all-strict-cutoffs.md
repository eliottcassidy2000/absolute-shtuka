# Depth-three Witt: two neighboring primes suffice at every strict cutoff

The [moving-prime boundary layer](https://github.com/eliottcassidy2000/math/blob/2e3f0fc020ca9a24b4e7dbf01b1d07c383b52267/research/littlewood-witt-depth-three-moving-worst-prime-at-lower-cutoff.md) and the [explicit first-rung two-prime bracket](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d4ddb68e5c888924a1db82309d8981506123eacb/sources/effective-ridout-first-rung-exact-two-prime-compiler.md) leave a uniform question: can a strict cutoff ever have more than one real turn, forcing simultaneous searches in different prime neighborhoods? No. For every integer ν≥1 and e>2ν, A(p)/R(p) on real p≥2 is either strictly increasing or strictly decreasing then strictly increasing. Consequently the exact minimum over primes is 2 in the first case, and otherwise one of the primes bracketing the unique real minimizer (or the minimizer itself if prime). Ties can only be between consecutive primes. This extends the two-candidate reduction to the full depth-three range, not an explicit bracket around the minimizer at every cutoff.

## Proof: a uniform sign rule

Set k=e−2ν. Use the [exact block polynomials](https://github.com/eliottcassidy2000/math/blob/2e3f0fc020ca9a24b4e7dbf01b1d07c383b52267/research/littlewood-witt-depth-three-moving-worst-prime-at-lower-cutoff.md) for depth three, multiplying A and R by 12 for integer coefficient arithmetic. The coefficient of each power of p in a single q-block is of total degree ≤4 in q,e. Summing over 0≤q≤e or 0≤q<ν raises the total polynomial degree to at most 5 in e,ν; this follows by summing each power of q. Set u=ν−1. After writing p=2+x let c_i be the coefficient of x^i in D=A′R−AR′. The degree in x is ≤6 because the degree-seven terms cancel. Each c_i has total degree at most 10 in u,k, so in each variable the Newton expansion stops by order 10.

The key six differences are
```
2c₁−5c₀, c₂−c₁, 2c₃−c₂, 4c₄−c₃, 10c₅−c₄, c₆.
```
The two-variable forward differences at (u,k)=(0,0) are nonnegative in each of these six polynomials. The first five have positive constant term and c₆ has positive coefficient at binom(k,1). The exact replay below uses integer arithmetic; its 11×11 sample determines the complete polynomial expansions, rather than merely testing a finite parameter box. Since binom(u,a)binom(k,b) is nonnegative for nonnegative integer u,k, for k≥1 each difference is positive. Hence once any c_i is nonnegative all later c_i are positive. If c₀≥0 then D>0 for x>0. Otherwise D has one sign change, is negative at 0 and positive at infinity, and has exactly one positive root by Descartes' rule and continuity. The denominator R² is positive on p≥2: each q-block is polynomial, and any apparent issue extending from integer bases is removed directly by writing Z(q) plus U(q) in powers of x=p−2. For U(q)/[(q+1)(e−q)], the quartic, cubic and quadratic coefficients after this shift are positive; at x=0 it equals 8w−7+e, and the linear coefficient equals 24w−11+17e/2, with w=(q+1)(e−q). This proves the monotonicity assertions. When k=0, reflection gives the already known unattained infimum 2; it is not covered by the strict statement.

## Replay

```js
function parts(e,v){let a=Array(5).fill(0n),r=a.slice();e=BigInt(e);v=BigInt(v);
for(let q=0n;q<=e;q++){let n=e-q,y=n-1n;let C=[12n,6n*e,3n*q*n,0n,0n].map(z=>z*(q+1n)*(n+1n));
let B=[-12n,-6n*(q+y+1n),10n-3n*q*y,3n*q+3n*y+6n,3n*q*y+3n*q+3n*y+2n];
for(let j=0;j<5;j++){C[j]+=B[j]*(q+1n)*n;a[j]+=C[j];if(q<v)r[j]+=C[j];}}
return [a,r];}

function W(a,b){const c=Array(7).fill(0n);for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i+j>0&&i!==j)c[i+j-1]+=BigInt(i-j)*a[i]*b[j];return c;}
const dif=a=>a.map((_,i)=>{const b=a[0];a=a.slice(1).map((x,j)=>x-a[j]);return b});
const choose=(n,k)=>k===0||n===k?1n:choose(n-1,k)+choose(n-1,k-1);
const shift=c=>c.map((_,i)=>c.slice(i).reduce((a,x,j)=>a+x*choose(i+j,i)*2n**BigInt(j),0n));
const E=Array.from({length:11},(_,i)=>Array.from({length:11},(_,k)=>shift(W(...parts(2*(i+1)+k,i+1)))));
const factors=[[5n,2n],[1n,1n],[1n,2n],[1n,4n],[1n,10n],[0n,1n]];
for(const [i,[a,b]] of factors.entries()){
 const rows=E.map(row=>dif(row.map(c=>b*c[i+1]-a*c[i])));
 const cols=rows[0].map((_,j)=>dif(rows.map(c=>c[j])));
 if(cols.flat().some(c=>c<0n))throw Error("negative coefficient");
 if(i<5 && cols[0][0]<=0n)throw Error("missing constant");
 if(i===5 && cols[1][0]<=0n)throw Error("missing positive k term");
}
```

## Gilbreath transfer: an exact obstruction to sorting away the mark

At arbitrary depth d≥2 take a gap row of length d+2 with first entry 1, all others 2 except a 6 at index d or d+1 (zero-based). Same gap multiset, same initial mark. After one absolute-difference step the wall is 1, the interior is zero except for the pulse, and all later interior entries are 0 or 4. Its *leftmost* nonzero entry travels one cell left per step, unaffected by overlap to its right. Hence the first non-1 wall entry is 3 at depth d or d+1 respectively. Multiply all gaps by the primorial through d+3 (and divide the observed wall by the same scale). Both cumulative-offset constellations are admissible at every prime: up to d+3 all offsets are 0 mod p, and above that their cardinality is less than p. Thus a gap histogram plus the Boolean fact of all-prime admissibility cannot certify a normalized wall even at arbitrarily large first-hit depth. This is not a consecutive-prime realization or a counterexample to the conjecture anchored at 2. The order of the gaps and the actual primality/consecutiveness information must still enter a proof.

The atlas's ramified Frobenius card preserves a marked integral carrier before splitting; here the binomial basis preserves a sign that may disappear in a leading-term comparison. Three archive pulls: [ramification cluster precision](https://github.com/eliottcassidy2000/math/commit/7b8787b0eae60110eb4879d02ce655249e1165bd) suggests asking for a sign certificate stable under every refinement; [coupled denominator rays](https://github.com/eliottcassidy2000/math/commit/6a6c0a279eb4fb4de5f9745cde4c4a675d0836e3) separates the moving center from the finite residue component, here the continuous minimizer from its neighboring primes; [Golay pants](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/golay23_89_torsion_pants_minimal_gluing_erdos_20261212.md) shows why a compressed count can fail composition, here a gap multiset losing the pulse address.
