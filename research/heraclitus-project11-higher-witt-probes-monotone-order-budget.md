# Higher Witt coefficients: exact diagonal precision for monotone order banks

This extends the [all-length first-probe formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3ff393fadaf4346d399daca1e4b6e598fd3181d5/research/heraclitus-project11-all-first-witt-probes-factorial-jet.md). It covers higher translation orders as well as first probes, without assuming that the Witt coordinates translate independently.

Let R=O/π^N for a mixed-characteristic DVR with residue field F_q and e=v_π(p). For length d and each digit j, retain the pure coefficients of translation at orders 1,p,...,p^(s_j), where s_0≤s_1≤...≤s_(d−1). Put P_j=p^(s_j). At each named lifted residue point translate to the origin. The smallest algebra quotient keeping the probes and evaluations is an independent collection of slots x^a, of lengths
```
max(0, N−e Σ_j v_p(floor(a_j/P_j)!)).
```
This is also the exact quotient if, instead of just powers of p, every pure order 1 to P_j is retained. At each digit the floor value has exactly P_j preimages, so the entire composition length is precisely ∏_j P_j times the all-first-bank length at the same q,d,N,e. In particular p=2,q=4,d=3,N=2 and (s_0,s_1,s_2)=(0,1,2) give 20,480 digits, eight times 2,560. The common probe kernel still consists exactly of the named point functions.

## Two ingredients

For a word of probes introduce one independent translation variable per occurrence, in its specified Witt digit. Its joint coefficient at the origin is an ordinary coefficient of the polynomial evaluated on the Witt sum of these elementary translations. Each Witt coordinate of that sum is the sum of the variables in that digit plus a polynomial depending solely on lower-digit variables. This follows directly by recursion on the ghost equations, and is an integral statement about the ordinary Witt addition polynomials.

First bound an arbitrary observation column. Label the a_j copies of the factor x_j, and expand the specified joint coefficient of their product. Each factor must use some variable, since the sum has zero constant term. Partition the copies of x_j by their identical assigned monomials in the translation variables. If a monomial uses at least one variable, its multiplicity m cannot exceed P_j: the variable lies in digit at most j, and the target exponent on that variable is bounded by P_j by monotonicity. The orbit under permuting the a_j copies has size a_j!/∏ m!, with the same polynomial coefficient on the whole orbit. For each 1≤k≤s_j, Σ_m floor(m/p^k)≤floor(a_j/p^k), and for k>s_j the class multiplicities contribute nothing. Legendre's formula therefore shows that the orbit contributes a multiple of p^{v_p(floor(a_j/P_j)!)}. Applying this independently at every digit gives the stated common column divisor. This bound actually holds with all pure orders up to each P_j.

Second obtain a matching square set of observations. For column x^a, use floor(a_j/P_j) probes of order P_j and, for the remainder at that digit, the base-p digits' worth of probes of orders p^k for 0≤k<s_j. Sort the columns and these rows by weighted degree, then by the highest differing Witt digit. A row has target translation exponents whose sums in the named digit equal that row's index. The triangular description of the Witt sum shows the matrix is triangular in that order: first compare total exponents of variables in the highest digit, and if equal move downward. At equality in every digit no lower-variable carry term is used. Thus the diagonal coefficient is ∏ a_j! divided by the product of the factorials of the orders in its row. By Legendre's formula and the base-p partition, its valuation at p is exactly Σ v_p(floor(a_j/P_j)!). Dividing each column by a generator of that ideal over O leaves an integral triangular matrix with units on its diagonal. Every weight has finitely many columns, so it is invertible weight by weight. This proves sharpness over R, including all mixed monomial cancellations.

For the all-orders bank the joint observation kernel is a stable ideal: the Hasse product formula for a pure order m≤P_j uses only the pure orders 0,...,m in that digit, and iterating it retains the bank. The two banks have **the same** observation kernel by the two ingredients, so the same ideal works for the powers-only bank. CRT separates points, since sufficiently high translated coordinate powers vanish and the residue points are different. A class killed by the retained probes has no nonempty-word observations; its point evaluations determine it. Independent local constants supply all point functions.

