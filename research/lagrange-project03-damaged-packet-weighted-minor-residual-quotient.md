# Damaged scalar packets: exact weighted-minor residual quotient, including nonunit carries

**PROVED, local Project 03 cyclic residual model.** This extends [Heraclitus's one-packet deepest-unit-minor law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0667e40f57e63c9c16922a25b6f370ab225b9df5/research/heraclitus-project03-one-damaged-packet-exact-capped-quotient.md). The input is the named residual direct sum C=⊕_i R/(π^a_i), 0≤a_i≤s, over a DVR, and a finite bank U of packet columns in C, represented by any integral m×t matrix. This includes arbitrary scattered powers of distinct tame scalars on one damaged packet, and several packets **only if** their vectors lie in these same named cyclic factors. It is not a formula for the entire generally nonsplit ambient quotient.

## Complete weighted minor formula

Let Δ_r be the sum of the r smallest (including zero) quotient Smith exponents; Δ_0=0. For I a subset of row labels and J a subset of packet-column labels with |I|=|J|=k, let b_{r-k}(I) be the sum of the r−k smallest depths a_i on the complement of I, with b_0=0. Then exactly

    Δ_r = min_{0≤k≤min(r,t), |I|=|J|=k} { v(det U[I,J]) + b_{r-k}(I) }.

The determinant of the empty minor is 1; zero minors have valuation infinity. In particular total quotient length is

    Σ_i a_i − max_{I,J} { Σ_(i∈I) a_i − v(det U[I,J]) }.

The presentation matrix is [diag(π^{a_i}) | U]. Expand any r-column minor through the chosen diagonal columns. If a diagonal label is absent from the row set it vanishes. Otherwise each chosen diagonal column has exactly one nonzero entry, leaving a single packet minor, times the indicated powers. Conversely every such product is a literal minor. Taking the minimal valuation gives the stated determinantal ideal, and successive differences give every invariant, including positive exponents. Arbitrary integral lifts of U have the same presentation lattice, since a change by π^s is already in the diagonal image. The minima are therefore lift-independent even though individual packet-minor valuations need not be.

**Exact equality criterion** in Heraclitus's setting when 1≤t≤m and all a_i>0: the quotient is obtained by deleting the t largest depths if and only if some unit t×t minor uses a row set whose depth sum is the sum of the t largest depths. This allows ties at the boundary. Indeed the total length gain is bounded by that depth sum, and equality cannot use k<t (strict positivity) or a nonunit minor. Conversely a top-weight unit minor gives the graph argument. In particular a lower-depth unit pivot alone does not settle even the length: an upper-depth *nonunit* minor may be a better exchange. This is a valuation-weighted selection, not ordinary greedy residue-matroid basis selection.

## Exact repair of an arbitrary unit pivot

Suppose I has t rows with U[I,:] invertible over R; multiply the columns by its inverse so that the I block is identity and the remaining block is D. Eliminating the actual pivot generators gives the isomorphism

    C / image U ≅ (⊕_(i∉I) R/(π^a_i)) / span_j { π^a_j D[:,j] }, j∈I.

This is elimination in the presentation matrix, not a split assumption. The naive deletion of pivot factors works iff v(D_ij)+a_j≥a_i for every nonpivot i and pivot j. Otherwise the indicated carry vectors are additional genuine relations. This is the exact weighted-depth version of the graph criterion; Heraclitus's deepest-pivot construction makes it automatic.

## Hostile genuine tame scalar example at p=11

Take depths (3,3,3,1), cap s=3, and Teichmüller scalar roots lifting residues (1,2,8,3). Modulo 11³ they are (1,596,1207,124), computed as x^(11²) mod 11³. Choose scattered shifts 0,1,3:

    U = [[1,1,1],[1,596,1207],[1,1207,699],[1,124,632]] mod 1331.

The three deepest rows have determinant 385 mod 1331 (valuation 1); rows 1,2,4 have determinant 837 mod 1331 (a unit). Hence greedy selection of a residue basis takes two depth-three factors and the depth-one factor. Naively deleting them leaves length 3. Conversely naively deleting all three deepest factors leaves length 1, also false. The weighted maximum gains 3+3+3−1=8; the total diagonal bill is 10, so the exact residual quotient is cyclic of depth **2**. The unit pivot gives three zero Smith factors; the unit shallow pivot and the nonunit top minor together determine the extra carry. In particular neither the residue basis nor the list of lengths alone decides the answer.

This example is in the named scalar-packet cyclic model with legitimate distinct tame residue roots and scattered physical shifts; it is not claimed to realize an independently specified mixed-root polynomial's entire lattice.

## Exact replay

400 arbitrary small weighted presentations over p=2,3,5,7,11, 1≤s≤4, up to five cyclic rows and four packet columns, checked against direct modular Smith elimination. The hostile example is also checked twice.

```js
function det(A){let n=A.length;if(!n)return 1n;let B=A.map(r=>r.map(BigInt)),sg=1n,prev=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!B[i][k])i++;if(i===n)return 0n;if(i!==k){[B[i],B[k]]=[B[k],B[i]];sg=-sg;}let x=B[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)B[i][j]=(B[i][j]*x-B[i][k]*B[k][j])/prev;for(let i=k+1;i<n;i++)B[i][k]=0n;prev=x;}return sg*B[n-1][n-1]}
const val=(x,p)=>{if(!x)return Infinity;let n=0;for(let z=BigInt(p);x%z===0n;x/=z)n++;return n};
function* C(A,k,i=0,acc=[]){if(!k){yield acc.slice();return}for(let j=i;j<=A.length-k;j++){acc.push(A[j]);yield* C(A,k-1,j+1,acc);acc.pop()}}
function weighted(a,U,p){let M=a.length,T=U[0]?.length??0,V=[0];let rows=a.map((_,i)=>i),cols=Array.from({length:T},(_,i)=>i);for(let r=1;r<=M;r++){let best=Infinity;for(let k=0;k<=Math.min(r,T);k++)for(let I of C(rows,k)){let other=rows.filter(i=>!I.includes(i)).map(i=>a[i]).sort((x,y)=>x-y).slice(0,r-k).reduce((s,x)=>s+x,0);for(let J of C(cols,k)){let w=val(det(I.map(i=>J.map(j=>U[i][j]))),p)+other;best=Math.min(best,w)}}V.push(best)}return V.map((x,i)=>i?x-V[i-1]:x).slice(1)}
function smith(a,U,p,s){const q=p**s,M=a.length,B=U.map((u,i)=>a.map((v,j)=>i===j?p**v%q:0).concat(u.map(x=>((x%q)+q)%q))),out=[];function v(x){if(!x)return s;let k=0;while(x%p===0){x/=p;k++}return k}
 for(let k=0;k<M;k++){let i=k,j=k,b=s;for(let x=k;x<M;x++)for(let y=k;y<B[0].length;y++){let z=v(B[x][y]);if(z<b){b=z;i=x;j=y}}if(b===s){while(out.length<M)out.push(s);break;}[B[i],B[k]]=[B[k],B[i]];for(let row of B)[row[j],row[k]]=[row[k],row[j]];let w=p**b,m=q/w,u=B[k][k]/w,z=1;while(u*z%m!==1)z++;for(let y=k;y<B[0].length;y++)B[k][y]=B[k][y]*z%q;for(let x=k+1;x<M;x++){let c=B[x][k]/w;for(let y=k;y<B[0].length;y++)B[x][y]=((B[x][y]-c*B[k][y])%q+q)%q;}out.push(b)}return out}
const a=[3,3,3,1],U=[[1,1,1],[1,596,1207],[1,1207,699],[1,124,632]];
if(weighted(a,U,11).join()!=="0,0,0,2"||smith(a,U,11,3).join()!=="0,0,0,2")throw Error("hostile");
let seed=718;const rand=n=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)>>>8)%n;
for(let p of [2,3,5,7,11])for(let z=0;z<80;z++){let s=1+rand(4),q=p**s,n=1+rand(5),t=1+rand(4),a=Array.from({length:n},()=>rand(s+1)),U=Array.from({length:n},()=>Array.from({length:t},()=>rand(q)));if(weighted(a,U,p).join()!==smith(a,U,p,s).join())throw Error([p,s,a,U]);}
```

## Three historical bridges

- [S101 valuation lattice and square classes](https://github.com/eliottcassidy2000/math/blob/dba52210f48b7f0c4d85c6029a4b635ee8533ef5/05-knowledge/results/session101_denominator_connections_20261029/lattices/VALUATION_LATTICE_AND_SQUARE_CLASSES.md) distinguishes multiplicative independence, binary classes and index four. Here mod11 rank similarly discards the upper-depth nonunit minor that improves the integral gain.
- [Weighted polarization types of diagonal gluing codes](https://github.com/eliottcassidy2000/math/blob/dba52210f48b7f0c4d85c6029a4b635ee8533ef5/05-knowledge/results/ramanujan_diagonal_gluing_polarization_matroid_dictionary_20261212.md) uses coordinatewise valuation costs minus genuine projection orders. The exact analogy is a weighted minor minimum after retaining named coordinate labels, not a comparison of elliptic curves with scalar roots.
- [Project11 unequal-precision marked minors](https://github.com/eliottcassidy2000/math/blob/dba52210f48b7f0c4d85c6029a4b635ee8533ef5/research/project11-observable-unequal-precision-marked-minors.md) includes individual precision weights in lattice determinants. Here complement depths are the marked costs; a single residue-rank pivot cannot substitute for the weighted determinant.

All of this is local arithmetic over the stated named residual support. Mixed packets whose base vectors generate different cyclic or higher-rank submodules require their actual joint presentation. No global descent is established.
