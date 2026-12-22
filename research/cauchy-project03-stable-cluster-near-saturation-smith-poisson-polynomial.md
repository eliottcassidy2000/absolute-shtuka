# Near-saturation random erasures in stable Smith clusters: Poisson plus a finite Pascal independence polynomial

This closes a mixed-digit random regime left open in [Shannon's all-depth leading-digit transition](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ea75ec617976a5a1547f88e41c030c5ecb9932be/research/shannon-project03-stable-cluster-smith-random-erasure-transition.md). Work in its sufficiently deep complete single-unit-root cluster regime: the original entire Smith spectrum is preserved iff a balanced maximal-size set survives. That equivalence is supplied by [Erdős's stable Artin–Hasse theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/851d2143d8c49cc8c7e040c7fcc4f8cb58c8e91f/research/erdos-project03-artin-hasse-all-rank-stable-cluster-smith.md), not solely by unit rank. No mixed-root or global descent result follows.

Fix prime p, 1<=m<p, T=p^k, ell>=k+1, B=p^(ell-k-1). Let

    r=(m+1)T-j,  0<=j<T.

This is a near-saturation rather than the leading-multiple case when j>0. Erase physical addresses independently with probability epsilon. Put q=epsilon^B (empty next-digit-child probability) and write

    H=Pr(Bin(p,1-q)>=m+1),
    A=Pr(Bin(p,1-q)=m).

