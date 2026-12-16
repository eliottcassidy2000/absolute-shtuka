# The finite-field price of making every trace pole-faithful

This continues the [two input-selected traces over an infinite field](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e352537596b09bcacb84e4c86ca611cac8c731f/sources/project04-two-traces-recover-both-clearing-ideals.md) and the [finite-field primitive numerator obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8454cefdcc39b000a27dade0e2b92bd3b51a149e/sources/project04-finite-field-signed-ideal-primitive-obstruction.md). The probes are chosen for the known input, and **each** must preserve all pole orders. This is stricter than allowing different probes to see different poles. We recover the coprime numerator ledger by gcd, not the coefficient vector from arbitrary computation.

## Exact threshold with fewer than q pole directions

Let V=F_q^d, let the rank-one leading polar directions comprise t distinct projective points P, and fix a budget of j independent rows, 2≤j<d. Assume t≤q−1. A numerator place contributes a nonzero coefficient-residue span R_f in V: expand its reduced coordinate residues in any base-field basis of the residue field and span the resulting vectors. All rows vanish at that place iff their common kernel contains R_f. Only places away from the denominator and with dimension of R_f at most d−j can be traps. There are finitely many such places: all occur in the finite union of the factor sets of the nonzero coordinate polynomials. Work after dividing out the true ground common factor.

Write M_j(q)=(q^(j+1)−1)/(q−1). If fewer than **M_j(q)−t** places can be traps, there are j pole-faithful rows recovering the numerator gcd as well. The cutoff is sharp in the worst case, already with rank-one traps and with the t pole directions in a common (j+1)-dimensional vector subspace. For instance, two traces over F_3 are guaranteed through ten traps if there are two distinct pole directions; eleven traps can defeat every pair.

**Proof.** In a candidate j-dimensional row space W^⊥, allowed rows are the complement of at most t hyperplanes provided W contains no point of P. These rows span: otherwise one more hyperplane, together with the first t, would cover the row space. At most q proper linear hyperplanes cannot cover a vector space over F_q. Indeed, the first has q^(j−1) points and each distinct additional one adds at most q^(j−1)−q^(j−2).

At each trap mark one point of R_f. It suffices to choose a (d−j)-dimensional W containing neither these marks nor P. Any set blocking every such W must have at least M_j(q) points. To see this, start at d=j+1, where W is a point and the assertion is immediate. For larger d, a proposed smaller set omits a point. Project through that point, preserving the size upper bound, find a disjoint (d−j−1)-dimensional vector subspace by induction, and take its inverse image. Conversely, all points of a (j+1)-dimensional vector subspace block every W by the dimension formula. Place P in such a subspace and use its other M_j(q)−t points as rank-one numerator traps. Every pole-compatible W then hits a trap. This establishes exactness for this range of t, without assuming rigidity of every optimal blocking set.

**Realization by rational functions.** A direction is not just an abstract ticket. Give every pole and trap a distinct monic irreducible in F_q[T]. Let B be their product and D the product of pole factors. Choose H_0(T) by CRT with the assigned nonzero constant vector at each factor, and set H=H_0+B(Z_1,…,Z_d) in the polynomial ring with d independent variables. The coordinates of H are primitive. In the coefficient chart, the numerator of any trace faithful to D is the corresponding projection of H. Away from B, two independent rows cannot share a factor: over F_q(T) the two projected affine linear forms in Z have independent linear parts, hence no common factor, and a vertical prime not dividing B cannot divide either form. At the assigned factors the residue is exactly the given direction. This realizes the exact lower bound in a polynomial chart (choose any degree-d finite-field coefficient extension and use trace duality).

## Binary exception and quotient

Over F_2, write v_i for the nonzero vectors of the pole points. Faithfulness imposes L(v_i)=1 on each row, not merely a generic hyperplane-avoidance requirement. Put E=span(v_i+v_1). There is no faithful row if v_1∈E. Otherwise **every** faithful row annihilates E, and the set of faithful rows is the inverse image of the affine hyperplane L(v_1+E)=1 in (V/E)^*. Thus the joint problem descends to one pole direction on V/E. A trap with R_f contained in E is invisible to every faithful row and defeats any bank size. If there are no such traps, take their nonzero images and apply the one-pole bound in the quotient for j<dim(V/E); a full quotient basis works as well.

For two binary poles this obstruction already occurs in one variable. Take H=(T+1,T²) and D=T(T+1) in a two-dimensional coefficient chart. At 0 and 1 the polar vectors are the distinct basis vectors. The coordinates have gcd 1. The only row retaining both poles is (1,1), and it falsely reports T²+T+1 as common numerator content. Additional coefficient dimensions with zero coordinates do not fix it. This is a genuine local signed-clearing obstruction, not a global height or Frobenius-descent statement.

## Finite sanity check

Enumerate row spaces via their kernels for dimension four and two probes. Over F_3, for 0, 1, 2 pole directions chosen within the marked projective plane, there are respectively 130, 117, 105 eligible kernels, all blocked by that plane's remaining 13, 12, 11 points. Over F_2 the two-pole case visibly has an always-hidden sum direction, a different phenomenon from the ternary count.

```js
(v,q)=>{const i=v.findIndex(Boolean);if(i<0)return null;const m=Array.from({length:q-1},(_,j)=>j+1).find(j=>j*v[i]%q===1);return v.map(x=>x*m%q).join("");}
function replay(q,d,k,t){
 const all=[...new Set(Array.from({length:q**d-1},(_,j)=>{let a=j+1;return norm(Array.from({length:d},()=>{const z=a%q;a=Math.floor(a/q);return z}),q)}))];
 const poles=all.filter(x=>x.slice(k+1).split("").every(a=>a==="0")).slice(0,t);
 const pointset=all.filter(x=>x.slice(k+1).split("").every(a=>a==="0")&&!poles.includes(x));
 const dot=(u,v)=>[...u].reduce((a,x,i)=>a+Number(x)*Number(v[i]),0)%q;
 const masks=new Set(),rows=all.filter(r=>poles.every(p=>dot(r,p)));
 function f(i,a){if(a.length===k){let s=all.filter(v=>a.every(r=>!dot(r,v)));if(s.length===(q**(d-k)-1)/(q-1))masks.add(s.join(","));return;}for(let j=i;j<rows.length;j++)f(j+1,[...a,rows[j]]);}
 f(0,[]);return {q,d,k,t,rows:rows.length,kernels:masks.size,traps:pointset.length,blocked:[...masks].every(w=>w.split(",").some(v=>pointset.includes(v)))};
}
const R=[replay(3,4,2,0),replay(3,4,2,1),replay(3,4,2,2)];
if(String(R.map(x=>x.kernels))!=="130,117,105" || !R.every(x=>x.blocked))throw Error("replay");
console.log(R);
```
