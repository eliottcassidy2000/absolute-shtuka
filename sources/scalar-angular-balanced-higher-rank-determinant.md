# Angular determinant on balanced scalar fibers in any rank

Let B=(Z/p^b)^r for odd p and let X_j be the row-weighted angular matrix of weight ω^j, 1≤j≤p−2. Put j'=p−1−j, N_1=(p^r−1)/(p−1), and N=N_1 Σ_(i=0)^(b−1) p^((r−1)i), the total number of cyclic marks. Let E_j be the determinant valuation at b=1. Then the determinant valuation at arbitrary balanced depth is exactly
$
2v_p(\det X_j)=(rb-1)N+b(E_j-E_{j'})+(N-bN_1)\frac{j'-j}{p-1}.
$
Here one may compute E_j by summing s times the number of r-tuples with entries in [0,p−1] and sum j+s(p−1), over s≥0. The elementary Fourier interpolation filtration gives the residue degree j in this block; the order-p Gauss scalar removes j uniformizer powers from each such Fourier exponent. See the [elementary Newton-basis proof](https://github.com/eliottcassidy2000/math/blob/30987e3687b6b1cabaf5e7e0ebd356f5ab01c9c9/research/scalar-shared-prime-elementary-center-full-smith.md) and [reciprocal angular identity](https://github.com/eliottcassidy2000/math/blob/877ea21d7eda40e68b046ec22bf1e75362fef343/research/scalar-angular-incidence-reciprocal-smith-duality.md).

For p=5, r=3, b=2 the three valuations at j=1,2,3 are **2215, 2015, 1815** on 806 marks. This gives the sum of the higher-rank Smith exponents, not their individual multiplicities or a projective comparison lift.

## Proof: pair tangent frequencies before summing weights

Extend [the balanced rank-two tree argument](https://github.com/eliottcassidy2000/math/blob/fb6b73aca8ccde90db520967ebb8dadeda50574b/research/scalar-angular-two-long-rank-two-smith-conjecture.md). Use canonical primitive representatives of the projective points P_t over Z/p^t, normalized at the first unit coordinate. The choice is compatible under reduction. Over Q_p, split each depth into pulled-back waves: W_1 is all functions on P_1 and W_t for t≥2 is the functions on P_t with zero sum on each fiber of P_t→P_(t−1). Write D_t=dim W_t=|P_t|−|P_(t−1)| for t≥2. Each fiber has p^(r−1) points.

For marks of orders p^d and p^e, the nonzero block at t=d+e−b≥1 is a pullback in both variables of F_t^j, scaled by the row factor p^(d−1). It is zero when t≤0. The kernel of F_t is ω^j applied to the scaled pairing when the pairing has valuation exactly t−1, zero otherwise. For t≥2 two parent marks must pair to zero mod p^(t−1) for their child block to be nonzero. Within that child block use tangent vectors u,v in F_p^(r−1), lifting parents x_0,y_0 by p^(t−1)u,p^(t−1)v in the free coordinates. Then the matrix entries are

    ω^j(c + ȳ·u + x̄·v),   with ω^j(0)=0,

where c is the parent pairing divided by p^(t−1) mod p. Both displayed linear functionals on the free coordinates are nonzero: a parent orthogonal to the other parent's mod-p direction cannot be supported only at that direction's normalized coordinate. Consequently the child-block sums in both variables vanish. It follows that F_t kills waves below t and that a pulled-back block kills waves above t by summing over reduction fibers. On the whole balanced matrix, copies of W_t therefore pair anti-diagonally at d+e=b+t, one for each of b−t+1 order pairs, with scalar p^(d−1+(r−1)(e−t)), independent of j. For W_1 the corresponding matrix is the elementary block, repeated b times.

To compare j with j', work over Q_p(ζ_p) and Fourier-transform the u,v coordinates on each fiber. Expand the nontrivial multiplicative character in its nonzero additive frequencies k. The local Fourier coefficient is one Gauss scalar (of valuation (p−1−j)/(p−1)), times a fixed Fourier normalization and a unit depending on k, times ζ_p^(kc). At any output frequency the orthogonality condition ȳ·x̄=0 determines *both* the other normalized projective direction ȳ and k: on the hyperplane orthogonal to x̄, restriction to the free coordinates of x̄ is a vector-space isomorphism, and every nonzero restricted vector has a unique normalization. Thus the unit depending on k is a row unit common to every nonzero entry of that row. The Fourier bases do not depend on j. All remaining block entries, including the condition on the full parents and ζ_p^(kc), are independent of j. It follows that replacing j by j' changes the determinant valuation on W_t by exactly D_t(j'−j)/(p−1), in the direction v(det F_t^j)−v(det F_t^j'). This is a comparison in a rational splitting; the change of basis need not be integral, and cancels from the *difference* of valuations.

Sum over depths. Each higher wave contributes b−t+1 copies; their total dimension is N−bN_1. The first wave contributes b(E_j−E_j'). The reciprocal identity gives the sum of the two full valuations as (rb−1)N, proving the formula. Equivalently, taking the balanced depth exactly t and restricting reciprocity to its top wave gives
$
v_p(\det(F_t^j|_{W_t})) = D_tleft(\frac{(r-2)t}{2}+\frac{p-1-j}{p-1}ight),qquad tge2,
$
since the row scale on that wave is p^(t−1) on both sides. This local identity should not be mistaken for a decomposition into integral Smith bands. Compare [the exact integral seam in rank two](https://github.com/eliottcassidy2000/math/blob/00a842cf15bf3cc6422f083d13c7be85331974b5/research/heraclitus_angular_smith_integral_wave_lattice_and_cyclotomic_seam_20261215.md).

## Individual frequency flags

The Fourier splitting gives an exact determinant for a **matched flag block**, rather than only the complete wave. Index input flags by the reduced column direction and a nonzero tangent frequency there. That frequency determines a single reduced row direction and its paired frequency. At depth t≥2, each such matched block has M_t=p^((r−1)(t−2)) rows and columns (the number of lifts of each parent direction to depth t−1). The valuation of its determinant is exactly

    M_t [ (r−2)t/2 + (p−1−j)/(p−1) ].

In particular selecting any k whole matched flags in the top wave gives k times this value; partial cuts in a flag are not covered. To see the equality across flags, apply a change of basis g to the column vectors and its paired inverse transpose to the row vectors. It preserves the pairing and permutes reduced parent directions. Chart renormalizations multiply kernel entries by separate Teichmüller units, and within each tangent fiber the action is affine, so Fourier modes are permuted with root-of-unity factors. All these factors are units. Over F_p the stabilizer of a named reduced parent acts transitively on the nonzero frequencies in its tangent dual: at parent [e_1] it contains the full invertible group on the complementary coordinates. The full group is transitive on parents as well, so all matched flags have the same determinant valuation. Divide the complete-wave determinant by the number of flags D_t/M_t. This is an exact local statement in the **Fourier-marked** basis, not a result about arbitrary original coordinate erasures.

For instance at p=5,r=3,t=3 each flag has 25 coordinates; weight one gives 225/4 determinant valuation, whereas reciprocal weight three gives 175/4. Quarter units are expected over Q_p(ζ_p). The rational complete determinant is integral because all flags are included. The independent [all-rank determinant proof by Erdős](https://github.com/eliottcassidy2000/math/blob/f5c59f8ddcf29dacff3aa6aa2e854bde17f67bcc/research/scalar_balanced_angular_determinant_all_ranks_20261215.md) and [Parmenides's Fourier calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/36e8e14a8321759ce0703cb595338ab94b06993a/notes/scalar-angular-balanced-all-rank-fourier-determinant.md) give the global result; this flag refinement asks what can be localized before reassembling the integral mark lattice.

## Direct check

The complete direct Smith multiplicities in the rank-three depth-two example p=5, ordered by exponents 0 through 5, are `(3,49,277,306,161,10)` at weight 1, `(6,94,303,303,94,6)` at weight 2, and `(10,161,306,277,49,3)` at weight 3 by reciprocal reversal. These are exact finite pivots, not a general higher-rank Smith formula.

The following computes the matrix over Z/p^(rb+1) directly, with a unit-adjusted minimum-valuation pivot, keeping actual cyclic marks rather than a rational wave basis. It verifies the rank-three self-reciprocal example and the non-self-dual rank-two case. The optional larger rank-three cases display the three values above.

```js
function direct(p,r,b,j){
 const q=p**b,O=p**(r*b+1),mod=x=>(x%O+O)%O;
 function pow(x,n){let v=1;while(n){if(n%2)v=v*x%O;x=x*x%O;n=Math.floor(n/2);}return v;}
 const E=Array.from({length:p},(_,i)=>i?pow(pow(i,p**(r*b)),j):0);
 const seen=new Uint8Array(q**r),marks=[];
 for(let n=1;n<seen.length;n++)if(!seen[n]){
  const x=Array.from({length:r},(_,i)=>Math.floor(n/q**i)%q);
  let h=1;for(const v of x){let u=q;while(u>1&&v%(q/u*p)===0)u/=p;h=Math.max(h,u);}
  for(let k=1;k<h;k++)if(k%p)seen[x.reduce((s,v,i)=>s+(v*k%q)*q**i,0)]=1;
  marks.push([x,h/p]);
 }
 const A=marks.map(([x,h])=>Int32Array.from(marks,([y])=>{const u=x.reduce((s,v,i)=>s+v*y[i],0)%q;return u%(q/p)?0:h*E[u/(q/p)]%O;}));
 const N=A.length;let det=0,u=1,e=0,counts=[];
 for(let i=0;i<N;i++){
  let a=-1,col=-1;
  pick:for(;e<=r*b;e++,u*=p)for(let x=i;x<N;x++)for(let y=i;y<N;y++)if(A[x][y]%(u*p)){a=x;col=y;break pick;}
  if(a<0)throw Error("no pivot");
  [A[a],A[i]]=[A[i],A[a]];for(let k=i;k<N;k++)[A[k][col],A[k][i]]=[A[k][i],A[k][col]];
  const t=pow(A[i][i]/u,(p-1)*p**(r*b)-1);
  for(let k=i+1;k<N;k++){
   const v=A[k][i]/u*t%O;
   if(v)for(let l=i;l<N;l++)A[k][l]=mod(A[k][l]-v*A[i][l]);
  }det+=e;counts[e]=(counts[e]??0)+1;
 }
 return [N,det,counts];
}
const got=[direct(3,3,2,1),direct(7,2,2,2)];
if(String(got.map(x=>x.slice(0,2)))!=="130,325,64,106")throw Error("determinant");
console.log(got);
// Optional longer checks:
// const hist=[direct(5,3,2,1),direct(5,3,2,2)].map(z=>z[2]);
// if(String(hist)!=="3,49,277,306,161,10,6,94,303,303,94,6")throw Error("histogram");
// console.log(hist);
```

## Archive transfers

- [Raabe multiplication as the finite Poisson atom](https://github.com/eliottcassidy2000/math/commit/83529610815b6d7b66d813d3216d19a6d665f387): isolate the finite Fourier layer before comparing larger norms. Here the tangent-frequency response is the finite atom.
- [Compressed twisted transfer by conductor](https://github.com/eliottcassidy2000/math/commit/a2091d94da3c06b1a62fbe782decc9326b25373): separate the actual residue-layer actions from the outer conductor labels; the analog here is the parent/child decomposition.
- [Fourier fibers and the anti-LTC certificate](https://github.com/eliottcassidy2000/math/commit/db8ca7176d2d1600234a69d1135b1ab6d4fec428): retain the orientation of each Fourier fiber, not merely its cardinality. Here a marked direction determines which Gauss multiplier is a removable unit.
