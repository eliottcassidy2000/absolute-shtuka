# Binary four-trace first rungs: every tangent falls into the single-Frobenius plane

For a primitive binary four-coordinate parametrization \(V\) hitting every direction in \(\mathbf P^3(\mathbf F_2)\), the [projective degree-28 rung](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f2c1d8bc37cea2bfc9b38ef9cf72292614728169/sources/project04-binary-four-trace-projective-degree-at-least-28.md) and the [affine degree-31 rung](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1b8611b6a65d35796e1e7ad1b645ccb96fc71592/sources/project04-binary-degree-thirty-four-trace-frobenius-dual-reduction.md) satisfy the same strong necessary condition:
\[
V'\in\operatorname{span}_{\mathbf F_2(T)}(V,V^{[2]}).
\]
This is stronger than vanishing of the four-row tangent determinant: it removes the \(V^{[4]}\) direction entirely. It does not itself exclude either rung.

## Project from a high-degree named target, without reselecting the other places

Choose one distinct closed preimage per direction. Let \(S\) denote the sum of their degrees and \(w_x\) the weight of the preimage assigned to the binary center \(x\). Projection from \(x\) gives a primitive three-coordinate parametrization after canceling the actual common base factor of the projected coordinates. Its degree \(D_x\) satisfies \(D_x\le D-w_x\). At each of the remaining named places its direction remains binary rational and is well-defined, since the original point there is not \(x\). In particular there are opposite-direction collisions downstairs, but no loss of the **named places** and their total degree \(S-w_x\).

In the projected plane use the three-row determinant of point, square and derivative. At every marked place it has order at least two (subtract the point from its square in a chart, and subtract \(z\) times the derivative from the transverse row). Its homogeneous degree is \(4D_x-2\). In the affine case the additional parameter at infinity has binary rational image and supplies order at least two, so the affine polynomial degree is at most \(4D_x-4\). These observations give vanishing whenever
\[
S+w_x>2D-1\quad\text{(projective)},\qquad
S+w_x>2D-2\quad\text{(affine)}.
\]

