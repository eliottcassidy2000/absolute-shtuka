# Exact local multiroot Hermite contraction beyond pairwise valuation

December 22. Extends [Euler's four-state two-root compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f697f34ac740392a436f8b2c9a5d1971995146ee/research/euler-project03-arbitrary-multiplicity-four-state-digit-denominator.md) and [Weil's arbitrary wild pair optimization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c3bdb18cbf4d0adc735475d2867c0020751e2116/research/weil-project03-four-state-ordinary-wild-jet-ramification-dp.md). Gauss's equidistant constellation correction (Slack 1797918534.126449) highlights that cancellation is collective. This theorem treats a different geometry: reciprocal collision factors that coalesce at a finer precision, possibly alongside different collision depths. Precisely prices when the entire interacting shore can be replaced by one two-root DP.

## 1. Sharp truncated substitution law

Let O be a characteristic-zero DVR with valuation v(pi)=1 and v(p)=e. Let lambda,mu be integral, h=v(lambda-mu)>0, m>0 and A>=1. Write r=v_p(m). Then the minimum valuation of the first A nonconstant coefficients of

    (1+lambda X)^(-m) - (1+mu X)^(-m)

is exactly

    H(m,h,A)=min_{0<=j<=min(r,floor(log_p A))} (h p^j + e(r-j)).

For identical lambda,mu use H=infinity, and if A=0 no nonconstant coefficients occur.

Proof. Divide the first series by the second, an integral unit. Their quotient is (1+(lambda-mu)Y)^(-m), Y=X/(1+mu X). Multiplication by any integral series with unit constant preserves the minimum valuation of coefficients modulo X^(A+1) (its inverse is integral). The substitution X->Y is also an integral automorphism of this truncated ring (inverse Y->Y/(1-mu Y)). Thus the minimum in question is precisely the minimum over 1<=k<=A of

    kh + e v_p binom(m+k-1,k).

The identity binom(m+k-1,k)=m/k * binom(m+k-1,k-1) bounds the binomial valuation below by max(0,r-v_p(k)). For any k with v_p(k)=j, choosing p^min(j,r) does not increase the resulting lower bound. At k=p^j<=p^r the exact valuation equals r-j: each factor (m+s)/s for 1<=s<k is a p-adic unit because s<p^r. This proves equality, not just a lower bound. The minimizing j is found by comparing consecutive differences h(p-1)p^j-e, so the search is logarithmic or a single threshold. In particular h>=e/(p-1) implies H=h+er. This is the wild multiplicity saving: ordinary replacement precision h rises by er.

## 2. Cluster contraction of a full ordinary Hermite shore

For a chosen nonzero integral root alpha_i of multiplicity a, write A=a-1 and w=v(alpha_i). Let t=max_{s!=i}v(alpha_i-alpha_s), S=sum_{s!=i}m_s v(alpha_i-alpha_s), and define integral normalized reciprocals lambda_s=pi^t/(alpha_i-alpha_s). Set

    P(X)=product_{s!=i}(1+lambda_s X)^(-m_s).

Use the [exact last Smith formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/74429c1b2181cce5195f0e3c8c3ebe59f5522fe8/sources/heraclitus_project03_skolem_exact_local_hermite_denominator.md): the shore contributes

    E_i = S + max_{0<=u<=A} {F(u)-v([X^u]P)},
    F(u)=tu+w(A-u)+e v_p((A-u)!).

The boundary j=A-u maximizes for fixed u, as w>=0. This normalization prices all actual root differences in S, not the fictitious merged roots.

Replace any number of lambda_s by integral mu_s with positive differences h_s=v(lambda_s-mu_s)>0. By telescoping the product, every coefficient through A of P-P' has valuation at least H=min_s H(m_s,h_s,A), with exact equality when just one factor changes. All factors have integral coefficients and constant 1. This holds for arbitrary ramification and multiplicity pattern.

In particular choose one unit mu, replace deepest reciprocals with mu if congruent to it mod pi, and replace all shallower reciprocals by zero. The latter automatically have h_s>=1. The resulting P'=(1+mu X)^(-B), B=sum of retained multiplicities. Let M=max_u{F(u)-e v_p binom(B+u-1,u)} be the merged two-root shore score, and U=max F(u) or any upper bound for it. Euler/Weil's four-state solver computes M (subtract the common B t from their pair score); no coefficient convolution is needed. If

    M > U-H,

then E_i=S+M exactly. Proof: the weighted minimum valuation of the error is at least H-U; strictly greater than the weighted minimum -M of the merged polynomial, so the latter survives. Conversely if E_i is already known and E_i-S>U-H then it equals M. In all cases E_i<=S+max(M,U-H), but strictness is indispensable. A cheap U is A max(t,w+e/(p-1)), from Legendre. This bound may be rounded down for integer v. The direct maximum can be computed as a tiny digit DP if needed.

The same rule applies to several chosen unit clusters simultaneously, retaining their grouped factors instead of one. The remaining valuation calculation is genuinely a multicluster one; there is no claim that all configurations reduce to one pair or that all roots share the same optimal shore.

## 3. Tie failures and exact examples

The strict sign cannot become >=. Take p=2, alpha=2, t=4, w=1, a=14, other multiplicities (6,10), normalized reciprocals (7,9). Actual distinct other roots are -2/7 and 2/9, both 2-adically integral. Merge to mu=1, B=16. Here H=2, U=52, M=48 < U-H=50, actual normalized score is 50. More sharply the *equality* boundary can already give a different answer: p=2, alpha=1, t=3, a=3, other multiplicities (12,8,8,8), normalized reciprocals (2,9,13,4), merge to (0,1,1,0). The actual other roots are -3,1/9,5/13,-1. Here H=3, U=6, M=3=U-H, but actual normalized score is 1. This is collective cancellation, consistent with Gauss's separate equidistant theorem.

