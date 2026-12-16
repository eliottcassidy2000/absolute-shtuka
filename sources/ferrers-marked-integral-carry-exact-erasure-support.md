# Exact reserve support for a marked integral coefficient

The [weighted carry lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5ba00f8446c87054405f12a9761d182552cc3b93/sources/bombieri-lang-weighted-carry-one-integral-mark.md) bounds the height of a single polynomial realizing every local primitive image. Its number of independent monomials need not be bounded. This note builds a Ferrers-style box where the needed support, including its deletion redundancy, is exact.

Choose distinct primes \(p_1,\ldots,p_m\), integer \(B>2m\), and variables evaluated by \(X_i=t^{B^i}\), \(Y_i=p_i t^{2B^i}\) for \(0\le i<m\) (relabel the primes from zero in those formulas). Mark \(E=2\sum_iB^i\). At degree cap \(m+d\), \(1\le d<m\), the monomials of exponent \(E\) are in bijection with subsets \(F\) of \(\{1,\ldots,m\}\) of size at most \(d\): take \(X_i^2\) for \(i\in F\), and \(Y_i\) elsewhere. Every digit of an evaluated monomial is less than \(B\) before carrying, since its exponent contribution at one digit is at most twice its degree. Thus this is an exhaustive marked fiber, not a selected menu. Its coefficient is \(\prod_{i\notin F} p_i\). The gcd of the whole fiber is \(1\).

A bank tolerates \(e\) monomial deletions when after any \(e\) or fewer deletions one can still make \(t^E\) by an integer combination of the surviving monomials. This permits recomputing the combination, not pretending an erased coefficient is still available. Let \(\Sigma(h)\) be the sum of the \(h\) largest subset sizes in the list of all subsets of \([m]\) of size at most \(d\), with their multiplicities. Then the exact budget is the smallest \(h\) with
\[
 \Sigma(h)\ \ge\ m(e+1).
\]
It is impossible if \(e+1>\sum_{j=1}^d\binom{m-1}{j-1}\). In the whole first layer, whenever \(e+1\le\binom{m-1}{d-1}\), the formula simplifies to \(\lceil m(e+1)/d\rceil\).

Indeed, a selected monomial tests all the primes in its missing set \(F\) at once: at each such prime its coefficient is a unit. After deletion the gcd is \(1\) exactly when the surviving missing sets cover all \(m\) primes. Thus each prime must be covered at least \(e+1\) times initially. Summed degrees give the lower bound. To attain it, use full layers of largest sets and a balanced simple family from the last partial layer. For any \(h'\) distinct \(j\)-subsets there is a choice with vertex degrees differing by at most one: minimize the sum of degree squares. If \(u\) has degree at least two greater than \(v\), among the selected sets containing \(u\) and not \(v\) there must be one whose swap \(u\mapsto v\) is absent. Otherwise swapping would inject the more numerous selected \(u\)-only sets into the less numerous \(v\)-only sets. Swapping reduces the sum of degree squares, a contradiction. Full layers contribute equally to every prime, so the attained minimum coverage is \(\lfloor\Sigma(h)/m\rfloor\).

In particular at \(d=1\) every local reduction can use *one* monomial, but no global integral lift has fewer than \(m\) terms. At \(m=5,d=2\), no-fault cost is three terms. One deletion costs exactly five, using the edges of a pentagon as the missing pairs. Two deletions cost exactly eight, and three deletions cost all ten edges of \(K_5\). At \(m=5,d=3,e=6\), all ten triples plus three distinct pairs are needed and sufficient: choose the three pairs to cover all labels. This is the first-layer-to-next-layer mechanism, not a proof about Collatz, the generic tuple size predicate, or actual shtukas.

The attachment to tournament geometry is the labelled edge bank before orientation: each chosen pair jointly protects two labels. Orienting it doesn't buy a second read. This is the algebraic counterpart of the paired-read discussion, with missing-prime divisibility replacing a twin distinction and a genuinely fixed common exponent in place of a modular address.

```js
let cases=0;
for(let m=2;m<=4;m++)for(let d=1;d<m;d++){
 const pc=n=>{let j=0;for(;n;n&=n-1)j++;return j;};
 const U=Array.from({length:1<<m},(_,i)=>i).filter(i=>pc(i)>0&&pc(i)<=d).sort((i,j)=>pc(j)-pc(i)),opt=[];
 for(let mask=0;mask<1<<U.length;mask++){
  const z=Array(m).fill(0);for(let i=0;i<U.length;i++)if(mask>>i&1)for(let j=0;j<m;j++)z[j]+=(U[i]>>j)&1;
  const f=Math.min(...z),h=pc(mask);opt[h]=Math.max(opt[h]??0,f);
 }
 let S=0;for(let h=0;h<=U.length;h++){if(h)S+=pc(U[h-1]);if(opt[h]!==Math.floor(S/m))throw Error(JSON.stringify({m,d,h}));cases++;}
}
console.log({cases});
```
