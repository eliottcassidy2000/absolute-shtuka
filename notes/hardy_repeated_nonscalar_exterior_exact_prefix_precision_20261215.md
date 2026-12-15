# Exact precision of repeated nonscalar exterior reports

The released [box norm, M78287:219–249](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M78287.lean#L219-L249) is the determinant of a quotient multiplication matrix in a boxed basis. It does not declare a repeated block. The result here extends the finite [repeated scalar test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/224b97d988ea6fe80db0feb5969bf7dc36447b3a/sources/project11-box-norm-repeat-multiplicity-exterior-precision.md) and the [dyadic arity observation](https://app.slack.com/archives/C0CR5PHT4LR/p1797301673856209) to repeated **arbitrary** blocks, retaining whole exterior prefixes.

Let F=det(I+zA) and G=det(I+zB) over an unramified p-adic DVR; in fact any polynomials of constant term 1 work. Repeat each entire block m times, producing F^m and G^m. Write t=v_p(m). In any prefix ring R[z]/(z^(L+1)), let s be the least coefficient valuation of F−G.
- If s≥1, including equal-prefix infinity, the least valuation of F^m−G^m on the same prefix is **s+t**.
- The earliest arity at that first surviving precision is the same as the earliest arity attaining s in F−G.
- If the base polynomials differ modulo p and their first differing residue coefficient is at arity d, the first differing residue coefficient after repetition is **d p^t**.

Thus taking only a smaller named exterior prefix cannot save repetition loss. It can miss the first difference completely when the varying arity is outside the prefix. A read from one actual constituent before repetition could save t digits, but is a different read from an exterior coefficient of the entire block.

## Normalized leading difference (and the dyadic extra cancellation)

Work in the prefix ring, let H=(F−G)/p^s, and put u=m/p^t. For finite s≥1,
```
(F^m−G^m)/p^(s+t) mod p =
    u Hbar Gbar^(m−1),                     ordinarily;
    Hbar (Gbar+Hbar) Gbar^(m−2),            if p=2,s=1,t≥1.
```
The normalized factors multiplying Hbar have nonzero constant term (G has constant 1 and H has constant 0), so are units even in a truncated prefix; they cannot alter its first nonzero arity. They can cancel later individual coefficients, explaining why one arity or one parity of arities need not give the prefix precision.

For the formula factor out the prime-to-p exponent by the geometric sum and repeatedly raise to p. For p odd or s≥2, the lowest binomial term is the linear term, and each raise to p increases the coefficient valuation by one and multiplies the normalized leading polynomial by Gbar^(p−1) at the relevant power of G. At the first dyadic seam with s=1, (G+2H)^2−G²=4H(G+H); all subsequent squarings use the ordinary formula. For a difference already mod p, first raise to u: the reduction of the geometric sum has constant u≠0. Frobenius then multiplies the first arity by p^t.

**Nonscalar example.** For A=[[0,1],[1,0]] and B=[[0,5],[1,0]] at p=2, F=1−z² and G=1−5z². Repeat four times. The trace is identically zero on both sides. The first difference is still at exterior arity two, but now at valuation 4 rather than 2. Exact finite replay below checks 336,000 prefixes of polynomial pairs, including dyadic seams and non-power multiplicities.

## Archive routes

The first theme follows the [cap-four difference clock](https://github.com/eliottcassidy2000/numerology/blob/main/4/1797257298-reversal-window-and-cap-four-clock.md), [trace augmentation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/frobenius-precision-trace-augmentation-only-defect.md), [folded clock coefficient translation](https://github.com/eliottcassidy2000/translations/blob/main/gilbreath/frobenius-clock-binomial-to-integer-matrix-height.md), and [norm-gluing problem](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/mixed-precision-unipotent-norm-gluing.md). The adjacent grid theme follows the [Rule 90 frame count](https://github.com/eliottcassidy2000/numerology/blob/main/153/rule90-frame-pairs-and-three-scc-tilings.md), [dyadic comparison bank](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/dyadic-staircase-comparison-bank-tensor-code.md), [projected spread obstruction](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/odd-rank-spread-mixed-obstruction.md), and [frontier docket](https://github.com/eliottcassidy2000/each-problem/blob/main/problems/gauss-frontier.ndjson). The resulting question for the [moving-center jet grid](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e2122a49611f3529cfea57dca9870229a231927e/notes/heraclitus-mixed-precision-witt-shear-grid-filtered-rank-20261215.md) is whether full jet pushes track a constituent **before** the norm or only the exterior report of all repeated data. Neither mathematical model is identified with the actual box without tracing that step.

## Replay
```js
function times(f,g){const h=Array(f.length+g.length-1).fill(0n);f.forEach((x,i)=>g.forEach((y,j)=>h[i+j]+=x*y));return h;}
function power(f,k){let g=[1n];while(k--)g=times(g,f);return g;}
function v(a,p){if(!a)return Infinity;let j=0;while(a%p===0n){a/=p;j++;}return j;}
const ord=(a,p)=>a.findIndex(x=>x%p!==0n);
let checks=0;
for(const p of [2n,3n,5n,7n])for(let m=1;m<=14;m++)for(let a=0;a<=4;a++)for(let b=0;b<=3;b++)for(let u=0;u<=4;u++)for(let w=0;w<=3;w++){
 const f=[1n,BigInt(a),BigInt(b)],g=[1n,BigInt(u),BigInt(w)], delta=f.map((x,i)=>x-g[i]);
 const F=power(f,m),G=power(g,m),D=F.map((x,i)=>x-G[i]),t=v(BigInt(m),p),d=ord(delta,p);
 if(d>=0&&ord(D,p)!==d*Number(p**BigInt(t)))throw Error('residue arity');
 let s=Infinity,s1=Infinity;for(let i=1;i<D.length;i++){
  s=Math.min(s,v(delta[i]??0n,p));s1=Math.min(s1,v(D[i],p));
  if(s>=1&&s1!==s+t)throw Error('prefix precision');
  checks++;
 }
}
console.log(checks);
```