## A sharp warning about unequal banks

Without monotonicity the proposed coordinatewise formula can fail even mod 2. At length two with p=2 and (s_0,s_1)=(1,0), translate twice in digit zero with variables U,V. The second Witt coordinate at the origin is −UV. The observation D_(2e_0)^2 of x_1² is the coefficient of U²V², exactly 1. The unordered-depth slot formula would kill x_1² mod 2, so a lower digit's extra order can buy a higher-digit observation. This is an explicit counterexample to dropping the ordering hypothesis, not a classification of every nonmonotone bank.

## Source ledger and replay

Original Project 11 [M44118.lean](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L215-L275): the composition theorem at line 215 expands probe compositions in the coefficient basis; `w424485` proves commutation; `w150186` gives translation addition; `w047974` reads coefficients as evaluations. The source's Hasse/product identity is the `w079083` invoked in its [first-order Leibniz specialization](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L298-L310). The [reading edition at f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) had no new revision. This new argument reconstructs an integral local precision quotient from the coefficient interface; it is not a claim of Lean compilation or of global descent. The check uses 882 exact integer matrix entries on six monotone W₂ banks, plus the explicit nonmonotone obstruction.

~~~js
function replay() {
function observation(a,b,D){
const L=D.length,Z=Array(L).fill(0),digits=D.map(x=>x[0]),cap=D.map(x=>x[1]),as=i=>Z.map((_,j)=>+(i===j)), key=a=>a.join(',');
const plus=(a,b)=>a.map((x,i)=>x+b[i]);
const X=[],Y=[];for(let i=0;i<L;i++)if(!digits[i])X.push([as(i),1n]);else Y.push([as(i),1n]);
for(let i=0;i<L;i++)for(let j=i+1;j<L;j++)if(!digits[i]&&!digits[j])Y.push([plus(as(i),as(j)),-1n]);
let f=new Map([[key(Z),[Z,1n]]]);
for(const P of [...Array(a).fill(X),...Array(b).fill(Y)]){
 const next=new Map;
 for(const [u,c] of f.values())for(const [v,d] of P){const t=plus(u,v);if(t.some((x,i)=>x>cap[i]))continue;const k=key(t);next.set(k,[t,(next.get(k)?.[1]??0n)+c*d]);}
 f=next;
}
return f.get(key(cap))?.[1]??0n;
}
const fac=n=>{let x=1n;for(let i=2n;i<=BigInt(n);i++)x*=i;return x;};
const v2=n=>{if(!n)return Infinity;let v=0;while(n%2n===0n){n/=2n;v++;}return v;};
function parts(x,s,j){
 let A=[];for(let k=0;k<s;k++)if(x&(1<<k))A.push([j,1<<k]);
 for(let k=0;k<Math.floor(x/(1<<s));k++)A.push([j,1<<s]);return A;
}
let checks=0;for(const [s0,s1] of [[0,0],[0,1],[0,2],[1,1],[1,2],[2,2]])for(let a=0;a<=6;a++)for(let b=0;b<=6;b++)for(let A=0;A<=6;A++)for(let B=0;B<=6;B++){
 if(a+2*b!==A+2*B)continue;const D=[...parts(A,s0,0),...parts(B,s1,1)],x=observation(a,b,D),e=v2(fac(a>>s0))+v2(fac(b>>s1));checks++;
 if(v2(x)<e||B>b&&x!==0n)throw Error('column');
 if(A===a&&B===b&&x!==fac(a)*fac(b)/D.reduce((z,[_,n])=>z*fac(n),1n))throw Error('diagonal');
}
const carry=observation(0,2,[[0,2],[0,2]]);
if(carry!==1n)throw Error('carry');
return [checks,String(carry)];
}
console.log(replay());
~~~
