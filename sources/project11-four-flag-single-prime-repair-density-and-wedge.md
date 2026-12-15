# Which single inverted primes repair the four-flag obstruction?

[Descartes's four-plane example](https://github.com/eliottcassidy2000/math/blob/e0d57a9f3f3652dd508814a7bdc6f7d4b59bfc0e/research/project11_four_flag_local_global_index_gap_20261215.md) has identical local charts and weighted filtration reports, but the common integral comparison has determinant form p u²+q v². [Littlewood's finite-place budget](https://github.com/eliottcassidy2000/math/commit/6679260b25f388242f08f2591368c2f3f7f44184) asks to avoid all small primes in that determinant. Here the question goes in the other direction: **which single rational prime can we invert to make the same four directions integrally equivalent?** This is a reconstruction stress test, not a statement that the Lean proof selects these charts.

## A complete two-dimensional marked wedge

For a 2-by-2 integral matrix T, retain the binary form Q_T(v)=det(v,Tv). If GA=BG then Q_B(Gv)=det(G)Q_A(v). Conversely these form identities and equal traces imply GA=BG over any characteristic-zero domain (work in the fraction field if det G is nonzero): Q_{G⁻¹BG−A} vanishes identically, so G⁻¹BG−A is scalar, and trace kills the scalar. Thus at fixed trace the marked wedge is a complete comparison test, not just another pair-distance read. It is a quadratic polynomial on the first marked rank-two chart; choosing a primitive vector there gives a cyclic sublattice with index |Q_T(v)| if nonzero.

For d=pq with odd primes p,q≡1 mod 4, the two four-flag matrices are A=[[0,−d],[1,0]] and B=[[0,−q],[p,0]]. Their wedge forms are x²+d y² and p x²+q y². The first represents 1, the second does not. This single global polynomial test distinguishes the pair, although its local equivalence classes and the four-ray metric picture do not.

## One-prime repair and its density

Let K=Q(√−d), whose maximal order is Z[√−d] for these p,q, and a be the class of the ramified ideal over p. In the example a has order two: its square is (p), and it is nonprincipal by the determinant obstruction. Inverting a rational prime ℓ replaces the class group by the quotient by classes of primes over ℓ. Indeed, ideals supported on primes inverted become units, and factorization shows that these generate the kernel; localization still preserves the marked A,B module descriptions. Thus:
* Inert ℓ cannot repair (its prime ideal is (ℓ)).
* At split ℓ, with ideal class g for one prime above it, repair is equivalent to a∈⟨g⟩; conjugation replaces g by −g, causing no ambiguity. At ramified ℓ the same criterion applies using its unique ideal class.
* In the split repair case, the least *integral* determinant supported only at ℓ is ℓ^e with e=ord(g)/2. Indeed a is the unique order-two element of ⟨g⟩. For any norm ℓ^h ideal in class a with ideal exponents s,t≥0 above ℓ, h=s+t and its class is (s−t)g, whose least possible absolute exponent is e. The one-sided ideal of exponent e attains it. The full ambient index is then ℓ^(2e). This uses the actual relative ideal class, not just the order of the rational monodromy.

Write P for the 2-primary class group and let h(a)=max{j≥0 : a∈2^j P}. The proportion **among all rational primes** that repair is
```
  (Σ_{j=0}^{h(a)} |P[2^j]|) / (2|P|).
```
Proof: in the Hilbert class field over Q, split Frobenius classes come from the index-two class group with conjugation by inversion. Chebotarev counts the inversion-stable set {g:a∈⟨g⟩}; this is the same class-field mechanism as [the representation-density theorem for quadratic forms](https://academic.oup.com/imrn/article-pdf/2018/16/4991/25519003/rnx031.pdf#page=4). The odd part of g is unrestricted. An element of P can generate a only if its unique order-two multiple is a, i.e. 2^j g=a for some j; these disjoint solution sets have sizes |P[2^j]| when nonempty. The factor 2 in the denominator includes inert rational primes. For comparison, just the primes with determinant ℓ itself have density 1/(2|Cl(K)|); inversion allows some primes that require a higher exponent.

## Two degree-two examples with the same class-group size

For (p,q)=(5,13) and (5,29), reduction of positive definite primitive forms gives eight classes and four elements killed by two (inverse gives b→−b, with equality of reduced representatives at the ambiguous boundaries b=0, b=a, a=c). Thus in both cases P≅C₄×C₂.

* **(5,13):** the split prime 3 has square class nontrivial: x²+65y²=9 only represents 9 by ±3, not by an element generating one prime square. That square class is not a, because 5u²+13v² never equals 9. There is just one nonzero square in C₄×C₂, so h(a)=0 and density is **1/16**. No unramified prime repairs via a square without already repairing via exponent one.
* **(5,29):** 7 is split, and 5·2²+29·1²=49 is primitive, so one prime-ideal square lies in a. Its underlying prime itself does not lie in a (7 is not represented). Thus h(a)=1 and density is **5/16**. Inverting 7 repairs, but the first integral coordinate determinant supported at 7 is 49, giving ambient index 2401. The point is not a larger class group: the marked obstruction has moved into its square subgroup.

As a check up to 50,000, excluding 2,p,q, the first case has 322 direct prime repairs and none requiring an exponent two; the second has 320 direct and 1,299 square-only. The finite test uses primitive solutions for n=ℓ² so it does not count a product of the two conjugate primes. It does not estimate a uniform density as p,q grow.

```js
function forms(D){const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),g=[];for(let a=1;3*a*a<=-D;a++)for(let b=1-a;b<=a;b++){if((b*b-D)%(4*a))continue;let c=(b*b-D)/(4*a);if(a>c||a===c&&b<0||gcd(gcd(a,b),c)!==1)continue;g.push([a,b,c]);}return g;}
function represented(p,q,N){
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 for(let v=0;q*v*v<=N;v++){const z=N-q*v*v;if(z%p)continue;const u=Math.floor(Math.sqrt(z/p));if(p*u*u===z&&gcd(u,v)===1)return true;}return false;
}
function scan(p,q,L){const mark=new Uint8Array(L+1);let all=0,s=0,sq=0,firstSq=[];
 for(let l=2;l<=L;l++)if(!mark[l]){
   for(let t=l*l;t<=L;t+=l)mark[t]=1;
   if((2*p*q)%l===0)continue;all++;
   if(represented(p,q,l))s++;
   else if(represented(p,q,l*l)){sq++;if(firstSq.length<6)firstSq.push(l);}
 }
 return {p,q,all,s,sq,firstSq,forms:forms(-4*p*q)};
}
const a=scan(5,13,50000),b=scan(5,29,50000);
if(a.s!==322||a.sq!==0||b.s!==320||b.sq!==1299)throw Error("census");
if([a,b].some(x=>x.forms.length!==8||x.forms.filter(([a,d,c])=>d===0||d===a||a===c).length!==4))throw Error("groups");
console.log({a,b});
```
