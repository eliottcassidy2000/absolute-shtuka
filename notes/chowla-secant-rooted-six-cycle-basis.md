# One marked root suffices for every Chowla secant constraint

The [first six-edge detector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/37cb720cc87b41b2a1adfc715d9829a968e43d7e/notes/fermat-chowla-secant-tournament-cycle-moments-20261215.md) shows that no shorter switching-invariant monomial detects the secant tournament. In fact **all** its switching-invariant constraints have a basis of simple six-cycles, every one of which passes through vertex 0. The basis is nested as vertices are added. This gives a concrete same-coordinate return test alongside [the product-readout source trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ab2bf6e47b6ce32f22df13aeca8051b573bb7882/notes/hardy_tournament_tensor_factor_rigidity_chowla_deninger_20261215.md#exact-chowla-source-edge). It is finite linear algebra, not a result about a source projection of an absolute shtuka.

## Convert the constraint kernel to a graphic cycle space

Use binary edge coordinates e_(i,j), 0≤i<j<n, after dividing out the known marked signs λ(j−i). Let the register map record the parity summed over each common i+j. Its kernel is spanned freely by consecutive differences on each same-sum list. Index these by increments:
```
R_(a,b)=e_(a,b+1)+e_(a+1,b),      0≤a<b≤n−2, b−a≥2.
```
Both edges of an R have the same register. On each list the R's are adjacent-pair vectors and form a basis of its zero-sum subspace. The vertex-edge boundary sends R_(a,b) to d_a+d_b, where d_i=e_i+e_(i+1) on vertices. These consecutive increment vectors are independent: the leftmost nonzero coefficient cannot cancel at its left endpoint. Therefore an invariant detector (even at every vertex and every register) is exactly a cycle in the graph on increments 0,…,n−2 with edges of distance at least two. This is the complement of a path.

## An explicit root-0 basis

Use the increment spanning tree consisting of all edges 0–i with i≥2, plus 1–3. When n≥5 this reaches all increment vertices. The fundamental cycles first give triangles 0–i–j–0 for i≥2 and j≥i+2. For the remaining non-tree edges 1–j, j≥4, call their fundamental squares F_j=(0,3,1,j,0). Replace the ordered list F_j by adjacent differences F_j+F_(j−1), taking F_3=0. This is an invertible triangular change of basis. The new square is (0,j−1,1,j,0).

Returning from increment edges to the actual tournament edges:
- Triangle (0,i,j) gives the simple six-cycle **0,i+1,j,1,i,j+1,0**.
- Adjacent-difference square (0,j−1,1,j) gives **0,j,2,j−1,1,j+1,0**. One repeated edge cancels, namely (1,j).

Every cycle is an actual named traversal rooted at 0; no unmarked aggregation is used. The two families together give (n−5)(n−2)/2 checks for n≥5 (empty at five), the dimension of the common kernel. Their affine values on the original secant signs are the known products of the λ(j−i) factors. A labeled sign board has a switching representative constant on secant registers iff those checks pass: the orthogonal complement of the kernel is the sum of the cut space and the register-constant space. Thus these rooted checks are not merely detectors; they are a minimal complete bank of binary parity equations for this membership problem. Upon adjoining the next vertex, all old checks stay the same, and the new ones are precisely those with that vertex at index j+1.

The basis is exact for the algebraic support. Equidistribution of the arithmetic samples over that support still requires ordinary Chowla at the fixed list of shifts, as in the prior note. This does not provide a statistic on unmarked tournament classes, recover integer comparison winners on the primes, or assert a geometric descent map.

## Replay

```js
function checks(n){
 const ed=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ed.push([i,j]);const by=new Map(ed.map(([i,j],k)=>[i*n+j,1n<<BigInt(k)]));
 const R=(a,b)=>by.get(a*n+b+1)^by.get((a+1)*n+b);
 const T=(a,b,c)=>R(a,b)^R(a,c)^R(b,c);
 const v=[];
 for(let i=2;i<n-1;i++)for(let j=i+2;j<n-1;j++)v.push(T(0,i,j));
 for(let j=4;j<n-1;j++)v.push(R(0,j-1)^R(1,j-1)^R(1,j)^R(0,j));
 const W=new Map;
 for(let x of v){
  let m=0,vert=0n,sum=0n;ed.forEach(([i,j],k)=>{if((x>>BigInt(k))&1n){m++;vert^=(1n<<BigInt(i))^(1n<<BigInt(j));sum^=1n<<BigInt(i+j);}});
  if(m!==6||vert||sum||!ed.some(([i],k)=>i===0&&((x>>BigInt(k))&1n)))throw Error(["invalid",n]);
  while(x){const k=x.toString(2).length;if(W.has(k))x^=W.get(k);else{W.set(k,x);break;}}
 }
 if(W.size!==v.length||v.length!==(n-5)*(n-2)/2)throw Error(["rank",n,W.size,v.length]);
}
for(let n=5;n<=32;n++)checks(n);
```