At projective degree 28, \(S\ge53\), and every chosen \(w_x\ge3\) gives \(S+w_x\ge56>55\). There can be at most four places of degrees 1 and 2, so at least 11 target centers pass. At affine degree 31, \(S\ge58\), and \(w_x\ge3\) gives \(61>60\); at least 12 centers pass. Each of these sets spans \(\mathbf F_2^4\), since a proper binary hyperplane has only seven directions. For constant projection from \(x\), vanishing of its determinant is exactly
\[
\det(x,V,V^{[2]},V')=0;
\]
canceling a common polynomial multiplier downstairs only multiplies that determinant by a nonzero scalar rational function. Since the named \(x\)'s span four dimensions, the linear functional in \(x\) is zero. Since \(V,V^{[2]}\) are independent, this proves the claim.

## A parity constraint on the actual irreducible divisibilities

In a chart normalized by one nonzero coordinate, each binary-linear contraction \(u\) normalized by that coordinate satisfies \(u'=\beta(u^2+u)\) for the same rational \(\beta\), except for the constant contractions where the equality is automatic. If \(u\) is neither zero nor one, then
\[
\frac{(u/(u+1))'}{u/(u+1)}=\beta .
\]
Thus ratios between the \(u/(u+1)\) for any two nonconstant contractions are squares in \(\mathbf F_2(T)\). At a marked place choose the normalizing coordinate to be a unit and take the seven projections orthogonal to its target; their normalized \(u\)'s all vanish there. Since \(u+1\) is a unit, **their seven orders have the same parity**.

For a residue degree \(m\), the additional jet orders of these seven projections can therefore jump only in steps of two, and each retained coefficient removes at most \(m\) dimensions from the three-dimensional binary space of contractions. In particular the sum of their seven orders is at least
\[
7+2\sum_{j\ge1}(2^{\max(0,3-jm)}-1).
\]
For linear, quadratic, and higher factors the cost is at least 15, 9, and 7 respectively, before multiplying by residue degree. If the common parity is even the floor increases by another seven orders. These are finite exact incidence constraints on any proposed parametrization at the two first rungs, not new exclusions of those rungs.

## Exact logarithmic reconstruction of the single-Frobenius branch

Write \(V'=\alpha V+\beta V^{[2]}\). If \(\beta=0\), the primitive polynomial vector is an entrywise square: its component ratios have zero derivative, and primitive representatives are unique. That cannot occur at either first rung with all 15 directions, since halving the degree contradicts the elementary marked-degree bound. Thus \(\beta\ne0\).

For every nonzero binary linear functional \(b\), write \(P_b=b\cdot V\) and \(\omega_b=\beta P_b\,dT\). Choosing any independent contraction \(a\), the differential identity above is
\[
\omega_b=d\log\!\left(\frac{P_a}{P_a+P_b}\right).
\]
None of these forms are identically zero, since independence of the coordinate polynomials implies \(P_b\ne0\). They are consequently logarithmic differentials with at most simple poles, whose geometric residues are all in \(\mathbf F_2\).

Consider the finite places where at least one coordinate form of this vector has a pole; call that set \(R\). The primitive vector \(V\) has some unit coordinate at each such place, so the nonzero residue vector \(x_f\) of \((\omega_{e_i})_i\) is the binary direction of \(V\bmod f\). In particular pole places of the common vector can occur **only at actual rational-direction preimages**. The vector is determined by these marked finite residues alone: on \(\mathbf P^1\) there are no nonzero holomorphic differentials, and the residue at infinity is forced by the finite ones. Therefore
\[
(\omega_{e_i})_i=\sum_{f\in R} x_f\,\frac{df}{f},\qquad
V=\operatorname{primitive}\!\left(\sum_{f\in R}x_f\, f'(T)\!\prod_{g\in R,\ g\ne f}g(T)\right).
\]
The residue at infinity is \(\sum_{f\in R}(\deg f\bmod2)x_f\) (minus equals plus in characteristic two). This reconstruction does not depend on choosing new coordinates at each pole; the unit normalization in the proof serves only to identify the marked residue.

Conversely, for any such finite ledger the vector of rational logarithmic coefficients \(L=\sum x_f f'/f\) has \(L'=L^{[2]}\) in characteristic two: \(f''=0\) and \(x_f^{[2]}=x_f\). If its primitive vector represents a nonconstant direction, it is in the single-Frobenius tangent branch. A ledger can be tested at the remaining directions whether or not they belong to \(R\).

The common polynomial factor of the raw numerator in this reconstruction is a **square**. No \(f\in R\) divides it, because the associated residue vector is nonzero. At a finite place outside \(R\), a logarithmic differential without a pole has even valuation: discard the square power of the local parameter, then differentiate a unit series, whose first contributing exponent is odd in characteristic two. Thus the minimum of its nonzero coordinate orders is even, proving the square assertion. The corresponding homogeneous parity identity is
\[
D \equiv \sum_{f\text{ a pole of the vector differential}}\deg f \pmod 2,
\]
including infinity. This follows by applying the local assertion in the infinity parameter: if there is a pole the raw numerator has maximum degree \(\deg S_R-1\); if it is regular the difference from \(\deg S_R-2\) is even, where \(S_R=\prod_{f\in R} f\).

Finally, at a nonrational-direction place choose a unit reference coordinate. Its associated form has no pole, so each unit-normalized ratio has even zero order whenever it vanishes there. Thus the squarefree part of every projection is supported on a subledger of rational-direction places, with residues dictated by the same vector of logarithmic differentials. The result replaces a large polynomial search by selecting and labeling actual pole places, then taking a common square cancellation. It does not claim the remaining finite searches are complete.

## How small the logarithmic support must be at the first rungs

Let \(E\) be the sum of degrees of all logarithmic pole places, including infinity. Every such place makes seven projection sections vanish; its contribution is at least \(7\deg f\). The degree budget \(15D\) therefore gives \(E\le\lfloor15D/7\rfloor\), and the homogeneous parity rule gives \(E\equiv D\bmod2\).

For projective degree 28 choose 15 marked places. For affine degree 31 add infinity as a **sixteenth place**, whether or not it duplicates one target direction: its projective direction is still binary. The cheapest respective place ledgers have total degrees 53 and 59 and use all three rational places and the one quadratic place. Their minimum weighted projection bills are \(7\cdot53+3\cdot8+4=399\) and \(7\cdot59+3\cdot8+4=441\). Omitting any cheap linear or quadratic place can only increase those floors: the degree-six-or-higher replacement costs at least 42, more than the order cost of a deleted linear or quadratic. If a selected place is not a logarithmic pole, all seven relevant orders are even and the bill increases by at least another seven times its degree. Thus the total degree of selected non-pole places is at most three in either chart. In particular all selected factors of degree at least four must be logarithmic poles.

The finite degree windows for any candidate are consequently
\[
\begin{array}{c|c|c}
\text{rung}&\text{selected places}&E\\ \hline
\text{projective }28&15&50,52,54,56,58,60\\
\text{affine }31&15\text{ finite plus infinity}&57,59,61,63,65 .
\end{array}
\]
The affine upper bound before parity is 66, and its lower bound before parity is \(59-3=56\). The projective bounds are \(53-3\) and 60. The numbers describe mandatory support sizes, not existence at any of them.

## Walsh bound on the actual logarithmic support

Expand the logarithmic support into geometric points, retaining the common binary label \(x\) on each Frobenius orbit, and include infinity if it is a pole. Let \(m_x\) be the number of geometric pole slots carrying \(x\in\mathbf F_2^4\setminus0\); hence \(\sum_x m_x=E\). For a nonzero binary projection \(b\), put \(w_b=\sum_{b\cdot x=1}m_x\). It is the number of simple poles of its nonzero logarithmic differential, and is even because all residues are 1 and their sum is zero. Writing the common scalar differential in the projective coefficient frame as a meromorphic section of \(\Omega^1\otimes\mathcal O(-D)\), its common zero divisor has degree \(E-D-2\). The projected logarithmic differential has precisely \(w_b-2\) zeros counting order, hence \(w_b\ge E-D\). Inactive marked points where \(b\cdot x=0\) add at least \(2\deg f\) beyond this common-zero floor.

Put \(g=E-D\) and \(e_b=(w_b-g)/2\). Since \(\sum_b w_b=8E\), their sum is \(e=(8E-15g)/2\). Binary Fourier inversion, with every direction labeled, gives
\[
m_x=\frac{g-2e+4\sum_{b\cdot x=1}e_b}{8}.
\]
This cuts out the top two projective support sizes and the top affine size.

* **Projective 28, \(E=60\).** Here \(g=32,e=0\), so every \(m_x=4\). All marked factors of degree at least four are active, and at least six of the 15 distinct projective places must have degree at least five. This is impossible.
* **Projective 28, \(E=58\).** Now \(g=30,e=7\), and every \(m_x\le5\) by the formula and integrality. If any selected place is inactive, its addition to the seven corresponding \(e_b\)'s consumes at least seven units. Thus there is exactly one such place, rational, and the full \(e_b\)-ledger is the indicator of its seven-row hyperplane. Inversion then gives \(m_x=2\) for that direction and 4 elsewhere, again impossible. Otherwise all 15 selected places are active and have degrees at most five, so they are exactly the 15 places of degree at most five and have total degree 53. Extra pole places would have degree at least six, and cannot raise 53 to 58.
* **Affine 31, \(E=65\).** Here \(g=34,e=5\), so an inactive mark cannot fit (it needs seven units even at a rational place). Inversion gives every \(m_x\le5\); but there are only 14 finite places of degrees through five. Hence all fifteen finite targets cannot be active as required.

Therefore the actual pole-degree windows tighten to **50,52,54,56** in the projective degree-28 case, and **57,59,61,63** in the affine degree-31 case. This argument uses the true length-\(E\) residue code, not just the degree sum of the input factors.

## Projective support degree 56 is also impossible

Write \(z\) for the sum of degrees of the selected inactive marks. At \(E=56,D=28\), the deficiency sum is \(e=14\), so \(z\le2\). If \(z=2\), the mandatory extra \(e_b\)'s at the inactive marks consume all 14 units: each inactive \(x\) of degree \(j\) contributes \(j\) on its seven orthogonal rows. The weighted inversion gives \(m_x\le4\) at every active direction (each unit of inactive degree adds at most \(4/2=2\) to any one multiplicity). This contradicts the degree-five active marks. If \(z=1\), inversion gives a maximum multiplicity of \(2+\lfloor7/2\rfloor=5\). All 15 selected places therefore have degree at most five, and are exactly the cheapest ledger of degree 53. Its active part has degree 52; the missing four degrees cannot be supplied by any other active place, since all unused places have degree at least six.

If \(z=0\) all selected places are active. There are exactly 15 active places: the cheapest 16 would have degree at least 59. Thus each \(m_x\) is the degree of a different irreducible (counting the linear possibility at infinity). Enumerate the six possible multiplicity histograms with total degree 56. The Walsh formula becomes \(m_x=\frac12\sum_{b\cdot x=1}e_b\), where \(\sum e_b=14\). The second moment gives
\[
\sum_b e_b^2=\sum_x m_x^2-196.
\]
To verify, expand the squares of the binary linear code's weights; any nonzero point is included in eight rows and any distinct pair in four, so \(\sum_b w_b^2=4E^2+4\sum_x m_x^2\); substitute \(w_b=28+2e_b\). For each histogram, keep only integer partitions of 14 with the required square sum and assign their positive parts to distinct row directions. Normalize a newly independent row direction to the next basis vector, keeping all dependent choices. No assignment produces any of the six allowed histograms.

The replay below checks the last finite step. It uses only dimension-four binary symmetries, not a list of candidate irreducible polynomials.

```js

const P=Array.from({length:15},(_,i)=>i+1),pc=x=>x.toString(2).replace(/0/g,"").length&1;
const avail=[0,3,1,2,3,6,9,18,30],weights=[];
function led(d,n,s,A){
 if(d===9){if(!n&&!s)weights.push(A.slice());return;}
 for(let i=0;i<=Math.min(n,avail[d],Math.floor(s/d));i++){
  let N=n-i,L=s-d*i;if(L<N*(d+1)||L>N*8)continue;
  A[d]=i;led(d+1,N,L,A);
 }
}
led(1,15,56,[]);
const partitions=[];
function part(t,m,A){
 if(!t){partitions.push(A.slice());return;}
 for(let h=Math.min(t,m);h>=1;h--){A.push(h);part(t-h,h,A);A.pop();}
}
part(14,14,[]);
if(weights.length!==6)throw Error("histograms");
for(const w of weights){
 const q=w.reduce((a,x,i)=>a+x*i*i,0)-196;
 for(const e of partitions.filter(A=>A.reduce((a,x)=>a+x*x,0)===q)){
  const J=[];
  function go(k,span,used){
   if(k===e.length){
    const H=Array(9).fill(0);
    for(const x of P){
     const m=J.reduce((a,r,j)=>a+(pc(r&x)?e[j]:0),0)/2;
     if(!Number.isInteger(m)||m<1||m>8)return;
     H[m]++;
    }
    if(H.slice(1).join()===w.slice(1).join())throw Error("surviving assignment");
    return;
   }
   for(let x=1;x<=Math.min(15,span);x++)if(!(used>>x&1)){
    J.push(x);go(k+1,x===span?2*span:span,used|1<<x);J.pop();
   }
  }
  go(0,1,0);
 }
}
console.log({histograms:weights.length,survivors:0});

```

Thus any projective degree-28 witness must have logarithmic support degree **50, 52, or 54**. Also, in each of these three remaining cases the active places together with one chosen place for every inactive target form exactly fifteen places: the total degree is at most (54+3=57), below the cheapest 16-place degree 59. In particular there are no repeated target directions among active places, and every such place of degree (m) sets its target multiplicity exactly to (m).
