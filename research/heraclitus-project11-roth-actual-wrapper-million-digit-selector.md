# A million-digit selector reduction at an actual Project 11 Roth wrapper input

The [two-tick selector calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/54f108bc9d72c9efb8d2051bd5ddfa822c76d29e/research/heraclitus-project11-roth-exact-binary-parameter-selector.md) used a standalone small numerical example. This note follows the wrapper to an **actual parameter pair it selects**, and gives a uniform-in-exponent witness using only small integer checks. It is an improvement to the internal numerical package, not a Lean-verified replacement of the outer theorem.

## Declaration chain

The original [P.M10391, 24–28](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L24-L28) routes external (d,t) to `w591814 d t` and `w149115 t`, then passes that pair into the binary form bound. The same formulas appear as `paramN` and `paramT` in [reading-edition Basic, 73–80](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/EffectiveRoth/Basic.lean#L73-L80). The active binary selector is the [P.M75506, 134–145](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M75506.lean#L134-L145) package using witness level `w002529`, defined in [P.M74725, 8–20](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M74725.lean#L8-L20). This matters: `w581183` in P.M10391 uses a different older size expression; the comparison below uses the selected simple-admissibility branch and its actual `w002529` guard. The [reading-edition WitnessParameters, 28–62 and 155–176](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/EffectiveRoth/WitnessParameters.lean) identifies that branch. The [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) provides the checked public theorem context; this note does not run that build.

External (d,t)=(3,99) selects
```
n = 240002
t_binary = 1199
β = 1/1200
α = κ + β, with α≤3.
```

## Exact certificate for every allowed κ

Simple admissibility gives κ≥2 and `3 [4(κ−1)/κ²]^n≤1`. For q=20051/10000−1/1200, put u=(q−2)^2/q². The identity 4(q−1)/q²=1−u and the bound −log(1−u)≤u/(1−u) give
```
−n log(4(q−1)/q²) ≤ n u/(1−u) < 109/100 < log 3.
```
The strict rational inequality is tested below. As 4(κ−1)/κ² is decreasing on [2,∞), admissibility forces κ>q, hence **α>20051/10000**.

Pick e=5,000,000,000. The following values satisfy the guards uniformly at all such α:
```
r=t0−1 = 2,493,641,216
ν = r+4n = 2,494,601,224
K = (d−1)(n+2)(r+2) = 1,196,967,733,769,744
H = 5000480006^960006 + K + 960008
k = 5H + e
λ = 10797552/2494601226.
```
Here H is the source h parameter. The lower guard has margin `(20051/10000)r−e−1=12016/10000>1`, and `4(d+2)/k≤1`. The upper guard follows from αr≤3r≤K+e+1. The other structural guards follow algebraically from the displayed formulas.

Write A=e+4, B=ν+2 and D=e²−4B(A−B)=116547129192688. Then A>2B and `n D/e² >11/10>log 3`. The elementary inequality log(1−v)≤−v, applied to v=D/e², proves the source's strict binary inequality at the displayed optimal λ=A/B−2. For the two rational log comparisons, expand log3 at x=1/2 as 2 Σ x^(2j+1)/(2j+1); the first three terms give a lower bound >109/100, and their sum plus the geometric tail upper bound 1/336 is <11/10.

## Rigorous size comparison and remaining proof edge

At this same n,d,t_binary the released e is 82,944,691,200. Write m=960006. Its active witness-level budget is greater than (8·10^10)^m, whereas the replacement k is less than 6(6·10^9)^m. Since 8^10>10^9 and 6^5<10^4, the ratio of the old budget to the new one exceeds 10^(1.1m−1). Thus the numerical witness-level budget drops by **over one million decimal digits** at this actual wrapper input. This bound does not use floating-point logarithms, or construct either enormous integer.

The assembly implication in P.M75506 takes arbitrary k; the positive-input bridge in [P.M10391, 84–92](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L84-L92) uses a `PrimeSelection` at the same k and then evaluates `scaledCutoff`. Therefore a replacement cannot be made by editing the final bound alone. It must instantiate the generic witness and prime-selection steps at the new k before passing through the shear and binary-to-Roth bridges. That proof has not been rebuilt here, and the published outer cutoff is unchanged.

```js
const n=240002n,d=3n,T=1200n,e=5000000000n,num=20051n,den=10000n;
const qn=num*T-den,qd=den*T,X=(qn-2n*qd)**2n,Y=qn**2n;
if(!(100n*n*X<109n*(Y-X)))throw Error("admissibility lower bound");
const r=(e+1n)*den/num+1n,nu=r+4n*n,A=e+4n,B=nu+2n,K=(d-1n)*(n+2n)*(r+2n);
const D=e*e-4n*B*(A-B),m=4n*n-2n;
if(!(num*r-(e+1n)*den>den&&3n*r<=K+e+1n&&A>2n*B&&D>0n&&10n*n*D>11n*e*e))throw Error("witness");
if(m!==960006n||e+2n*n+2n!==5000480006n||32n*n*d*d*T!==82944691200n)throw Error("source specialization");
if(!(8n**10n>10n**9n&&6n**5n<10n**4n&&11n*m-10n>10000000n))throw Error("digit saving");
```
