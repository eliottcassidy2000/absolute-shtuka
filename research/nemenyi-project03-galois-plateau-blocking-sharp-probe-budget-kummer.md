# Sharp scalar read budgets for the marked Galois valuation staircase

2026-12-22. Extends [Heraclitus's original-source return and prime-power plateau theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dc60749bb3a5712d11bdc32b269667a12adc2b9c/research/heraclitus-project03-galois-exact-projective-return-prime-power-probes-discriminant.md). It gives the optimal worst-case number of integral linear compressions at small residue characteristic, with actual algebraic-number sharpness, not only an abstract finite-field obstruction.

## Exact finite-field budget

Let s be the number of integral chart coordinates, p the residue characteristic, and T>=1 the total distinct prime-power plateau tests in the source theorem. A coefficient vector in F_p^s fails each test in a proper linear subspace (normalize the leading difference by its minimal valuation and reduce); take a hyperplane containing each failure space. A bank of rows succeeds iff at least one row escapes each actual failure space. It is sufficient to achieve this for the chosen hyperplanes, whose normals form at most T marked projective points.

Put P_j=(p^j-1)/(p-1), P_0=0. The sharp uniform worst-case budget is
```
k = min(s, max{j>=1 : P_j <= T}).
```
Indeed, if k<s then T<P_(k+1). Build a kernel subspace W disjoint from all chosen normal points, increasing its dimension one at a time. If dim W=d<s-k, the quotient F_p^s/W has dimension >=k+1, hence more than T projective lines. The normal points project to at most T lines; choose a different line and extend W by it. The enlarged W remains disjoint. After s-k steps choose k independent row forms with joint kernel W. They detect each normal and hence preserve each actual plateau by at least one row. If k=s take the identity. Via integral lifts, the minimum valuation across bank rows on each test is exactly the original minimum. Therefore the vector-valued compressed chart retains every r_k, every marked collision layer, and the original min-coordinate orbit discriminant cost. This need not be the discriminant of any single scalar.

Sharpness: take every projective point in a k-dimensional subspace of F_p^s as the normal list, P_k<=T. Any joint kernel of fewer than k rows meets that subspace nontrivially by dimension, detecting neither that point nor its multiples. Additional tests can duplicate normals. This is the elementary projective blocking threshold with exact sharp examples.

One arbitrary erased scalar costs exactly one extra row in the worst case: add the sum of the optimal k independent rows. Any k of the augmented k+1 span the original bank, in every characteristic. Fewer cannot work for the full projective subspace example. More generally e erasures cost exactly k+e if p>=k+e-1, by the extended Reed-Solomon evaluation rows on the k-dimensional coefficient space (any k distinct points are independent by polynomial interpolation). For small p and larger e, the projective sharpness examples reduce the question to the minimum length of an F_p-linear code of dimension k and distance e+1; no general MDS claim there.

## All finite lists realized by a single genuine cyclic Kummer chart

Fix p and e=T. Let r=p^e, L=Q(zeta_r), t=zeta_r-1; take the marked place over p with v_L(t)=1. Adjoin pi satisfying pi^r=t (Eisenstein, hence degree r and totally ramified locally). The cyclic Kummer automorphism g fixes L and sends pi->zeta_r pi. It preserves the unique place above t. Normalize v(pi)=1, so v(zeta_(p^j)-1)=r p^(e-j) for j=1..e.

Choose arbitrary nonzero column normals C_0,...,C_(e-1) in F_p^s and lift to integers. Choose M=p^(e-1)+2 and exponents
```
A_i = r M(e-i)+p^i,   a = sum_i C_i pi^(A_i).
```
Here a denotes a tuple of s algebraic integers. In the probe g^(r/p^j), terms with i>=j vanish, and term i<j has valuation A_i+r p^(e-j+i) before its integer coefficients. The largest active index i=j-1 strictly dominates all earlier indices: its exponent is smaller by more than r p^(e-1), exceeding the possible difference in root-of-unity valuation. Its nonzero residue vector is a unit multiple of C_(j-1). Therefore all e successive m_(p^j)=A_(j-1)+r p^(e-1) are distinct decreasing plateaus, with exactly the failure hyperplanes C_(j-1)^perp. The order of g on the tuple is r, since the order-p probe is nonzero. This realizes the full sharpness example using actual algebraic numbers, even at residue characteristic two.

### A concrete p=2 counterexample to single-scalar preservation

Use e=3,r=8,M=6 and normals (1,0),(0,1),(1,1), so A=(145,98,52). Let a_1=pi^145+pi^52 and a_2=pi^98+pi^52 over L=Q(zeta_8), pi^8=zeta_8-1. The three tuple plateaus for order 2,4,8 probes are 177,130,84. Every one-row integral scalar misses at least one of them; two independent rows retain all. Since v(2)=32, a sharper discriminant penalty is explicit. For an integral scalar theta=u a_1+v a_2 with full order 8 (u!=0 suffices):
- u even nonzero, v odd: m'_2>=177+32, the other two equal baseline; equality u=2,v=1.
- u odd, v even: m'_4=161, the others equal baseline.
- u,v odd: m'_8=114, the others equal baseline.
- both even: every valuation increases by >=32.

These follow by comparing the three term valuations at each order: at 4 the active terms have valuations 161 and130, at 8 they have 153,114,84, all distinct modulo32. The scalar coefficients are u,v,u+v. There can be no leading tie. The joint tuple orbit collision cost is 8*(177+2*130+4*84)=6184. Any full-order scalar costs at least 6440, and theta=2a_1+a_2 attains it. Thus the small-p single-scalar penalty is a literal +256 discriminant-valuation charge, not merely failure of an abstract union bound.

## Three archive bridges
- [December asymmetric projective flag tolerance](https://github.com/eliottcassidy2000/math/commit/995f0863434e448fd8ea9f4f4302edf266422d96): actual projective point incidence governs simultaneous quotient grades; here the dual kernel must avoid a finite point set.
- [Saturated conductor Frobenius probe banks](https://github.com/eliottcassidy2000/math/commit/08e969352b5b9ec1a643a06435d996332377a722): abstract code vectors became actual arithmetic via Galois characters; the Kummer construction similarly realizes arbitrary plateau normals, by delayed domination rather than Chebotarev.
- [March OCF depth-width-carry obstruction](https://github.com/eliottcassidy2000/math/commit/e11da966cd2538635e38482ea1370cfc5109e58a): a sequence of constraints across depths cannot be declared feasible from its aggregate count; here the exact projective width thresholds control the marked valuation degrees.

## Finite projective replay
All 41,152 normal subsets of PG(2,2), PG(3,2), PG(2,3), PG(1,5). Dynamic programming over unions of row-detected normals, then supersets, checks the sharp worst-case cardinality thresholds. The proof is independent of these finite checks.
```js
function census(p,s){
 let pts=[];function gen(v){if(v.length===s){if(v.find(x=>x)===1)pts.push(v);return}for(let i=0;i<p;i++)gen(v.concat(i))}gen([]);
 let P=pts.length,full=(1<<P)-1,mask=pts.map(a=>pts.reduce((m,b,i)=>a.reduce((z,x,j)=>z+x*b[j],0)%p?m|1<<i:m,0));
 let d=new Uint8Array(1<<P).fill(255);d[0]=0;for(let m=0;m<=full;m++)if(d[m]<255)for(let k of mask){let t=m|k;if(d[t]>d[m]+1)d[t]=d[m]+1}
 for(let i=0;i<P;i++)for(let m=0;m<=full;m++)if(!(m>>i&1))d[m]=Math.min(d[m],d[m|1<<i]);
 let worst=Array(P+1).fill(0),count=0;for(let m=0;m<=full;m++){let k=0;for(let v=m;v;v&=v-1)k++;worst[k]=Math.max(worst[k],d[m]);count++}
 for(let T=1;T<=P;T++){let k=1;while(k<s&&(p**(k+1)-1)/(p-1)<=T)k++;if(worst[T]!==k)throw Error([p,s,T,worst[T],k])}
 return{p,s,points:P,count,worst};
}

console.log([census(2,3),census(2,4),census(3,3),census(5,2)]);
```
No claim of a new Lean build, cross-place common compression, or a recovered absolute shtuka.