Let Q be the smallest p-power at least j (Q=1 for j=0). Define I_j(x)=sum_i c_i x^i, where c_i counts i-subsets of the Q named residue addresses that are contained in a balanced j-set on the Q-grid. By [Euclid's complete-grid Pascal balanced-basis criterion](https://github.com/eliottcassidy2000/math/blob/892f7c3954e737d82802a0b3cf5fcd6d4d533579/research/euclid-pascal-full-grid-balanced-bases-minimum-erasure-supports.md), it is the independence polynomial of the rank-j full-grid Pascal matroid. We only need the explicit extendability definition.

**Exact finite law.** The probability S that all initial Smith factors survive is

    S = sum_(i=0)^j c_i (T/Q)^i A^i H^(T-i)
      = H^T I_j((T/Q) A/H).

The first expression also handles endpoint probabilities without division.

**Sharp critical window for fixed j.** Let k tend to infinity with p,m,j fixed and arbitrary ell(k)>=k+1 (the deep cluster precision condition is assumed at every k). Set h=p-m, c=binom(p,h), lambda=exp(-u), and

    q = exp(-[log T + log c + u]/h),
    epsilon = exp(-[log T + log c + u]/(hB)).

For fixed real u,

    S -> exp(-lambda) I_j(lambda/Q).

For j=0 this recovers the usual Gumbel window at the next full leading digit. For any fixed j>=1, it is a different critical exponent from the leading digit m: h instead of h+1, even though the *worst-case* threshold for r strictly below (m+1)T remains (h+1)B. Moreover the multiplicative limit incorporates the actual geometry of the low-deficit positions, not merely a Poisson count truncated at j.

## Proof of exact law

Each depth-k block has p child classes with B addresses each. Its capacity up to the next level is the count of nonempty child classes. A balanced r-set needs exactly m or m+1 selected addresses in each depth-k block, with the m+1 blocks forming a balanced (T-j)-set of depth-k addresses. No deeper level can violate balance once each selected address comes from a different depth-(k+1) child: r<=pT, so all deeper counts are zero or one. Conversely the balanced high-load set and such child selections ensure every shallower and deeper layer is balanced.

A block with capacity below m destroys success. A capacity-m block (probability A) is forced to take the lower load. Other blocks can take either load (probability H). The complement of a balanced (T-j)-set in the complete T-grid is exactly a balanced j-set, since complete occupancy is constant at every trie level. Hence the locations of forced low blocks must extend to a balanced j-set of the T-grid.

At the first depth h_0 with Q=p^h_0>=j, every balanced j-set uses at most one block per residue mod Q. A low-block set is extendable iff its low positions are in distinct mod-Q residues and their residue set is extendable to a balanced j-set on the Q-grid. For the converse, choose any physical lift in each additional residue, keeping actual forced low positions in their own residues. Shallower balance follows from the chosen Q-grid completion, and deeper balance follows from distinctness already at Q. No independent assumption on lower digit quotas is made.

For each i-set of admissible residues there are exactly (T/Q)^i ways to select one forced-low physical depth-k block per residue; all remaining T-i blocks must be high. Independence gives the displayed law. In particular simply counting the number of low blocks <=j is insufficient.

## Proof of limit

As q tends to zero, A=c q^h(1-q)^m and the capacity-below-m probability is O(q^(h+1)). At the stated scaling, T A→lambda while T times the latter probability tends to zero. Thus H^T→exp(-lambda) and (T/Q)A/H→lambda/Q. The exact finite polynomial gives the limit.

Equivalently the forced-low blocks converge to a Poisson process over Q residue classes with independent Poisson(lambda/Q) occupancies. Success requires no double occupancy and an extendable support. When j is fixed this implies a sharp threshold: if T q^h tends to zero, success tends to one; if T q^h tends to infinity, success tends to zero (the number of blocks of capacity <=m must be <=j, and its expectation diverges). The profile is explicitly between those regimes.

The worst-case contrast is from the earlier [leading-digit threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/83dd04344b052e4421fde17053e95a003d1aaed2/research/shannon-project03-clustered-positive-smith-erasure-polynomial.md): for 0<j<T the leading digit of r is m and the first harmful erasure size is (p-m+1)B. The random window close to the next digit pays the stricter p-m exponent. For large B compared with log T the expected retained count at the window is asymptotically (p/h) T log T, whereas the exact leading m multiple pays (p/(h+1)) T log T.

## Examples

j=1: Q=1, I=1+x, survival exp(-lambda)(1+lambda).
j=2, p=2: Q=2, I=(1+x)^2, survival exp(-lambda)(1+lambda/2)^2, not the Poisson count survival for <=2.
j=5, p=2: Q=8, I=1+8x+28x²+56x³+64x⁴+32x⁵.
j=4, p=3: Q=9, I=1+9x+36x²+81x³+81x⁴.

The j=5 binary polynomial excludes supports with no literal balanced completion even when their cardinality <=5. If j itself grows, the exact finite law continues to hold with Q<=T, but the fixed-j limit need not.

## Exact finite replay

108 cases on binary and ternary complete grids with N<=16 were checked by enumerating balanced bases and their supersets. In each case compare integer probability numerators for erase/retain weights (1,1), (1,2), (2,1); no floating probabilities are used.

```js
const pop=x=>x.toString(2).replaceAll('0','').length;
function balanced(m,p,N){
 for(let q=p;q<=N;q*=p){
  let c=Array(q).fill(0);
  for(let x=0;x<N;x++)if(m>>x&1)c[x%q]++;
  if(Math.max(...c)-Math.min(...c)>1)return false;
 }
 return true;
}
function poly(p,j){
 let Q=1;while(Q<j)Q*=p;
 let good=new Uint8Array(1<<Q),c=Array(j+1).fill(0);
 for(let m=0;m<1<<Q;m++)if(pop(m)===j&&balanced(m,p,Q))
  for(let s=m;;s=(s-1)&m){good[s]=1;if(!s)break}
 for(let m=0;m<1<<Q;m++)if(good[m])c[pop(m)]++;
 return [Q,c];
}
const binom=(n,k)=>{let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v};
let tests=0;
for(let p of [2,3])for(let ell=1;p**ell<=16;ell++){
 let N=p**ell,full=(1<<N)-1;
 for(let k=0;k<ell;k++)for(let m=1;m<p;m++)for(let j=0;j<p**k;j++){
  let T=p**k,B=p**(ell-k-1),r=(m+1)*T-j,good=new Uint8Array(1<<N);
  for(let a=0;a<=full;a++){
   if(pop(a)!==r||!balanced(a,p,N))continue;
   let rem=full^a;for(let s=rem;;s=(s-1)&rem){good[a|s]=1;if(!s)break}
  }
  let [Q,c]=poly(p,j);
  for(let [er,keep] of [[1n,1n],[1n,2n],[2n,1n]]){
   let de=(er+keep)**BigInt(B),q=er**BigInt(B);
   let lo=binom(p,m)*(de-q)**BigInt(m)*q**BigInt(p-m),hi=0n;
   for(let h=m+1;h<=p;h++)hi+=binom(p,h)*(de-q)**BigInt(h)*q**BigInt(p-h);
   let predicted=0n;
   for(let i=0;i<c.length;i++)
    predicted+=BigInt(c[i])*BigInt(T/Q)**BigInt(i)*lo**BigInt(i)*hi**BigInt(T-i);
   let actual=0n,weights=Array.from({length:N+1},(_,j)=>keep**BigInt(j)*er**BigInt(N-j));
   for(let a=0;a<=full;a++)if(good[a])actual+=weights[pop(a)];
   if(actual!==predicted)throw Error("finite mismatch");tests++;
  }
 }
}
if(tests!==108)throw Error("checks");
```

## Three fresh archive connections

- [December marked adjacency coupon collector](https://github.com/eliottcassidy2000/math/commit/04bbde21c37d6e10c38125c4feef5eeee085b0c5) supplies the uniform missing-hole Poisson clock but also separates actual prime realizability. Here each Poisson event carries a named residue and the success criterion is not just having zero events.
- [March S208 Steiner triple systems and Fano tournament](https://github.com/eliottcassidy2000/math/commit/22b937bb4f0492e66021b4c1ae7b35362ecf780d) stresses the difference between a combinatorial support and the number of occupied points. Here a finite Pascal support polynomial records which deficit sets can extend, whereas counting only their cardinality overestimates success.
- [March S71l tribonacci coordinate and three-strand Pascal exploration](https://github.com/eliottcassidy2000/math/commit/684d7409c3f3c74455e261354bcf02e1f9e31122) puts evaluations in a named coordinate rather than treating all numerical bases as interchangeable. Here the exact p-adic trie truncation Q and the weighted polynomial evaluation lambda/Q keep the correct physical residue coordinate; the historical claims about forbidden tournament counts are not used.

This remains local single-root integral Smith preservation. Mixed roots, global absolute shtuka descent, and the prime-2 Gilbreath wall remain separate.

## Further uniform result: sharp large-deficit correction in the Poisson window

[Euclid independently obtained the complementary Pascal Poisson-polynomial limit](https://github.com/eliottcassidy2000/math/blob/f59dbafdee0f6f877028110abc282f5c3b320d90/research/euclid-pascal-complement-boundary-random-erasure-poisson-polynomial.md). Our finite formula above allows any physical child size B. The following quantitative refinement of the limiting factor is new. For fixed p, lambda, as j tends to infinity with Q the least p-power >=j,

    e^(-lambda) I_j(lambda/Q)
        = 1 - lambda²/(2Q) + O_(p,lambda)(j^(-2)).

Thus the first loss comes exclusively from two Poisson defects colliding in the same finest relevant residue class. The sharp first-order coefficient changes at each jump of Q, even if the limiting slope r/T does not change.

Proof: use independent Poisson(lambda/Q) occupancies of Q addresses. The probability all are at most one is e^(-lambda)(1+lambda/Q)^Q, giving the displayed first-order term. If j=Q the basis is the entire Q-grid, so this already equals the success probability. Otherwise write Q=pP with P the largest p-power below j; set j=aP+b with 1<=a<p, 0<=b<P. Aggregate the independent counts into the P residues mod P, each Poisson(lambda/P).

On the event of no duplicate at level Q, any support with at most one depth-P bucket containing two points and every other bucket containing at most one is extendable to a balanced j-set. Indeed if a>=2 every bucket can meet its quota a or a+1, with balanced choice of the b larger quotas. If a=1 and one doubly occupied bucket requires a+1, then b>0 (since j>P), and a balanced b-set containing that named bucket exists by translation of any balanced b-set on the P-grid. In both cases complete the chosen child loads with distinct finest addresses; this uses the marked locations, not an unrestricted Poisson count.

Hence failure beyond finest-level duplication requires some depth-P bucket with at least three Poisson points or two different depth-P buckets each with at least two. A union bound and independence give O_lambda(P^-2)=O_(p,lambda)(j^-2). This proves the sharp expansion uniformly across all lower-digit patterns. In particular the fixed-deficit profiles tend to 1 as j increases, but their leading approach rate is governed by the actual digit cutoff Q. It applies to the Poisson limiting polynomial; any triangular-array limit with varying j and T still needs its own finite-to-Poisson error check.
