# Legendre lift comparison modulo p³: the missing cubic at 3

**Status:** a proved local mixed-characteristic benchmark extending the [first-order Legendre test](legendre-frobenius-lift-hodge-line-test.md). The [decoded ERH source interface](erp-source-ingress-and-frobenius-rank-gate.md) supplies a different fact: invariance of indicated sizes under coefficient Frobenius. This calculation is not asserted to occur in that Lean source, and does not construct the global arithmetic space or a cross-prime modification.

## Keep the same Hodge line and the same comparison frame

In the smooth Legendre chart with t(t−1) inverted, use the basis ω=dx/y and η=x dx/y. Write ∇ for the Gauss–Manin derivative in t, and put

    a=−1/[2(t−1)],  b=1/[2t(t−1)].
    ∇ω=aω+bη,     ∇η=aω−aη.

The second formula follows from ∂η=ω/2+t∂ω; the first is the integral identity in the first-order note. For two Frobenius lifts ψ, φ, write u=ψ(t), Δ=φ(t)−ψ(t)=ph. Work in the ψ-frame. Along one étale coordinate, Taylor transport applies Δ^k∇^k/k! to the named generator and evaluates coefficients at u. This formula is balanced by the Leibniz rule and the scalar Taylor expansion. It applies modulo p³ on the whole smooth chart at odd p. Indeed for p≥5 all terms k≥3 have valuation at least 3. At p=3 the term k=3 has valuation 2, and every k≥4 has valuation at least 3 (use v₃(k!)≤(k−1)/2 for k≥5 and check k=4). The constant term is the identity modulo p, so the comparison is invertible. This calculation requires actual Taylor transport, not just equality of the two marginal ranks.

The η coefficient of ∇²ω is b′, because the connection matrix in this frame has trace zero. The ω coefficient is A₂=a′+a²+ab. Consequently the η coefficient of ∇³ω is

    B₃=b″+b A₂−a b′.

Normalize the transported generator by its ω coordinate. At every odd prime, its slope is

    s = Δ/[2u(u−1)] − Δ²/[4u²(u−1)] + [p=3]·Δ³ B₃(u)/6   (mod p³).

Indeed the quadratic coefficient is b′/2−ab. In the p=3 term, multiplying the cubic η coefficient by the p-small difference of the denominator from 1 has valuation at least 3, so only B₃ mod 3 is needed.

## The ternary carry is the square of the Hasse polynomial up to a unit

Writing x=1/u and y=1/(u−1), reduction modulo 3 gives

    B₃ = −x³+2x²y+xy²+y³ = (y−x)(y+x)²
       = (u+1)²/[u³(u−1)³].

The Legendre Hasse polynomial at p=3 is −(t+1), by taking the coefficient of x² in x(x−1)(x−t). Thus the cubic disappears exactly at the supersingular parameter u=−1, or when the lift difference ph was already zero modulo p². Everywhere else the quadratic Taylor truncation gives the wrong line modulo 27. The read remaining after subtraction of the known linear and quadratic terms, divided by 9 and reduced modulo 3, is h ↦ (B₃/2)h³. It is additive and F₃-linear but not linear over any larger finite residue field when B₃ is nonzero. In particular a pairwise additive comparison never detects it; comparing h=1 with h=α in F₉, α∉F₃, detects it by comparing with α times the read at 1. This is an exact example of a named local feature that vanishes in a model which stores only ordinary linear responses.

The first-order coefficient b is always a unit on the smooth chart. The full slope map therefore still separates all distinct values of h modulo p²: if h₁−h₂ is a unit, the slopes differ at valuation 1, and if it has valuation 1 they differ at valuation 2. Thus the missing cubic is not loss of injectivity of the full line; it is loss in the truncated comparison rule.

## Replay over the unramified ring with residue F₉

The following JavaScript checks 63 parameter/shift pairs over (ℤ/27)[i]/(i²+1). It compares the ratio of the two actual Taylor coordinates with the simplified formula and checks when the quadratic truncation fails. The 48 failures are exactly the six ordinary parameters times the eight nonzero shifts. The remaining parameter is t=2, whose Frobenius value is −1 mod 3. It checks the algebra, not a Lean kernel run.

```js
const result=new Function("\nconst mod=n=>(n%27+27)%27, C=n=>[mod(n),0];\nconst add=([a,b],[c,d])=>[mod(a+c),mod(b+d)];\nconst mul=([a,b],[c,d])=>[mod(a*c-b*d),mod(a*d+b*c)];\nconst neg=([a,b])=>[mod(-a),mod(-b)], pow=(a,n)=>n===0?C(1):mul(a,pow(a,n-1));\nfunction inv([a,b]){const q=mod(a*a+b*b);let k=1;while(k<27&&mod(q*k)!==1)k++;if(k===27)throw Error(\"not a unit\");return [mod(a*k),mod(-b*k)];}\nconst sub=(a,b)=>add(a,neg(b)), div=(a,b)=>mul(a,inv(b)), sum=(...a)=>a.reduce(add,C(0));\nlet cases=0,breaks=0,shadow=new Map;\nfor(let i=2;i<9;i++){\n let t=[i%3,Math.floor(i/3)],u=pow(t,3),x=inv(u),y=inv(sub(u,C(1)));\n let a=neg(div(y,C(2))),b=div(sub(y,x),C(2));\n let ap=div(pow(y,2),C(2)),bp=div(sub(pow(x,2),pow(y,2)),C(2));\n let bpp=sub(pow(y,3),pow(x,3));\n let a2=sum(ap,mul(a,a),mul(a,b));\n let b3=sum(bpp,mul(b,a2),neg(mul(a,bp)));\n const c3=mul(sub(y,x),pow(add(y,x),2));\n if(sub(b3,c3).some(z=>z%3))throw Error(\"curvature\");\n let hits=0;\n for(let k=0;k<9;k++){\n let h=[k%3,Math.floor(k/3)],D=mul(C(3),h),D2=pow(D,2),third=div(mul(C(9),pow(h,3)),C(2));\n let den=sum(C(1),mul(D,a),div(mul(D2,a2),C(2)));\n let ordinary=sub(div(mul(D2,bp),C(2)),mul(D2,mul(a,b)));\n let numerator=sum(mul(D,b),div(mul(D2,bp),C(2)),mul(third,b3));\n let exact=div(numerator,den),noCube=sum(mul(D,b),ordinary);\n let predicted=add(noCube,mul(third,c3));\n if(String(exact)!==String(predicted))throw Error(\"slope\");\n hits+=Number(String(exact)!==String(noCube));cases++;\n }\n shadow.set(i,hits);breaks+=hits;\n}\nreturn [cases,breaks,[...shadow]];\n")();
if(result[0]!==63||result[1]!==48)throw Error("replay");
```

The [marked-path jets](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-path-jet-comparison) and [ramified-Frobenius](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/ramified-frobenius) atlases motivate this division between the two ordinary responses and the extra marked residue. Matching reduction and first-order height across places does not automatically match this local transport. The next comparison is whether the source's marked defect machinery can see an operator of this type, without treating the Legendre calculation as evidence that it already does.
