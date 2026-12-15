# Two nontrivial active fields first occur at orders six and eight

Use a single positive sampling period L for the rational recurrence, as in the [actual Project 03 grouping caller](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M50225.lean#L38-L75). A residue class is nonzero when its subsequence is not identically zero. Its **active field** is generated over Q by the nonzero powered bases appearing with nonzero coefficient polynomials after grouping and removing the common clearing scalar. This is not the field of the scaled coefficients. This answers the question left by the [grouped-field normalization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/670828dff45111a2a29f7f1cfccfd6ff8f846a01/sources/fermat-project03-grouped-field-no-height-penalty.md).

- The least order for two **different nontrivial** active fields is **six**, even if both fields must be proper in the original splitting field.
- If the two active fields must be **incomparable under inclusion**, the least order is **eight**.
- An irreducible rational characteristic polynomial cannot exhibit either behavior, at any order: all its nonzero subsequences for a fixed L have the same active powered-root field.

## Why the thresholds hold

Partition the nonzero powered bases into irreducible Galois orbits O. Each rational subsequence has a unique distinct-base expansion, so it either contains a whole orbit or does not contain it at all. An orbit of size d consumes at least d original roots. If its activity differs between the two residue classes, it consumes at least **2d** distinct original roots. Indeed a powered base with only one nonzero original coefficient would have a grouped coefficient `alpha^t P(Lm+t)`, which cannot vanish identically in one residue class but not another. The same doubling applies separately to each of the d powered bases. Roots with zero coefficient or original roots of multiplicity greater than one cannot lower these bounds. Eventual tails can be used to discard any zero-root contribution.

Two different nontrivial fields require at least two orbits of degree at least two and at least one variable nonrational orbit. This costs at least 4+2. For incomparable fields, each side must have a nonrational orbit absent from the other, or all its nonrational generators would already be in the other field. Thus two variable orbits cost at least 4+4. For an irreducible original polynomial the powered roots are one transitive orbit; any nonzero subsequence contains the entire orbit. This last assertion needs neither prime order nor distinct powered roots before grouping.

This accounting is the original-root side of the [marked shifted-packet calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e355a675d3a8cd586e78d8bfea5e0c8d5dfd50fe/notes/project03-shifted-packets-active-root-recovery.md). It applies to cancellation *within* an address, not to denominators of the recurrence.

## Sharp integer witnesses

**Order six, different proper fields.** Let `b±=1±sqrt(5)` and let a run over the four roots of `X^4−4X^2+1`. Put

    u_n = b_+^n + b_-^n + sum_a a^n.

This is integer-valued by Newton sums and has minimal characteristic polynomial `(X^2−2X−4)(X^4−4X^2+1)`: all six distinct roots have nonzero coefficients. For L=2, the odd class loses all four a terms; the remaining bases are `6±2 sqrt(5)`. The even class retains the additional pair `2±sqrt(3)`, each with coefficient two. Thus the active fields are `Q(sqrt(5))` and `Q(sqrt(5),sqrt(3))`. The original splitting field is `Q(sqrt(5),sqrt(3),sqrt(2))`: for the positive root a with `a^2=2+sqrt(3)`, the inverse a^-1 is the other positive root, and `a−a^-1=sqrt(2)`. Conversely both positive roots are `(sqrt(6)±sqrt(2))/2`. Therefore both active fields are proper. The first values of the integer sequence are `6,2,20,32,140,352`.

**Order eight, incomparable fields.** Let `A_n=(1+sqrt(2))^n+(1−sqrt(2))^n` and `B_n=(1+sqrt(3))^n+(1−sqrt(3))^n`, and put

    v_n = (1+(-1)^n) A_n + (1-(-1)^n) B_n.

All eight roots are active in the original sequence, with coefficients ±1. Its minimal polynomial is `(X^4−6X^2+1)(X^4−8X^2+4)`. The even active bases are `3±2 sqrt(2)`; the odd active bases are `4±2 sqrt(3)`, with nonzero coefficients. The fields `Q(sqrt(2))` and `Q(sqrt(3))` are incomparable. The first values are `4,4,12,40,68,304`.

Both witnesses also work for every positive even choice of L, including larger source periods: distinct positive squared bases remain distinct under further powers. An automorphism fixes a positive squared base if and only if it fixes its further positive power, so the generated fields remain the same. Residues 0 and 1 still exhibit the distinction. The only nontrivial torsion ratio between original roots in these displayed examples is −1.

The [original integral generating tuple](https://github.com/eliottcassidy2000/absolute-shtuka/blob/00c7a70101c3f442d96be02ec06ce5252db28bff/sources/heraclitus-project03-integral-generator-discriminant-shortcut-20261215.md) can therefore contain genuinely different information even when all residue subsequences are computed exactly. This is an arithmetic proof on the source's recurrence interface, not a Lean change or a claim about a global descent.

```js
const assert=x=>{if(!x)throw Error("recurrence replay");};
function mult(a,b){const c=Array(a.length+b.length-1).fill(0n);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=BigInt(a[i])*BigInt(b[j]);
 return c;
}
function qtrace(t,s){const R=[2n,BigInt(t)];while(R.length<32)R.push(BigInt(t)*R.at(-1)-BigInt(s)*R.at(-2));return R;}
const a=qtrace(2,-4),c=qtrace(4,1),b=qtrace(2,-1),d=qtrace(2,-2);
const u=a.map((x,i)=>x+(i%2?0n:2n*c[i/2])),v=b.map((x,i)=>2n*(i%2?d[i]:x));
assert(u.slice(0,6).join()==="6,2,20,32,140,352");
assert(v.slice(0,6).join()==="4,4,12,40,68,304");
for(const [X,P] of [[u,mult([-4,-2,1],[1,0,-4,0,1])],[v,mult([1,0,-6,0,1],[4,0,-8,0,1])]]){
 for(let i=0;i+P.length<=X.length;i++)assert(P.reduce((s,c,j)=>s+c*X[i+j],0n)===0n);
}
```
