# Closing a bounded donor chart: one marked residue and the triangle–tetrahedron cutoff

Start with the [marked carriers atlas, T01–T04](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md) and the [bounded open donor chain](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a230f0b426497d033297c972dd851a5991e22c46/sources/bombieri-lang-lean-donor-carries-sharp-shared-height.md). Closing the chain changes the arithmetic: a collection of bounded comparisons can force denominators at primes which are absent from the individual coefficients.

Put \(a=2^g-1,\ B=a^2,\ 1\le r,\ 2r\le g\), and work on the torus in the \(X_i\). For a selected marked arrow \(i\to j\) choose \(\epsilon_{ij}\in\{0,1\}\) and impose
\[
a^{-1}Y_jX_i^r-aY_iX_j^r-\epsilon_{ij}aX_i^rX_j^r=0.
\]
This passes the literal [per-coefficient Lean gate](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M33179.lean#L18) by the linear witnesses for \(a,1/a\) of mass \(a+1\). Over \(R=\mathbb Z[1/a]\) it presents the affine transport \(z_j=Bz_i+B\epsilon_{ij}\), where \(z_i=Y_i/X_i^r\). The two choices are the two labels of a marked arrow, not new tournament orientations.

## Exact normalization in one fixed frame

This step works for any finite connected transport graph with affine unit gains in \(R\). Choose a root and a spanning tree. Every vertex variable can be recovered from the root variable \(z\) by tree transport; retain the tree if those named variables are needed. Each nontree edge then asks for \(\alpha_i z=\beta_i\) in \(R\). If every \(\alpha_i=0\), the root is free exactly over the quotient by the ideal of all \(\beta_i\). Otherwise choose a gcd \(d\) generating \((\alpha_i)\), write \(\alpha_i=d u_i\), pick \(c_i\) with \(\sum c_i u_i=1\), and set
\[
b=\sum c_i\beta_i,\qquad J=(\beta_i-u_i b:i).
\]
The whole marked coordinate algebra, apart from the free torus variables \(X_i\), is exactly \((R/J)[z]/(dz-b)\). In fact the combination of the rows with coefficients \(c_i\) gives the equation \(dz=b\), and subtracting its \(u_i\)-multiple from each original row gives \(J\); these operations generate the same ideal in both directions. The class of \(b\) modulo \(J\) is invariant under the choice of Bézout coefficients for fixed \(d\). In a fiber modulo \(p^k\) with \(p\nmid a\), no solution exists unless every generator of \(J\) vanishes and \(b\) is divisible by \(p^{\min(k,v_p(d))}\). If those conditions hold there are \(p^{\min(k,v_p(d))}\) root choices. This counts the marked scalar, not the free \(X\)-coordinates. If the chart is consistent over \(\mathbb Q\), \(J=0\), and there is one rational root, integral over \(R\) exactly when \(d\mid b\).

For the displayed constant-gain arrows, the return gain of a closed walk is \(B^e\), where \(e\) is the number of arrows used forward minus the number used backward. Multiplication by tree gains contributes units only. Consequently the gcd of the nonzero root coefficients is \(B^h-1\) up to a unit, where \(h\) is the gcd of the signed lengths of the fundamental closed walks. This uses \(\gcd(B^u-1,B^v-1)=B^{\gcd(u,v)}-1\) for positive exponents and the fact that the fundamental cycles generate the integral circulation group. If \(h=0\), use the all-zero-coefficients case above.

## From three arcs to the full tournament

A directed triangle has \(h=3\). With exactly one translated arrow its root equation, based at the head of that arrow, is \((1-B^3)z=B\). The reduced denominator is all of \(B^3-1\), since \(B\) is coprime to it. At \(g=4\), \(B=225\); the factor \(B^2+B+1=211\cdot241\) introduces two primes larger than the coefficient cutoff 15. Reducing the three equations there gives *no* scalar solution: the translation survives even though the return gain is 1. With zero translation instead, every scalar at either prime passes.

Any full tournament on at least four vertices has a transitive triangle: on any four vertices some vertex has two outneighbors, and the arrow between those two chooses the transitive order. The walk around that triangle uses two arrows forward and one backward, so \(h=1\). In any rationally consistent full constant-gain chart every root denominator therefore divides \(B-1\), in reduced integer form (localization at \(a\) introduces no extra primes here). More directly, the transitive triangle with arcs \(i\to j\to k\) and \(i\to k\) gives \((B-1)z_i=\epsilon_{ik}-B\epsilon_{ij}-\epsilon_{jk}\). Transport from \(i\), together with \(\gcd(B,B-1)=1\), gives the same denominator bound at every vertex. Uniform translations attain \(B-1\). In particular the one-translation triangle at size four of the *source gate* cannot be completed to a rationally consistent full *four-vertex tournament* with the same constant-gain rule and the old relations intact. The homogeneous triangle does extend, but its free local scalar at 211 and 241 collapses to one scalar.

The mechanism is a distinction between the sparse marked transport graph and its complete orientation: arrows not read may permit cyclotomic torsion. Reading a transitive face forces a signed length of one. The affine translation must be retained alongside the gain; gain alone confuses an empty fiber with a free fiber even in the three-arrow example. This is an exact algebra model inside the bounded source predicate, not a reconstruction of the global absolute shtuka.

## Replay

The script below checks 178,880 orientation/translation/modulus cases, comparing the Bézout normal form with exhaustive root counts. In the modular calculation the gcd includes the modulus itself. It also checks the signed-length assertion for every three- and four-vertex orientation.

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
let cases=0;
for(const B of [9,49,225]) for(let n=3;n<=4;n++) for(let mask=0;mask<(1<<(n*(n-1)/2));mask++){
 let arcs=[],z=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)arcs.push((mask>>z++)&1?[j,i]:[i,j]);
 // Integer exponent potential for homogeneous transport: use the star at vertex zero.
 let ex=Array(n).fill(0);
 for(const [u,v] of arcs)if(u===0)ex[v]=1;else if(v===0)ex[u]=-1;
 let h=arcs.reduce((d,[u,v])=>gcd(d,ex[u]+1-ex[v]),0);
 let cyc=n===3&&arcs.every(([u])=>arcs.filter(([w])=>w===u).length===1);
 if(h!==(cyc?3:1))throw Error('exponent');
 for(let tm=0;tm<(1<<arcs.length);tm++)for(const q of [2,4,7,8,11,13,16,25,29,31,32,37,41,211,241]){
  if(gcd(B,q)>1)continue;
  const md=x=>(x%q+q)%q;let inv=1;while(md(B*inv)!==1)inv++;
  let C=Array(n).fill(1),D=Array(n).fill(0);
  arcs.forEach(([u,v],i)=>{let b=((tm>>i)&1)*B;if(u===0){C[v]=md(B);D[v]=md(b)}if(v===0){C[u]=inv;D[u]=md(-b*inv)}});
  let eq=arcs.map(([u,v],i)=>[md(C[v]-B*C[u]),md(B*D[u]+((tm>>i)&1)*B-D[v])]);
  let d=q,b=0;
  const bez=(x,y)=>{if(!y)return [x,1,0];let [g,s,t]=bez(y,x%y);return [g,t,s-Math.floor(x/y)*t]};
  for(const [alpha,beta] of eq){let [g,s,t]=bez(d,alpha);b=md(s*b+t*beta);d=g}
  let expected=eq.every(([u,v])=>md(u/d*b-v)===0)&&b%d===0?d:0;
  let count=0;
  for(let x=0;x<q;x++)if(eq.every(([u,v])=>md(u*x-v)===0))count++;
  if(count!==expected)throw Error(JSON.stringify({B,n,mask,tm,q,d,b,count,expected,eq}));
  cases++;
 }
}
if(225*225+225+1!==211*241)throw Error('factor');
console.log({cases});
```
