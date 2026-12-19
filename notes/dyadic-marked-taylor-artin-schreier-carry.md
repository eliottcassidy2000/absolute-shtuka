# Depth-one dyadic Taylor transport: a finite Artin–Schreier carry

**Local theorem.** This fills the dyadic depth-one gap from [the odd-prime comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bec9d2bc19c26985018e88ead1901d1397a0e099/notes/marked-taylor-p-curvature-first-denominator.md) under a nilpotence assumption. It neither identifies this datum in the Lean source nor proves cross-prime gluing.

Take a 2-adically complete, torsion-free, smooth chart, with étale coordinates t_i, an integrable connection on a finite locally free M, and a marked direct summand L. Write N_i=∇_(∂/∂t_i). Let ψ,φ be two Frobenius lifts, with φ(t_i)−ψ(t_i)=2h_i. Suppose each reduced 2-curvature Ψ_i is nilpotent. Bars below reduce modulo 2 in the common Frobenius frame; in particular each curvature operator is first pulled back there.

Then the Taylor comparison T converges. The difference between the actual transported L and first-order transport, expressed by graph matrices modulo 4, is twice the off-diagonal block on L of the unique nilpotent operator D with

    D + D² = A,     A = Σ_i h̄_i² F^*(Ψ_i).

Equivalently D = A+A²+A⁴+A⁸+⋯, a finite sum. In one coordinate, with h a unit at the site, the first-order rule has the right line modulo 4 **iff** curvature preserves the marked line. For the entire lift family, it has the right filtration **iff** each Ψ_i preserves that filtration. A single combined shift tests the weighted sum A, not each individual direction.

## Proof

Modulo 2, the coordinate derivation has square zero, so N_i² reduces to Ψ_i. Nilpotence gives an exponent b_i for which N_i^(2b_i) sends M into 2M. Since N_i is ℤ₂-linear, higher powers gain at least floor(k/(2b_i)) bits. Together with integrality of each 2^k/k!, this proves convergence, also for the finite-coordinate multivariate product.

For a multi-index k, before applying connection powers the coefficient has valuation Σ_i s₂(k_i), where s₂(k) counts its nonzero binary digits. The only nonconstant terms that can appear modulo 4 have exactly one active coordinate and k_i a power of two. The k_i=1 terms are the ordinary first-order Taylor response. The k_i=2^j terms, j≥1, after dividing by 2 and reducing, are precisely (h̄_i² F^*Ψ_i)^(2^(j−1)); the factorial's odd part reduces to 1. Integrability makes the Ψ_i commute, so the sum of these powers over i is the same as the powers of their sum A. Iterated squaring telescopes D+D²=A. If D is any nilpotent solution, iterating D=A+D² recovers the displayed finite series, proving uniqueness.

In the graph of the transported summand the diagonal block is identity modulo 2, and the off-diagonal block is zero modulo 2. Consequently the new digit after subtracting first-order transport is the indicated block of D; the normalization of the graph does not feed back at mod 4. Preservation of L under D is equivalent to preservation under A because each is a polynomial in the other. Choosing one nonzero coordinate shift at a time recovers the last assertion.

## Constant-connection witness and exact replay

With one nilpotent shift J on a five-term chain, the curvature J² and the same-digit fourth derivative J⁴ both contribute. For the first marked line, the curvature's off-diagonal vector is just e₂, but the comparison residual is e₂+e₄. Shorten the active chain by making J(e₂)=0, keeping the ambient dimension and marked line: the first curvature vector stays e₂ and the residual becomes just e₂. Thus a single marked curvature vector is insufficient, while the nilpotent operator is sufficient.

The replay checks 1,016 constant commuting connection/shift inputs in ranks 2–8. It computes both integral Taylor transports modulo 4 and verifies the equation for the residual, rather than defining that residual by the equation.

```js
if(new Function("\nfunction coefficient(k){if(!k)return 1; let q=1,e=0;for(let i=1;i<=k;i++){let j=i;while(j%2===0){j/=2;e++;}q=q*(j%4)%4;}return e>=k? q: (k-e>=2?0:(1<<(k-e))*q%4);}\nlet count=0;\nconst sum=(a,b)=>a.map((x,k)=>(x+b[k])%4),scale=(a,c)=>a.map(x=>(x*c)%4);\nconst mul=(a,b)=>a.map((_,k)=>a.slice(0,k+1).reduce((x,y,j)=>x+y*b[k-j],0)%4);\nfor(let n=2;n<=8;n++){\nconst O=Array(n).fill(0),I=O.map((_,i)=>+(i===0));\nconst poly=m=>O.map((_,i)=>i?m>>(i-1)&1:0);\nconst pow=(a,k)=>k===0?I:mul(a,pow(a,k-1));\nconst exp=a=>{let y=I;for(let k=1;k<n;k++)y=sum(y,scale(pow(a,k),coefficient(k)));return y;};\nfor(let mask=0;mask<1<<(n-1);mask++)for(let h of [0,1])for(let j of [0,1]){\n const A=poly(mask),B=poly((mask*31+7)&((1<<(n-1))-1)),X=scale(A,h),Y=scale(B,j);\n const T=mul(exp(X),exp(Y));const base=sum(I,scale(sum(X,Y),2));\n const D=T.map((x,i)=>((x-base[i]+4)%4)/2);\n const S=sum(mul(X,X),mul(Y,Y)).map(x=>x%2);\n if(sum(D,mul(D,D)).map(x=>x%2).join()!==S.join())throw Error(\"carry\");\n count++;\n}}\nreturn count;")()!==1016)throw Error("replay count");
```

This supplies a dyadic local reconstruction rule in terms of a genuine compared operator. It is not a statement that marked tournament adjacency or the measured Frobenius rank gate already provides that operator.
