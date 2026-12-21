# The released Roth height composition needs 2^58, not 2^64

This closes the next numerical edge of the [exact exit-wrapper audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cc91cb05f7cdbad8ac238a8cb8153326ad17321c/research/heraclitus-project11-roth-exit-wrapper-sharp-coefficient.md). The external [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) is unchanged. This is a proof of an arithmetic replacement for the last comparison in the original source, not a new Lean build or a reconstruction of the unpublished absolute-shtuka definition. The [MIT checks](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) certify the released target, not this proposed numerical edit.

## The typed consumer of the exit bound

Write g=t+1, P=floor(log₂(dg))+2, n=w591814(d,t), and let k and B be the exact polynomial and exit arguments from w978737. At [M02176, w160844](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M02176.lean#L37-L46) the two consumers J₀,Q are set to the same B by [M00090, w978737](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L98-L109). Substituting in [M10391, w283155 and w836684](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L18-L28), and applying [M16800, w730895](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M16800.lean#L318-L327), the numerical height multiplier before the final domination is
```
H=(d+4){ [ (2B+1)(k+1)^2 + 1 ](d+2)^2 + 8(d+2)g }.
```
The two calls give 2B+1, not B². This distinction is essential on the binary-log scale.

On the entire legal grid H ≤ 2^(2^58 g^6 P^5). The same shape with 2^57 fails already for (d,t)=(3,0) for this composition. Thus 2^58 is the least power-of-two coefficient for the exact assembled multiplier, matching the format of w978737. The lower test does not bound what another proof of the mathematical theorem could achieve.

## Exact domination and lower test

The [released final comparison](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L110-L139) gives n≤12Pg² and k≤2^(45Pn), with d,g≤2^P, n≥26, P≥3. The bracket with (2B+1)(k+1)^2+1 is bounded by 4B(k+1)^2 before multiplying by (d+2)^2. Bound the final addition by twice its larger summand and use d+4,d+2≤2^(P+1). Then
```
log₂ H ≤ log₂ B + 90Pn + 3P + 8 ≤ log₂ B + 91Pn.
```
The alternative summand has total log bound 3P+6, including the factor for the addition and d+4, and costs less. The additive budget 91Pn contributes less than 41 to log₂ H/(g^6P^5) since 91Pn/(g^6P^5)≤1092/(g^4P³).

For P≥4 the exit audit gives log₂ B<164000000000000 P²n³. Hence the assembled coefficient is below 164000000000000·1728+41=283392000000000041<2^58. At P=3 the only possibilities are d=2,3 with g=1 and n=26. The upper exit coefficient is 232457171080437, so the assembled coefficient is below that number times 26³/27 plus 41, again below 2^58. At d=3,t=0 the exact exit lower coefficient is 232457171080436, already greater than 2^57·27/26³, and H≥B. Everything after those interval checks is the following integer arithmetic.
```js
const n3=26n**3n, p3=27n;
if(!(164000000000000n*1728n+41n<2n**58n))throw Error("large budgets");
if(!(232457171080437n*n3+41n*p3<2n**58n*p3))throw Error("small budget");
if(!(232457171080436n*n3>2n**57n*p3))throw Error("lower witness");
```
Consequently the same closing monotonicity step with the proven nonnegative height multiplier can use 2^58 in place of 2^64. The analytic proof upstream is unchanged. This does not identify the exact least integer coefficient, only the least power of two for this composition.
