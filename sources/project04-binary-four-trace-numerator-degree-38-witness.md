# A degree-38 primitive binary numerator forces four traces

The weight-incidence lower bound 30 from the [Hardy calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/72d79c58369e8a49fb65349f25e560fee8ff5254/sources/project04-binary-four-trace-numerator-degree-bracket.md) is unchanged. This explicit witness improves the upper bound from 40 to **38**. The denominator is 1 and traces are input-selected binary linear combinations.

The mask convention is bit j = coefficient of T^j. For each of the fifteen distinct irreducibles, reduction of the four coordinates is a nonzero multiple of its assigned normal. Thus that factor divides every trace in the corresponding hyperplane. Any at most three traces lie in one of these hyperplanes; four coordinate traces recover the correct gcd 1.

The search used the cheapest degree multiset, varied the degree-six factor, and canceled high coefficients in the span of n_i (P/f_i) T^j, 0≤j<deg f_i. Only the explicit polynomial tests below certify the upper bound; search failures do not exclude any degree. The factor choice at degree six and the actual binary directions both matter, beyond their incidence weights. Compare the [Fano flip atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fano-flip-optimum-recovers-lines-and-six-spheres.md) for the named-direction mechanism, the [Petersen seam atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/c6283a8b5d1bd48d004a11cd99aa3d37d7994995/concepts/petersen-seam-observation/README.md) for overlapping local addresses, and the [Ferrers denominator atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/e3fa749b88bbfe710eafd5b8d631ebcc8db8d575/concepts/marked-integral-lattice/ferrers-rectangle-extremal-newton-denominator.md) for the distinction between a degree ledger and realizable coefficients.

```js
const F=[2,3,7,11,13,19,25,31,37,41,47,55,59,61,115].map(BigInt);
const direction=[12,5,7,8,9,15,13,3,6,1,2,14,4,11,10];
const V=[235865422056n,425027649420n,146930209333n,490780218651n];
const deg=x=>x?x.toString(2).length-1:-1;
function rem(a,b){while(deg(a)>=deg(b))a^=b<<BigInt(deg(a)-deg(b));return a;}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a;}
if(Math.max(...V.map(deg))!==38 || V.reduce(gcd)!==1n)throw Error("degree / content");
if(new Set(direction).size!==15||new Set(F).size!==15)throw Error("labels");
for(let i=0;i<F.length;i++){
 const f=F[i],n=direction[i];
 for(let g=2n;2*deg(g)<=deg(f);g++)if(!rem(f,g))throw Error("not irreducible");
 const rr=V.map(v=>rem(v,f)),c=rr.find(Boolean);
 if(!c||rr.some((r,j)=>r!==(((n>>j)&1)?c:0n)))throw Error("direction");
}
```

This is local Project 04 numerator arithmetic, not Frobenius descent or a global absolute shtuka.
