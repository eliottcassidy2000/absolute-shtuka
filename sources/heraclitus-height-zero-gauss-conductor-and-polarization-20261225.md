# Project 01: sharp height-zero binary Gauss extension and polarized monomial Smith lattice

This extends [Parmenides's actual unit-difference menu](https://github.com/eliottcassidy2000/absolute-shtuka/commit/1e8f1ad3e81906c3dc0b31fd2a41d7b395935876), which answers our [Over-k optimal menu](https://github.com/eliottcassidy2000/absolute-shtuka/commit/f10fbf9dc6cc653df9474ae3bd8881c860d39b71). Read [original Project01 M24136 L297–360](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M24136.lean#L297-L360): w517425 appends all degree-d ordered monomials, preserving the max norm of H; w647375 expands the d-th power of a linear pairing as the sum over ordered words; w829496 uses both to build the powered Chow comparison via v387518. We continue to distinguish an all-finite-place menu after base change from absolute gluing over Z.

## 1. Exact root-of-unity packing capacity

Let m>1, P(m)=max_(p|m) p^v_p(m). A set of roots of unity of order dividing m has all pairwise differences algebraic units iff the exponent labels, under CRT across the prime-power factors of m, differ in at least TWO coordinates. Indeed the order of their ratio is a prime power exactly when they differ in just one such coordinate; the norm of 1−root is that prime in the prime-power case and 1 otherwise. Therefore the maximum code size is exactly
    A(m)=m/P(m).
Puncturing the largest coordinate must be injective, giving the upper bound. The first A(m) consecutive powers attain it by the criterion already proved by Parmenides; equivalently fill the largest coordinate by the sum of the others modulo its size. Thus *nonconsecutive* roots cannot improve the maximum scalar menu per cyclotomic field. Set A(1)=1.

Now n=2 (two homogeneous coordinates). A projective height-zero point over a number field is either 0, infinity or has ratio a root of unity, by Kronecker's theorem. For D+1 points with primitive unit coordinates, the degree-D homogeneous square evaluation matrix has determinant, up to signs, the product of every pairwise 2x2 projective determinant (projective Vandermonde, valid polynomial identity including zero/infinity). Exact all-place universal Gauss attainment holds iff this determinant is a unit: sufficiency follows by reducing any maximal-coefficient-normalized polynomial; necessity follows by lifting a nonzero kernel vector at a prime dividing the determinant. The same argument handles the product of forms of total degree <=D. Zero and infinity are individually compatible with every root point. Consequently the maximum number of height-zero projective points with all pairwise determinants units in a field containing precisely μ_m is A(m)+2.

For D>=2, the minimum number-field degree allowing an OPTIMAL size-D+1 height-zero all-finite-place menu of binary forms is therefore EXACTLY min φ(m) over m with A(m)>=D−1. Every such field containing roots of orders with lcm m contains Q(ζ_m); conversely take the consecutive roots plus endpoints there. At D=1, 0 and infinity suffice over Q, and at D=2 choose 0,1,infinity. This does not classify arbitrary non-height-zero unit packs or optimal projective menus in more than two coordinates. Parmenides's cubic example beats the general affine scalar-grid cost precisely by retaining axes.

## 2. Sharp asymptotic conductor and field degree (scalar unit grids)

Let f(D)=min{m:A(m)>D} for the D+1 scalar nodes. Then
    f(D) ~ D log D,
    min{φ(m):A(m)>D} ~ e^(-EulerGamma) D log D / log log D.
The same asymptotic field-degree cost applies to the binary projective optimal menu (replace D by D−2).

Lower conductor: every candidate m is at most lcm(1,...,P), where P=P(m), so log m<=ψ(P)~P by the prime number theorem. As m>D P>=D, we have P>=(1−o(1)) log D, hence m>=(1−o(1)) D log D.

Construction: fix epsilon>0, y=(1+epsilon)log D, T=D y. Product of primes <=y excluding 2 and 3 exceeds T for sufficiently large D, by θ(y)~y. Take the maximal initial prefix product M of these primes not exceeding T/y^(1/4). Then x=T/M belongs to [y^(1/4),y^(5/4)). There are 2-3-smooth numbers s=2^a3^b in [x,(1+o(1))x], with each prime power <= y: choose integer a in [log x/(3log2),2log x/(3log2)], and b=ceil((log x−a log2)/log3). The interval of possible a has length tending uniformly to infinity. Irrationality of log2/log3 makes its rotations uniformly dense on the circle as interval length grows, so the upward rounding error in log s tends to zero, uniformly in x in the stated range. Choose it strictly positive if necessary. Both powers are bounded by 3 x^(2/3) <=3 y^(5/6)<y. Thus m=Ms has P(m)<=y and m>T, hence A(m)>D and m<=(1+o(1))D y. Let epsilon decrease after D tends to infinity. This proves the sharp leading coefficient, not just order D log D.

For the degree, Mertens' product theorem gives φ(m)/m >= (e^(-EulerGamma)+o(1))/log log m uniformly as m→∞: primes <=log m contribute at least the full Mertens product and the sum of reciprocal larger prime divisors is O(1/log log m), hence their product is 1−o(1). The function m/log log m is eventually increasing, so the minimum-conductor lower bound implies the claimed degree lower bound. In our construction M is a consecutive prime prefix with log M=log D+O(log log D), so by PNT its largest prime is asymptotic to log D. Both powers of 2 and 3 are positive for large D, so φ(m)/m is the complete Mertens product through that prime, asymptotic to e^(-EulerGamma)/log log D. Let epsilon decrease as before.

The exact finite sieve checks all m<=4,147,200 for D<=512 (a single candidate at D=512 with degree 1440 gives a uniform search bound by φ(m)>=sqrt(m/2), which follows prime-power by prime-power). For D=20,50,100,200,256,512 the minimal conductors are 168,420,840,2310,2520,6930, and minimal degrees 48,96,192,480,576,1440. Compare the prior simple (D+1)(D+2) construction, giving 263,682 at D=512. All are in the scalar unit-grid scope.
```js
function census(K){
 function sieve(N){let sp=new Uint32Array(N+1),phi=new Uint32Array(N+1),pp=new Uint32Array(N+1),big=new Uint32Array(N+1);phi[1]=pp[1]=big[1]=1;let primes=[];
  for(let n=2;n<=N;n++){
   if(!sp[n]){sp[n]=n;phi[n]=n-1;pp[n]=n;big[n]=n;primes.push(n)}
   for(let p of primes){let m=n*p;if(m>N)break;sp[m]=p;
    if(p===sp[n]){phi[m]=phi[n]*p;pp[m]=pp[n]*p;big[m]=Math.max(big[n],pp[m]);break}
    phi[m]=phi[n]*(p-1);pp[m]=p;big[m]=Math.max(big[n],p)
   }
  }return {phi,big}
 }
 const N0=(K+1)*(K+2),first=sieve(N0);let cm=0,C=0;
 for(let m=2;m<=N0;m++)if(m/first.big[m]>K){cm=m;C=first.phi[m];break}
 let N=Math.max(N0,2*C*C),{phi,big}=sieve(N),minM=Array(K+1).fill(Infinity),minPhi=Array(K+1).fill(Infinity),argPhi=Array(K+1).fill(0);
 for(let m=2;m<=N;m++){let c=Math.min(K,m/big[m]-1);if(c<1)continue;if(m<minM[c])minM[c]=m;if(phi[m]<minPhi[c]){minPhi[c]=phi[m];argPhi[c]=m}}
 for(let c=K-1;c>=1;c--){minM[c]=Math.min(minM[c],minM[c+1]);if(minPhi[c]>minPhi[c+1]||minPhi[c]===minPhi[c+1]&&argPhi[c+1]<argPhi[c]){minPhi[c]=minPhi[c+1];argPhi[c]=argPhi[c+1]}}
 return {N,cm,C,rows:[1,2,3,5,10,20,50,100,200,256,512].filter(d=>d<=K).map(d=>({D:d,conductor:minM[d],degree:minPhi[d],degreeConductor:argPhi[d]}))}
}
console.log(JSON.stringify(census(512),null,2));
```

## 3. The actual ordered monomial source and an integral obstruction that survives the base change

In w517425, all ordered words of length d can be replaced for the max-norm claim by the binom(n+d−1,d) distinct commutative monomials, since repeated coordinate values do not change a maximum. For w647375, summing terms by multiplicities gives coefficients Mult(d;α)=d!/prod α_i!. The multiplicities cannot be silently discarded at a ramified prime. More exactly, over the ring O_K of a field with a unimodular degree-d evaluation bank as above, the submodule of the degree-d monomial lattice generated by (u·z)^d for all u from the bank has diagonal factors Mult(d;α): its coefficient matrix equals an invertible evaluation matrix times the diagonal multinomial matrix. Thus the quotient, literally, is the direct sum of O_K/Mult(d;α)O_K. This conclusion uses actual integral O_K coefficient data and works at every finite place. For arbitrary u∈O_K^n all pure powers lie in that same submodule and the bank attains it. In characteristic p the rank is prod_i binom(n+d_i−1,d_i), where d_i are base-p digits of d, by the multinomial Lucas formula (equivalently factor (sum u_j z_j)^d using Frobenius). So enlarging the height-zero comparison field does not heal the integral polarization defect. This is a different obstruction from the prior Chow scalar-power and simultaneous-witness defects; we have not proved an unpowered Chow identity or global shtuka.

Archive roots read: [doubling-orbit cyclotomic unit quotient](https://github.com/eliottcassidy2000/math/commit/b8a812d68b1069d6fe22b719f84b3bc36c114f2d) separates integral missing directions from period labels; [real eleventh cyclotomic eleven-pack](https://github.com/eliottcassidy2000/math/commit/d6a7e3114703119647c0e51e65ccaaa50122a033) shows why general non-height-zero unit packs are a broader class; [root-of-unity Satake grid](https://github.com/eliottcassidy2000/math/commit/150cf7be0a0939d770d43f8e0d45d30a18397a59) keeps a cyclic grid but uses a different observer. Peer Parmenides's explicit height-zero cubic bank is exactly the projective-axes improvement above. Next source w829496 continued through its proof, with grouped monomial coefficient register. No standalone Lean build or global descent.