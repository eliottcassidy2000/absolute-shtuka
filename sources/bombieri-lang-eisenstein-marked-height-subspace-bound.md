# Exact Eisenstein chart and nearly linear height for the two-prime donor witness

The [shared 7/349 wrapped chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/731674ec8cd9dfcfaedbf3b19a81026cbb8e58a5/sources/bombieri-lang-wrapped-donor-seven-349-one-crt-witness.md) fixes both local root branches and asks for one integer C. The elementary positive norm gives a square-root lower bound. The same frame admits (i) a direct extended-gcd calculation of the exact least height and (ii) a much stronger, ineffective asymptotic lower bound by the p-adic Subspace Theorem. These are distinct assertions.

## One Eisenstein gcd, no separate choice of residues

Let ω²+ω+1=0. Since F(3C)=9C²+9C+3=N(3C+1−ω), the marked branches are captured by the specific prime factors π₇=2−ω and π₃₄₉=20+3ω. Their norms are 7 and 349 respectively. Modulo π₇ the residue of ω is 2 mod 7; modulo π₃₄₉ it is 226 mod 349 because 20+3·226=698. These are precisely the branches B=1 mod 7 and B=225 mod 349 of the earlier construction. Simplicity of the roots identifies the lifts at all powers.

For depths N,M, put Q=7^N·349^M and Δ=π₇^N π₃₄₉^M=A+Dω. Then the marked congruence is exactly Δ | (3C+1−ω). The coefficients A,D are coprime: a rational prime dividing both would force both conjugate prime factors over one of 7 or 349 into Δ, contrary to its specified factors. Also gcd(D,Q)=1 by the norm identity A²−AD+D²=Q. Multiplying by the conjugate of Δ shows the ω coefficient of (3C+1−ω) times that conjugate is −(3C+1)D−A. The rational coefficient is divisible by Q whenever the ω coefficient is, by the norm identity and invertibility of D. Thus the exact common read is

    C ≡ (−A·D⁻¹−1)·3⁻¹ mod Q.

The centered representative realizes the least absolute height for the one moving coefficient. This procedure does not require solving for the Lean size exponent g; the earlier two-prime proof guarantees that some g realizes this same branch pair. At N=3,M=2 the formula reproduces C=2,582,326.

## Why every fixed power saving in height eventually fails

Let β_p be the chosen p-adic root of 9X²+9X+3, p∈{7,349}. For any ε>0, for all sufficiently large products Q=7^N·349^M, uniformly in the depths, every common integer witness satisfies |C|>Q^(1−ε). The upper bound Q/2 from centered reduction is unchanged.

Apply the p-adic Subspace Theorem, e.g. the form quoted by [van der Poorten and Schlickewei, Lemma 1](https://doi.org/10.1017/S1446788700033336X), to (C,1). At infinity take the two coordinate forms. At each p take X−β_pY and Y, independent forms with algebraic coefficients. The product of their absolute values is at most |C|/Q. Put H=max(1,|C|). If H≤Q^(1−ε) and 0<ε<1, this product is at most H^(−ε/(1−ε)). The theorem confines such integral vectors to finitely many proper rational lines. Each line contains at most one vector of the form (C,1). No fixed C can meet unbounded product precision because F(3C) is a fixed nonzero integer. This proves the bound. It imports the Subspace Theorem rather than reproving Roth, and it does not make the sufficiently-large threshold effective.

The geometry distinguishes two facts: an arbitrarily deep common residue exists, but under any fixed exponent saving on the height it ceases to be realizable. Unlike the elementary norm inequality, the argument uses that the two prime places and the algebraic branch at each are fixed.

```js

const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d];
const pow=(z,n)=>{let s=[1n,0n];while(n){if(n&1n)s=mul(s,z);z=mul(z,z);n>>=1n}return s};
const inv=(a,m)=>{const eg=(a,b)=>{if(!b)return[a,1n,0n];const [g,s,t]=eg(b,a%b);return[g,t,s-a/b*t]};const [g,s]=eg((a%m+m)%m,m);if(g!==1n)throw Error("gcd");return (s%m+m)%m};
for(let n=1n;n<=16n;n++)for(let m=1n;m<=12n;m++){
 const Q=7n**n*349n**m,[A,D]=mul(pow([2n,-1n],n),pow([20n,3n],m));
 if(A*A-A*D+D*D!==Q)throw Error("norm");
 let C=((-A*inv(D,Q)-1n)*inv(3n,Q)%Q+Q)%Q;
 if(2n*C>Q)C-=Q;
 const f=9n*C*C+9n*C+3n;
 if(f%Q!==0n||(3n*C+1n-2n)%7n!==0n||(3n*C+1n-226n)%349n!==0n)throw Error("branch");
 if(n===3n&&m===2n&&C!==2582326n)throw Error("sample");
}
console.log(192);

```
