# Cyclic Galois orbit Vandermonde Smith spectrum and exact adversarial erasure tariff

2026-12-22. Extends [Heraclitus's exact Project03 return staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dc60749bb3a5712d11bdc32b269667a12adc2b9c/research/heraclitus-project03-galois-exact-projective-return-prime-power-probes-discriminant.md), whose source edge M74613/w242266→w051271 (finite restriction/exists_pow_fixes_finset) is verified there. Also uses [Gauss's mixed residue-tree Smith calculus](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3d219b4663b49718ef5c724795162904814fb64f/research/gauss-project03-mixed-residue-tree-cauchy-smith-calculus.md). The task here is the coefficient interpolation bank on the actual integral scalar orbit, not the existence of a scalar preserving a tuple (Parmenides's separate obstruction), and not absolute-shtuka gluing.

## 1. All Smith factors from one marked return ladder

Let R be a DVR with uniformizer pi, valuation v, and an integral scalar theta having r distinct conjugates x_i=g^i theta under a valuation-preserving automorphism. Let r_k be its period modulo pi^k, so x_i=x_j mod pi^k iff i=j mod r_k. For the r by n evaluation matrix V=(x_i^j) for 0<=i<r, 0<=j<n<=r, its integral Smith valuations are
```
h_j = sum_{k>=1} floor(j/r_k), 0<=j<n.
```
In particular the full spectrum is palindromically paired: h_j+h_(r-1-j)=sum_k(r/r_k-1)=v(Delta_g(theta))/r. This is more information than the total discriminant.

Proof: use the monic Newton basis P_j(X)=product_{i<j}(X-x_i), a unit triangular change of monomial basis. The first j indices meet each class modulo r_k at least floor(j/r_k) times; the class of j is exactly that count at every k. Thus all entries of the j-th Newton column are divisible by pi^h_j, and its diagonal has precisely that valuation. After column division the first n rows give a unit triangular matrix. Smith follows. All sums terminate for j<r.

For the actual zeta_125, g:zeta→zeta^2, r=100 and the previous profile r_1=1, r_2..5=4, r_6..25=20, r_26+=100 yields
```
h_j=j+4 floor(j/4)+20 floor(j/20), 0<=j<100.
h_99=275, sum_j h_j=13750.
```
The squared Vandermonde determinant has valuation 27500 as previously calculated. The 275 is a coefficient-read precision loss, not the first orbit separation precision 26.

## 2. Exact last Smith factor as a minimax subset objective

Let S be *any* subset of distinct integral scalar points, s=|S|>=n. The last Smith valuation of V(S,n) equals
```
min_{A subset S, |A|=n} max_{a in A} sum_{b in A, b!=a} v(a-b).
```
For a square V(A,n), the inverse consists of the coefficients of the Lagrange interpolation polynomials. Each numerator is monic integral, so the largest negative entry valuation in the inverse is exactly the maximum shown; this is also the last Smith valuation via invertible integral row/column operations.

For the rectangular V choose a greedy p-order x_0,..,x_(n-1) on S, minimizing v(product_{i<j}(x-x_i)) at every step. The same Newton-basis argument gives a unit triangular scaled leading square submatrix, hence all Smith valuations equal those on this chosen n-subset. (The greedy valuations are nondecreasing because the next product has one more integral factor.) Every other subset has last Smith at least that of the rectangular matrix: an integral left inverse after multiplication by pi^t for the subset is also an integral left inverse for the full matrix, using coordinate projection. This proves the minimax identity exactly, without any distinct-residue requirement.

## 3. Arbitrary erasures: exact finite recursion with adversarial quantifiers in the right order

Represent the full point bank by its finite residue tree, with repeated levels compressed. A node v has weight w_v (# precision levels it represents), children c, capacity M_v (# full leaves). The path weight shared by two distinct leaves is v(a-b). Leaves have capacity one, weight zero. Artificial root can have weight zero. Define F_v(s,t) to be the minimum, over all possible surviving s-leaf subsets in v, of the greatest number of leaves one can select whose maximum path tariff within v is <=t. For t<0 no nonempty selection; for a leaf F(0,t)=0,F(1,t)=1 when t>=0.

Then
```
F_v(s,t)=max {k: 0<=k<=s and
  min_{0<=s_c<=M_c, sum s_c=s} sum_c F_c(s_c,t-w_v(k-1)) >= k}.
```
Include k=0 unconditionally. Proof: selecting k leaves contributes exactly w_v(k-1) to every selected leaf, and all subsequent tariffs are within its own child. For a fixed surviving allocation, at tolerance t-w_v(k-1) the child capacities add, and any smaller number of chosen leaves is feasible (deleting chosen leaves cannot increase path tariffs). To guarantee k against every erasure allocation, minimize this sum of guaranteed child capacities. The adversary can simultaneously attain each child's minimum because subtrees are disjoint. Thus the existential selection and universal erasure quantifiers are exact; no assumption that a greedy adversarial erasure pattern is extremal.

For s surviving rows and n coefficient coordinates the worst last Smith factor is exactly the smallest integer t with F_root(s,t)>=n. This works even for nonuniform trees, by ordinary min-plus convolutions under the allocation sum. Each lower Smith factor of a particular surviving bank follows from the Newton ordering, but the worst last factor at varying n can occur for different erasures; do not subtract independently worst determinant costs.

When n=s a simplification for a cyclic orbit is possible. For the worst last factor keep one named root and its s-1 nearest neighbors: the full profile shows maximum possible collisions at precision k are min(s-1,r/r_k-1), attained *simultaneously* by the nearest ordering because these neighborhoods are nested. Hence the closed form is sum_k min(s-1,r/r_k-1). This is different from the complete-bank h_(s-1) because erasures can cluster.

## 4. Cyclotomic adversarial frontier

For zeta_125 the compressed uniform tree has (weight, branching) = (1,4),(4,5),(20,5),(0,0). The following exact thresholds are valuations of the last Smith factor after arbitrary erasures (s survivors, n coefficient columns):
```
s=100: n= 5,10,20,25,50,75,90,95,99,100 -> 8,17,35,68,137,206,257,266,274,275
s= 95: n= 5,10,20,25,50,75,90,95 -> 8,17,55,68,137,210,261,270
s= 90: n= 5,10,20,25,50,75,90 -> 8,17,55,68,141,226,265
s= 75: n= 5,10,20,25,50,75 -> 8,21,63,76,173,250
s= 50: n= 5,10,20,25,50 -> 12,25,75,112,225
s= 25: n= 5,10,20,25 -> 20,65,155,200
s= 10: n= 5,10 -> 60,125
```
For example, erasing five leaves at one deepest residue ball reduces the number of available period-20 classes from20 to19. With20 coefficient columns the optimal worst precision loss jumps from35 to55; the recursion proves no five-erasure placement is worse. For n=s=95 the formula gives 94+4*24+20*4=270.

Independent exhaustive small-tree verification over all survivor/subselection pairs (31,781 subsubsets): binary 8-leaf tree with weights (0,1,1), ternary 9-leaf tree with weights (0,1), binary 8-leaf tree with weights (2,3,5). Exact agreement for every s,t. The last is a regraded abstract residue tree, not asserted to arise from a particular Galois extension.

## Replay (Node or JS)
```js
function calc(spec){
 const memo=new Map,conv=new Map;
 function cap(l){return spec.slice(l).reduce((p,x)=>p*(x[1]||1),1)}
 function all(l,t){
  let key=l+","+t;if(memo.has(key))return memo.get(key);
  let M=cap(l),A=Array(M+1).fill(0);if(t<0)return A;
  let[w,b]=spec[l];if(!b){A[1]=1;return A}
  function combine(v){
   let k=l+","+v;if(conv.has(k))return conv.get(k);
   let ch=all(l+1,v),a=[0];
   for(let j=0;j<b;j++){let z=Array(a.length+ch.length-1).fill(Infinity);
    for(let i=0;i<a.length;i++)for(let h=0;h<ch.length;h++)z[i+h]=Math.min(z[i+h],a[i]+ch[h]);a=z}
   conv.set(k,a);return a
  }
  for(let k=1;k<=M;k++){let v=t-w*(k-1);if(v<0)break;let a=combine(v);
   for(let s=k;s<=M;s++)if(a[s]>=k)A[s]=k}
  memo.set(key,A);return A
 }
 return all
}
let f=calc([[1,4],[4,5],[20,5],[0,0]]);
for(let s of [100,99,95,90,75,50,25,10]){
 let row=[];for(let n of [2,5,10,20,25,50,75,90,95,99,100].filter(n=>n<=s)){
  let lo=-1,hi=275;
  while(hi-lo>1){let m=(lo+hi)>>1;if(f(0,m)[s]>=n)hi=m;else lo=m}
  row.push([n,hi])
 }console.log(s,row)
}
```

## Three independent archive transfers
- [September Rule30 odometer ultrametric regrading](https://github.com/eliottcassidy2000/math/commit/c44f1be09146f3f1d1cd20ef13596e215171fa93): distinguishes the orbit order from innovation depth and regrades the phase metric. Here the repeated valuation levels are literal edge weights, with an exact precision tariff.
- [July THM-694 multiscale witness composition](https://github.com/eliottcassidy2000/math/commit/90b87e55c59828a3cc8735fe110d2cca205377f2): a band-lift keeps lower witness information independently of upper phases. In this tree the common path charge is paid before independent child selection; this is a new minimax recurrence, not the lonely-runner theorem.
- [July slot occupancy rigidity](https://github.com/eliottcassidy2000/math/commit/c39b56591b70b793ed6f9a594d68bbbd3a706fe8): adversarial blocking is an occupancy problem, rather than a single mean count. Here the min-plus convolution over survivor counts treats every possible erasure rather than random erasure concentration. No lonely-runner or Rule30 prize claim.
