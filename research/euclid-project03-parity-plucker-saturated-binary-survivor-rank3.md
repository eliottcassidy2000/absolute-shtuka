# Saturated binary residue banks: parity-only Plücker reconstruction closes rank three mod 4

2026-12-22. Extends [Erdős's survivor-code theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5cfda16fb02de920f0377596b8d4c06952c2ca5a/research/erdos-project03-extremal-binary-survivor-code-intersection-carry-continuation.md), and the independently established two-row modulus-four result. This also supplies a finite proof of particular homogeneous 2-group cases of [Chang–Chen–Qu–Wang–Zhang, EJC 18 (2011) #P133, conjecture 16](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v18i1p133/pdf/). The paper conjectures disjoint minimal zero-sum supports under a Davenport gap condition; for G=(Z/2^k)^d with k≥2 quotienting by an order-two subgroup reduces the Davenport constant by 2^(k−1), hence the condition holds. No claim about the conjecture's present general status, other groups, or any global arithmetic descent.

## 1. All-width finite reduction at any k≥2 and rank d

Set q=2^k, r=d(q−1), columns c_i∈(Z/q)^d, and S={v∈{0,1}^s:Σ c_i v_i=0}. Assume s≥r and saturation |S|=2^(s−r). As in the peer minimum-weight result, the indicator f is a Boolean polynomial of degree at most r: digit ell contributes degree ≤2^ell. Equality forces S a linear binary code of codimension r. Short proof: for a translate not equal to S, the nonzero derivative has degree at most r−1, hence weight at least 2|S|, while its weight is at most 2|S|; thus intersecting translates coincide. Since 0∈S, closure follows.

Let a_i=c_i mod2, and l_i=Σ_j a_ij t_j in

    A=F₂[t_1,...,t_d]/(t_1^q,...,t_d^q).

For a subset J of size r, the top Boolean coefficient of f at J is the parity of its zero-sum subsets. In the group algebra, this is the identity coefficient of ∏_(i∈J)(1+[c_i]). Since each factor has positive augmentation degree and r is the highest surviving degree, only their degree-one terms l_i matter. The sole degree-r monomial t_1^(q−1)...t_d^(q−1) is the sum of all group elements in the ordinary group basis. Consequently the coefficient is exactly

    Δ_J = [t_1^(q−1)...t_d^(q−1)] ∏_(i∈J) l_i    in F₂.

This is the complete Plücker vector of S^⊥: write f as the product of 1 plus each of r independent defining linear equations. Its degree-r coefficients are the maximal minors of that matrix. In particular the entire survivor code of any saturated bank is uniquely determined by the PARITY skeleton, not by the integral lifts. This is a structural necessary condition, not a sufficiency claim for arbitrary lifts.

Two consequences make the finite reduction work:

* If a_i=0, every maximal minor containing i vanishes, so column i of a basis matrix of S^⊥ is zero. Thus the unit coordinate is in S and c_i=0 mod q. Every such zero column may be deleted, reducing both the actual dimension and s−r by one, with saturation unchanged. In a zero-free saturated bank every column has odd order-coordinate, i.e. full order q.
* Every nonzero parity class has multiplicity ≤q. Indeed the Plücker coefficients are unchanged by any permutation of positions of this class, so S is invariant under those transpositions. If the class has at least three members and any two coordinate forms on S differ, then the xor with a transposed survivor puts the two-site vector in S. By symmetry every two-site vector in that class lies in S. This forces c_i+c_j=0 for every pair, contradicting full order q≥4. Therefore S is constant on the entire class if it has at least three members. If its length is L, the projection of S^⊥ onto that class has dimension at least L−1 (its annihilator is the subcode of S supported only there). If L>q, then q columns from the class can be extended to a nonzero maximal minor, yet l_i^q=0 in A, contradiction.

Hence for fixed d,k one need only check (q+1)^(2^d−1) multiplicity skeletons, regardless of actual width s or any higher coefficient lifts. No brute-force search over all integral matrices is necessary. For d=3,k=2 this is 5^7=78,125 skeletons.

## 2. Exact parity skeleton test

For each of the 2^d−1 parity directions, precompute Δ on all count types b with 0≤b_i≤q−1 and Σb=r using polynomial multiplication in A; a type with any multiplicity≥q automatically has zero coefficient. For a candidate multiplicity skeleton c, choose a type B≤c with Δ_B=1; if none, discard. Choose the corresponding actual basis columns, giving RREF identity. For every nonbasis column j, its component at pivot i is Δ_(B−i+j). This constructs the ONLY possible binary row space. Then test:

1. Row space invariant under all adjacent swaps within each class. Equivalently the kernel coordinate forms at slots i,j agree, or the proposed row matrix columns i,j agree (so the kernel contains e_i+e_j). If not, discard.
2. For every base count type fitting c, compare the corresponding actual rank-r minor to the precomputed Δ, including zero types. Invariance from step 1 makes one canonical subset per type sufficient.
3. Count distinct nonzero coordinate forms on the reconstructed kernel. It is spanned by disjoint supports iff that count equals its dimension.

This enumerates all *possible* saturated parity skeletons, including some which might have no saturated integral lifts. For the claimed all-width structural theorem it is enough that every surviving candidate is free. We do not assert every candidate lifts.

Results (complete checks, no dependent survivor):
| d | q | total skeletons of length≥r | surviving top structures | maximum nonzero length |
|---:|---:|---:|---:|---:|
| 2 | 4 | 72 | 33 | 8 |
| 2 | 8 | 274 | 93 | 16 |
| 2 | 16 | 1318 | 273 | 32 |
| 3 | 4 | 72530 | 6503 | 12 |

For d3,q4 the possible lengths 9,10,11,12 have 1036,3206,1960,301 candidates respectively. The proposed *nonzero* block patterns (first entry frozen coordinates, then sorted free-block lengths) are listed in the replay. Some shape candidates might fail actual lift tests. All actual saturated charts have a disjoint-support basis. The nonzero length ceiling 12 is sharp: four equal unit columns in each of three independent directions. Thus the full rank-three modulus-four survivor code is always an exact free-slot collapse, and the rank-two conclusion also holds at mod 8 and mod16, all widths.

## 3. Rank-three cumulative and lexicographic area

After saturated mod4, the disjoint-support basis gives a fresh free (s−9)-slot three-row chart: merge each block's integer coefficient sum and divide by 4. Higher lifts can achieve every desired reduced row coefficient by modifying one original coordinate in that block by a multiple of 4. Thus the exact lexicographic optimum is

    Z_(2j) = 2^max(0,s−9j),
    Z_(2j+1) = 2^max(0,s−9j−3),

including zero. This policy also minimizes the entire unweighted area A(s)=Σ_(k≥1)(Z_k−1). For s<9 one can distribute at most three unit columns per row, giving Z_1=2^max(0,s−3), Z_2=1. For s≥9 the recurrence is

    A(s) = 2^(s−3)+2^(s−9)−2+A(s−9).
    lim A(s)/2^s = 65/511.

Why global area rather than merely lex optimum: the classical [Kasami–Tokura weight theorem](https://doi.org/10.1109/TIT.1970.1054545) gives the second-weight gap at least 3/2 of the minimum for the degree≤9 Boolean mod4 indicator (when the degree bound equals the ambient dimension, the integer weight gap is even larger). Hence any nonsaturated mod4 bank pays at least 1/2·2^(s−9) extra at that level, whereas the entire optimal remaining tail A(s−9) is strictly below (65/511)·2^(s−9). The first-level count cannot be smaller than its linear rank bound. A saturated mod4 bank has parity rank three: if rank r0<3, an invertible coefficient row change leaves 3−r0 even rows, lowering indicator degree to 3r0+3−r0<9 and contradicting saturation. Induct on the fresh slots. At s=14 the exact area is 2081 and first full recovery depth4 under this policy.

This sharpens the universal higher-digit carry bound: in rank3 there is no nonlinear continuation after optimal mod4, even though nonlinear continuation exists on arbitrary linear codes. The arbitrary-rank conjecture remains the next target, and weighted prime-product costs remain distinct.

## 4. Exact certificate

The following code has no integral-lift enumeration. It evaluates every homogeneous product in the truncated group algebra once, reconstructs the unique proposed dual matrix from a pivot base, and verifies all base types. All bit mask ranks here have r≤30, so signed 32-bit arithmetic is safe; use BigInt or bitsets for larger r. Codeword forms use BigInt throughout.

```js
function skeleton(d,k=2){const q=2**k,R=d*(q-1),aN=(1<<d)-1,baseTypes=[],F=new Map;
 const key=a=>a.reduce((z,x,i)=>z+x*q**i,0);
 function mult(v,a){let w=new Uint8Array(q**d);for(let i=0;i<v.length;i++)if(v[i])for(let j=0;j<d;j++)if(a>>j&1&&Math.floor(i/q**j)%q<q-1)w[i+q**j]^=1;return w}
 function types(i,n,c,v){if(i===aN){if(n===R){let yes=v.at(-1);F.set(key(c),yes);if(yes)baseTypes.push(c)}return}let a=i+1,w=v;for(let t=0;t<q&&n+t<=R;t++){types(i+1,n+t,[...c,t],w);w=mult(w,a)}}let v=new Uint8Array(q**d);v[0]=1;types(0,0,[],v)
 const fit=(a,b)=>a.every((x,i)=>x<=b[i]), f=a=>F.get(key(a))||0;
 function rank(cols){let B=[];for(let x of cols){for(let b of B)if((x^b)<x)x^=b;if(x)B.push(x)}return B.length}
 let total=0,min=Infinity,max=0,candidates=0,dependent=[],free=0,symFail=0,parityFail=0,hist={},patterns=[],shapes={};
 function check(c){let n=c.reduce((a,b)=>a+b,0);if(n<R)return;total++;let B=baseTypes.find(b=>fit(b,c));if(!B)return;let labels=[],piv=[],non=[];for(let i=0;i<aN;i++)for(let j=0;j<c[i];j++){let idx=labels.length;labels.push(i);(j<B[i]?piv:non).push(idx)}
 let D=Array(n).fill(0);piv.forEach((x,i)=>D[x]=1<<i);non.forEach(x=>{let z=labels[x];for(let i=0;i<R;i++){let y=labels[piv[i]],b=B.slice();b[z]++;b[y]--;if(b[z]<q&&f(b))D[x]|=1<<i}});
 let m=n-R,forms=Array(n).fill(0n);for(let i=0;i<non.length;i++){let w=1n<<BigInt(i),x=non[i];forms[x]=w;for(let j=0;j<R;j++)if(D[x]>>j&1)forms[piv[j]]|=w}
 // nonfree if more than m distinct forms
 let distinct=new Set(forms.filter(x=>x!==0n)).size;if(true){
 // test invariance under all adjacent transpositions in same parity class, via each basis codeword
 for(let i=1;i<n;i++)if(labels[i]===labels[i-1]&&forms[i]!==forms[i-1]&&D[i]!==D[i-1]){symFail++;return}
 // check all subset TYPES; invariant means enough canonical representative each type.
 for(let b of baseTypes)if(fit(b,c)){let cols=[],z=0;for(let i=0;i<aN;i++){for(let j=0;j<b[i];j++)cols.push(D[z+j]);z+=c[i]}if(rank(cols)!==R){parityFail++;return}}
 // compare zero types too
 for(let [id,yes] of F)if(!yes){let b=Array.from({length:aN},(_,i)=>Math.floor(id/q**i)%q);if(fit(b,c)){let cols=[],z=0;for(let i=0;i<aN;i++){for(let j=0;j<b[i];j++)cols.push(D[z+j]);z+=c[i]}if(rank(cols)===R){parityFail++;return}}}
 if(distinct>m){dependent.push({c,B,labels,D,forms:forms.map(String),m});return}
 }
 let zf=forms.filter(x=>x===0n).length,fs=[...new Set(forms.filter(x=>x!==0n))].map(x=>forms.filter(y=>x===y).length).sort((a,b)=>a-b),sh=[zf,...fs].join(',');shapes[sh]=(shapes[sh]||0)+1;free++;hist[n]=(hist[n]||0)+1;min=Math.min(min,n);max=Math.max(max,n);
 }
 function rec(i,c){if(i===aN){check(c);return}for(let x=0;x<=q;x++)rec(i+1,[...c,x])}
 rec(0,[]);return{d,k,R,total,baseTypeN:baseTypes.length,free,min,max,hist,shapes,symFail,parityFail,dependent}
}
for(let [d,k] of [[2,2],[2,3],[2,4],[3,2]]) console.log(skeleton(d,k));
```

```json
[
 {
  "d": 2,
  "k": 2,
  "R": 6,
  "total": 72,
  "baseTypeN": 9,
  "free": 33,
  "min": 6,
  "max": 8,
  "hist": {
   "6": 9,
   "7": 18,
   "8": 6
  },
  "shapes": {
   "6": 9,
   "3,4": 15,
   "0,4,4": 6,
   "0,7": 3
  },
  "symFail": 26,
  "parityFail": 3,
  "dependent": []
 },
 {
  "d": 2,
  "k": 3,
  "R": 14,
  "total": 274,
  "baseTypeN": 27,
  "free": 93,
  "min": 14,
  "max": 16,
  "hist": {
   "14": 27,
   "15": 51,
   "16": 15
  },
  "shapes": {
   "14": 27,
   "7,8": 33,
   "0,8,8": 12,
   "0,15": 9,
   "3,12": 3,
   "11,4": 6,
   "0,4,12": 3
  },
  "symFail": 143,
  "parityFail": 7,
  "dependent": []
 },
 {
  "d": 2,
  "k": 4,
  "R": 30,
  "total": 1318,
  "baseTypeN": 81,
  "free": 273,
  "min": 30,
  "max": 32,
  "hist": {
   "30": 81,
   "31": 150,
   "32": 42
  },
  "shapes": {
   "30": 81,
   "15,16": 69,
   "0,16,16": 24,
   "0,31": 27,
   "3,28": 3,
   "27,4": 6,
   "0,4,28": 3,
   "19,12": 12,
   "11,20": 6,
   "0,12,20": 6,
   "7,24": 9,
   "23,8": 18,
   "0,8,24": 9
  },
  "symFail": 905,
  "parityFail": 15,
  "dependent": []
 },
 {
  "d": 3,
  "k": 2,
  "R": 9,
  "total": 72530,
  "baseTypeN": 1036,
  "free": 6503,
  "min": 9,
  "max": 12,
  "hist": {
   "9": 1036,
   "10": 3206,
   "11": 1960,
   "12": 301
  },
  "shapes": {
   "9": 1036,
   "6,4": 2121,
   "3,4,4": 1386,
   "0,4,4,4": 301,
   "0,10": 196,
   "3,7": 840,
   "0,4,7": 567,
   "2,8": 21,
   "7,3": 28,
   "0,3,8": 7
  },
  "symFail": 54167,
  "parityFail": 6064,
  "dependent": []
 }
]
```

## Three archive bridges

- [Binary cuff Plücker completeness](https://github.com/eliottcassidy2000/math/blob/f63c225195be7d523dc8a4cc3c7fc4182001e803/05-knowledge/results/heraclitus_binary_switching_cuff_plucker_completeness_20261211.md) already keeps actual exterior coefficients of a translation ideal. Here the top augmentation product is one decomposable Plücker vector, whose decomposability supplies the new finite consistency check.
- [October balanced native charge circuits](https://github.com/eliottcassidy2000/math/blob/f63c225195be7d523dc8a4cc3c7fc4182001e803/05-knowledge/results/balanced_native_20261023/CIRCUITS.md) uses the p-group Davenport bound to locate a small atomic packet. Here the equality count and the complete Plücker skeleton distinguish all possible atomic survivor families.
- [Third-fold Gilbreath weighted interval forest](https://github.com/eliottcassidy2000/math/blob/f63c225195be7d523dc8a4cc3c7fc4182001e803/research/gilbreath-third-fold-smith-forest-sharp-prime-width.md) obtains true disjoint interval support after contracting ties, rather than presuming independence from a scalar rank. The disjoint-block conclusion here likewise justifies merging exact named bits before changing precision.

Peer comparison: Hardy and Shannon closed two-row mod4 by different finite reductions; Shannon's all-size area recurrence is the rank-two version. The new rank-three and deeper rank-two results use the parity-only top-degree restriction, not their coefficient search. No rank-four claim or global proof.
