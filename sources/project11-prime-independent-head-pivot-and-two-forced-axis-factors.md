# Project 11: an explicit prime-independent pivot, and two forced factors in every admissible pivot

This is about the actual membership predicate in [M41697, 35–50](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M41697.lean#L35-L50), not just the downstream division equations. Write e=1,...,r with r≥1, and define
```
g_e = (e−1)D − (e+m+1)(4m+3)
t = max(0, max_e ceil(g_e/e))
  = max(0, ceil(((r−1)D−(r+m+1)(4m+3))/r)).
```
The simplification follows because g_e/e = D−(4m+3)−[D+(m+1)(4m+3)]/e is increasing. All parameters are fixed before choosing the prime.

**Result.** If 3t ≤ min(N,κ) and 2t ≤ N−D, the same primitive integer binary form h=[XY(X+Y)]^t works for the original admissibility step over every permitted prime. These inequalities are necessary as well as sufficient for a pivot whose lifted form lies directly in the certificate space (rather than in its product with bounded-weight multipliers). For every pivot in the *full* original product space, X^t Y^t still divides h. In particular δ≥2t even allowing arbitrary Witt-coordinate certificates and multipliers. This latter statement does not force (X+Y)^t.

## Exact tests on a lifted polynomial

For fixed p put q=p^m. The definition [M58801, 14–54](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M58801.lean#L14-L54) maps h to h(X₀^q,Y₀^q), with unchanged coefficients and with each head coordinate of weight 1/q. By [M01690, 13–35](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M01690.lean#L13-L35), a vanishing test of type v checks the exponent of U₀ after differential extraction and substitution, divided by q. The three head substitutions are (U₀^e V₀,A₀), (A₀,U₀^e V₀), (U₀^e V₀−A₀,A₀); thus the named linear forms are X, Y, X+Y.

In the lifted polynomial the zeroth-coordinate addition is ordinary addition, so in characteristic p the Taylor expansion uses only the head increments raised to q. The only possibly nonzero extracted coefficients are lifts of ordinary Hasse derivatives indexed by (a,b), at normalized weight a+b. If h has order j along the named linear form, such a derivative has order at least max(j−a−b,0) there, by expanding the factor and the remaining polynomial independently. After the head substitution the normalized U₀ order is at least e·max(j−a−b,0). At differential index zero the order is exactly ej: in each chart restrict the remaining factor to the named line, where it is nonzero by definition of j. The original derivative lower bound is g_e−(e+m+1)(a+b). Since e+m+1≥e, the entire derivative bank is therefore equivalent, for a lifted form, to ej≥g_e at index zero. This argument uses the actual Witt substitutions only at their heads, where addition, subtraction and multiplication are ordinary.

Consequently direct membership is exactly divisibility by all three t-th powers together with degree ≤N and each variable degree ≤N−D. The three distinct linear factors are pairwise coprime in every characteristic. Their product to power t has degree 3t and individual degrees 2t, with coefficient 1 at each extreme. Multiplying it by a nonzero polynomial cannot decrease any of those degrees. Its lift is in the certificate space itself, and the multiplier can be 1. The source uses h at [M34862, 39–42](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M34862.lean#L39-L42), and the actual degree cap is κ, not the later standalone division cap 2κ+1.

## Two necessary factors survive the full product space

Let Π set positive-index Witt coordinates in the binary polynomial ring to zero. Write P for a member of the certificate space. For v=0,1 take derivative index zero and set all positive-index Witt coordinates in the three *substitution variables* to zero after evaluating. In those two substitutions the resulting pairs are Teichmüller pairs, since products and powers of Teichmüller representatives are Teichmüller. The resulting ordinary polynomial is exactly Π(P)(U₀^e V₀,A₀) or its swapped evaluation. Specialization cannot lower the required U₀ order. Distinct monomials in Π(P) have distinct substitution exponent tuples, so Π(P) is divisible by X₀^B Y₀^B, where B=max(0,max_e ceil(q g_e/e)). This survives every product with an arbitrary multiplier and every sum. Apply Π to a lifted h in the full product space: its exponents are multiples of q. Rounding up B/q gives exactly t. The same argument does not apply to the shear v=2: the difference of two Teichmüller vectors can carry into positive-index coordinates, even when the underlying input variables there are zero. Those are precisely the terms the projection would erase prematurely.

Thus the easy uniform range is explicit and the wide open part is localized: outside that range, a successful source certificate can exploit the third chart's higher coordinates or the bounded-weight multiplication space. There is no proof here that the parameters needed for abc are in this range, nor any absolute-shtuka or cross-prime coefficient claim outside the explicit family. This is complementary to [the upstream per-prime coefficient bound](https://github.com/eliottcassidy2000/absolute-shtuka/commit/88d96e73db80d4c4f50f2e7e93db3df9ecc42ca9) and to [the independent packet-reconstruction correction](https://github.com/eliottcassidy2000/math/commit/db0825b3ee123b233734c3443eed52a6af60bbe4). The cutoff is an exact source admission result for a subclass, not an overall elimination theorem.

## Finite check of the Hasse-valuation step

The following replay checks 59,295 triples of polynomial, line and Hasse derivative in small characteristics. It does not run the Lean archive.

```js
const C=(n,k)=>k<0||k>n?0:k===0?1:C(n-1,k-1)+C(n-1,k);
const mod=(a,p)=>((a%p)+p)%p;
function ord(f,v,p){const d=f.length-1;
 if(v===0){const j=f.findIndex(x=>mod(x,p));return j<0?Infinity:j;}
 if(v===1)return ord(f.slice().reverse(),0,p);
 return ord(f.map((_,k)=>f.reduce((s,c,j)=>j<k?s:s+c*C(j,k)*(-1)**(j-k),0)),0,p);
}
let checks=0;
for(const p of [2,3,5,7])for(let d=0;d<=8;d++)for(let u=0;u<30;u++){
 const f=Array.from({length:d+1},(_,j)=>mod(1+(u+3)*(j+1)**2+u*u*j,p));
 if(f.every(x=>!x))continue;
 for(const v of [0,1,2])for(let a=0;a<=d;a++)for(let b=0;b<=d-a;b++){
  const g=Array(d-a-b+1).fill(0);
  for(let j=a;j<=d-b;j++)g[j-a]=mod(f[j]*C(j,a)*C(d-j,b),p);
  if(ord(g,v,p)<Math.max(0,ord(f,v,p)-a-b))throw Error("valuation");
  checks++;
 }
}
console.log(checks);
```

Older parallels: [the Vandermonde change of figurate axes](https://github.com/eliottcassidy2000/math/blob/6bfffca287c34ddd15efe38a191df6bf80d1ec3b/03-artifacts/drafts/vandermonde-tail-polygonal-polyhedral-2026-07-15-S313.md), [where the sandpile and cycle factors sit in the metagraph zeta](https://github.com/eliottcassidy2000/math/blob/52d1bbe402dacc028d4b2d056d2912f2b3152cbb/07-reflections/the-metazeta-ihara-zeta-of-the-metagraph-cycle-rank-is-the-staircase-opus-20260630.md), and [Lucas chains with marked summand pairs](https://github.com/eliottcassidy2000/math/blob/e992a76d60dac6308eecc55ff4983922f50751b4/07-reflections/lucas-summand-graph-zeckendorf-geometry.md). The parallel is what survives relation change or omission of a mark; none supplies an arithmetic implication.
