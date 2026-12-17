# A marked Frobenius test turns into a line spread

The [rank-two Fano result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f413cbbdb769e801b3f727477a984184d5af73fe/research/frobenius-rank-overlap-hypergraph-fixed-probe-budget.md) extends from three to four residue coordinates, but the detector is no longer a point/line antiflag. It is a marked *skew-line* comparison in PG(3,2). The resulting optima over F₄ in dimension four are **four clean probes and five probes for one erasure**, even allowing arbitrary ranks. Exactly 280 clean four-probe banks use only genuine rank-three masks, and the one-erasure optimum comprises exactly 56 five-probe banks, up to replacing a comparison by its conjugate orientation. Those five marks are the lines of a spread.

This is a finite diagnostic for the classical reduction predicate. It is not the unpublished definition, does not provide global descent or the product inequality, and does not replace the [integral transport tests](https://github.com/eliottcassidy2000/absolute-shtuka/blob/45d51ef2f284ce253cb469bb18214c1c4a7948c0/notes/weil-marked-hypergraph-colimit-kernel-and-shtuka-source-boundary.md).

## Incidence: from the reduction matrix to the Klein quadric

Put K=F₄ and write F for coefficients squared. Hyperplanes S⊂K⁴ are labelled by their projective annihilator x. For a rank-r probe with row space L, its restriction on S has rank r−1 if x∈L and r otherwise. A Frobenius comparison therefore flags x in the symmetric difference L △ F(L).

Every moving projective point x lies on the unique rational line M spanned by x and F(x), and each rational line has one moving conjugate pair: of its five K-points, three are prime-field points. Thus there are 35 moving pairs. A nonrational rank-three row space L meets F(L) in the extension of a rational line W. Write L by an equation u+θv with u,v independent rational linear forms and θ a nonrational scalar. On a rational line M, the restrictions of u,v have rank two exactly when M and W are skew. In that case the two equations for L and F(L) each meet M in one distinct moving point. If their restricted rank is one they vanish at the same rational point, and if zero both spaces contain M. Hence a genuine rank-three probe centred at W detects exactly the lines skew to W. Each W has exactly one such mask: the quotient of the ambient rational vector space by W is two-dimensional, so the only two nonrational choices for L above W are Frobenius conjugates.

Here there is an exact tensor dictionary: map W with basis a,b to a∧b and M with basis c,d to c∧d. Their detection bit is the coefficient of a∧b∧c∧d in the fixed volume form. Over F₂ these are the 35 nonzero decomposable bivectors in the six-dimensional exterior square, i.e. the points of the Klein quadric, not the 35 arbitrary triples of a seven-point set. This is a rank test after the overlap and the marking are specified, not a claim that a tournament alone supplies the maps.

## Optimal clean and erased banks

A collection of rank-three centres detects every pair iff no rational line meets every centre. If any two of four centres meet at P, project the other two from P to PG(2,2); their images intersect when neither contains P, giving a line through P meeting both. If one contains P, just join P to the remaining line. Thus a clean four-bank must be pairwise skew. Any three lines have a common transversal by the same argument when two meet. If three are skew, put the first two on the coordinate summands X and Y, both F₂², and the third on the graph of I. Their common transversals are the lines spanned by (u,0),(0,u) for the three nonzero u. A fourth line skew to those first three is the graph of either order-three element T or T² of GL₂(F₂): both T and T−I must be invertible. It meets none of these transversals, and there is a unique fifth line (the other graph), skew to all four. Five pairwise skew lines occupy all 15 projective points, a spread.

Counting ordered choices gives 35·16·6·2/24=280 four-banks (the 16 complements of a given first line are graphs of arbitrary linear maps from a fixed complementary space). Each bank extends uniquely to a spread with five four-subsets, giving 56 spreads. Deleting any one of the five checks in a spread leaves a clean four-bank.

**Allowing lower ranks does not improve either optimum.** A rank-two probe detects at most five moving pairs, since its two projective lines have at most ten points in their symmetric difference. Rank one detects one; other void probes detect none. Two rank-three masks have union at most 26: common skew neighbours number six for skew centres (invertible graphs), and eight if the centres meet. For the latter count, take centres spanned by e1,e2 and e1,e3; lines skew to the first are graphs from span(e3,e4) to span(e1,e2). They avoid the second iff the e2-coordinate of the image of e3 is one. Thus a mixed three-bank cannot cover all 35 pairs. One erasure now forces at least five checks. In five checks, using at least two lower-rank probes gives at most 3·16+2·5<70 total incidences, so twofold coverage is impossible. With exactly one lower-rank probe, erasing it leaves a clean skew four-bank. Each three-subset of that four-bank has three common transversals, and the four sets of transversals are disjoint (no line meets the four). The lower-rank probe would have to detect all twelve. Therefore every optimal one-erasure bank is a rank-three spread.

The physical measurements here are comparisons of a matrix to its own Frobenius image. Identifying conjugate orientations in the count does not invert any primes or discard the integral data required to compare several such charts.

## Replay

The rank-three census checks every triple, four-set and five-set of the rational line list against the exact transversal characterization.

```js
const lines=[];
for(let u=1;u<16;u++)for(let v=u+1;v<16;v++)if(v<(u^v))
 lines.push((1<<u)|(1<<v)|(1<<(u^v)));
const n=lines.length;
const skew=(i,j)=>!(lines[i]&lines[j]);
let four=0,five=0, triples=0;
function cover(I,d){return lines.every((_,j)=>I.filter(i=>skew(i,j)).length>=d);}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
 triples++;if(cover([i,j,k],1))throw Error("three");
 for(let m=k+1;m<n;m++){
  const I=[i,j,k,m],disjoint=I.every((a,i)=>I.slice(i+1).every(b=>skew(a,b)));
  if(cover(I,1)!==disjoint)throw Error("four");
  if(disjoint)four++;
  for(let p=m+1;p<n;p++){
   const J=[...I,p], spread=disjoint&&I.every(a=>skew(a,p));
   if(cover(J,2)!==spread)throw Error("five");
   if(spread)five++;
  }
 }
}
if(n!==35||triples!==6545||four!==280||five!==56)throw Error([n,triples,four,five]);
console.log(n,triples,four,five);
```