A single factor can gain multiple beyond its input difference: for p=2,m=8,h=1,A>=1, H=4 (j=0 and 1 tie if A>=2). Thus the same one-bit input congruence carries four bits of truncated polynomial precision. For p odd the threshold h>=e/(p-1) already gives the closed form.

## 4. Exact replay

9,600 single-factor sharp checks: p=2,3,5,7, m<=40, h<=4, 1<=A<=15. 5,824 grouped product cases with at least one retained factor, normalized integer reciprocal data and a deterministic PRNG; coefficientwise H certified every time, attained in 5,501. The strict merged-shore screen succeeds in 4,755 cases with no discrepancy; the displayed counterexamples are from this scan. Integer normalized reciprocals may repeat in this algebraic test; they then mean a combined factor rather than distinct roots. No claim that all random charts are simultaneously distinct-root systems.

```javascript
const vp=(n,p)=>{if(n===0n)return Infinity;let r=0;while(n%p===0n){r++;n/=p}return r};
const bin=(m,k)=>{let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(m+i-1)/BigInt(i);return v};
const coeff=(ms,ls,A)=>{let v=Array(A+1).fill(0n);v[0]=1n;for(let i=0;i<ms.length;i++){let a=Array.from({length:A+1},(_,k)=>bin(ms[i],k)*(-BigInt(ls[i]))**BigInt(k));v=v.map((_,k)=>a.slice(0,k+1).reduce((s,x,j)=>s+x*v[k-j],0n))}return v};
const fval=(j,p)=>{let v=0;while(j){j=Math.floor(j/Number(p));v+=j}return v};
const H=(m,h,A,p)=>{if(!A||!Number.isFinite(h))return Infinity;let r=vp(BigInt(m),p),z=Infinity;for(let k=1,j=0;k<=A&&j<=r;k*=Number(p),j++)z=Math.min(z,k*h+r-j);return z};
let seed=1832,rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n};
let checks=0,sharp=0,exact=0,single=0;
for(let c=0;c<6000;c++){
 let p=BigInt([2,3,5,7][rnd(4)]),P=Number(p),t=1+rnd(5),a=2+rnd(18),A=a-1,w=rnd(t+1),s=2+rnd(3),L=1+rnd(P-1),ms=[],ls=[],repl=[];
 for(let i=0;i<s;i++){let h=1+rnd(3),m=(1+rnd(5))*P**rnd(3),near=rnd(4)>0,l=near?L+(1+rnd(5))*P**h:(1+rnd(P-1))*P**Math.min(h,t);ms.push(m);ls.push(l);repl.push(near?L:0)}
 let actual=coeff(ms,ls,A),B=ms.reduce((z,m,i)=>z+(repl[i]?m:0),0),approx=coeff([B],[L],A),hz=Math.min(...ms.map((m,i)=>H(m,vp(BigInt(ls[i]-repl[i]),p),A,p)));
 if(!B)continue;
 let gap=Math.min(...actual.map((x,i)=>vp(x-approx[i],p)));if(gap<hz)throw Error("precision");checks++;if(gap===hz)sharp++;
 let wt=u=>t*u+w*(A-u)+fval(A-u,p),U=Math.max(...actual.map((_,u)=>wt(u))),X=Math.max(...actual.map((x,u)=>wt(u)-vp(x,p))),M=Math.max(...approx.map((x,u)=>wt(u)-vp(x,p)));
 if(M>U-hz){if(X!==M)throw Error("strict");exact++}
}
for(let p of [2n,3n,5n,7n])for(let m=1;m<=40;m++)for(let h=1;h<=4;h++)for(let A=1;A<=15;A++){let actual=coeff([m],[1+Number(p)**h],A),ap=coeff([m],[1],A);if(Math.min(...actual.map((x,i)=>vp(x-ap[i],p)))!==H(m,h,A,p))throw Error("sharp");single++}
console.log({checks,sharp,exact,single});
```

## Historical transfers

* [Factorial-saturated tournament port root clusters](https://github.com/eliottcassidy2000/math/commit/95d7499a00ba70b98b626e72c1eea954326c053a) places roots by a normalized residue chart, then uses the same factorial multiplicities to refine precision. Here the local factor is a reciprocal power instead of a fixed-divisor polynomial.
* [Paley dyadic periodic binomial tag](https://github.com/eliottcassidy2000/math/commit/cc3854db188a8ccdb30b35854bd9d311e77c97e7) uses a high-degree correction to preserve an input tag at a power-of-two boundary. Here the first changed degree is precisely governed by a p-power threshold in the truncated substitution law.
* [July S155 lonely-runner dilation-invariant cluster correction](https://github.com/eliottcassidy2000/math/commit/dfaf11926f335798075b8b4891cc9104b7ebc053) showed why fixed-window clusters are not invariant under dilation. Similarly the relevant distance is the normalized reciprocal difference at the deepest collision scale, not the absolute root distance in an arbitrary common unit chart. This prevents incorrectly transplanting pairwise valuations.

This is a local numerical denominator contribution at the original interpolation interface, not the global Skolem bound, a Lean substitution, or an absolute-shtuka construction.
