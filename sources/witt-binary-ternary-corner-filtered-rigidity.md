# Rigidity of the optimal filtered ternary binary corner quotient

The [three-coordinate floor](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89b025038aef7b45ebba044b0343da6f5d318377/sources/witt-binary-three-coordinate-corner-sharp-all-quotients.md) is (L−1)^3 for L a binary power, and [Euler's census and reducible calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7573c2bbe0ee3ecc7b188278ffc992601a8a0449/sources/witt-binary-cubic-corner-equality-and-descent.md) found exactly three rational graded equality types over F₂ at four depths. Here is the rigidity at *every* depth L≥4 and for arbitrary filtered quotients: an optimum over any characteristic-two field is, after a coordinate change over that field, the annihilator quotient of a cubic splitting into three independent lines over the algebraic closure. Thus a higher-order deformation supplies no new optimal quotient types. Over F₂ the three known descent types are the complete list at every depth, also for filtered quotients.

## Irreducible leading cubics are strictly above the floor

The leading degree of a dual multiplier for an optimum must be 3. Among reducible marked cubics, Euler's calculation gives equality exactly for three independent lines. For an irreducible cubic over the algebraic closure, choose a smooth flex. In the smooth case this exists because multiplication by 3 on the elliptic curve is surjective, so the degree-three hyperplane class is 3P for some P (see the [elliptic curve flex treatment](https://www.math.rug.nl/~top/ian.pdf#page=40)). In the singular case write h=zQ(x,y)+C(x,y) using the singular point [0:0:1]. The nonzero xyz coefficient makes the quadratic tangent cone have two different lines. After moving these to x,y, absorbing x²y and xy² in z, and rescaling, the irreducible model is xyz+x³+y³; both pure cube coefficients had to be nonzero. At [1:1:0] its tangent x+y+z=0 meets it triply, giving a smooth flex.

Use the flex in the tangent calculation from the sharp-floor proof. It is the b=0 case there and provides 2(L−3) excess positions over the baseline L(L−1)(L−2), strictly more than the needed L−1 for L≥8.

At L=4 the same flex coordinates give h=x²y+xyz+z³+c y³ after scaling and moving x by multiples of y and z. Indeed rescale the three nonzero coefficients, solve u²+u+a=0 to remove the y z² term by x↦x+uz, and remove the y²z coefficient by x↦x+vy. The ranks in the first three input degrees are ≥1,3,6 by the tangent argument. Their complements give another 1,3,6. In degree 3 the complementary-monomial pairing, on all nine degree-three monomials other than z³, has determinant 1 for every c. The following symbolic check over F₂[c] is exact:
    
```js
let S=[];
for(let x=0;x<=3;x++)for(let y=0;y<=3-x;y++)
  if(x+y)S.push([x,y,3-x-y]);
const g=[[[2,1,0],1],[[1,1,1],1],[[0,0,3],1],[[0,3,0],2]];
const M=S.map(a=>S.map(b=>g.find(([e])=>e.every((v,i)=>v+a[i]+b[i]===3))?.[1]??0));
function mul(a,b){let v=0;while(b){if(b&1)v^=a;a<<=1;b>>=1;}return v;}
const d=Array(1<<9).fill(0);d[0]=1;
for(let s=0;s<511;s++){
 const r=s.toString(2).replaceAll("0","").length;
 for(let j=0;j<9;j++)if(!(s>>j&1))d[s|1<<j]^=mul(d[s],M[r][j]);
}
if(d[511]!==1)throw Error("middle minor");
```

Consequently even at L=4 any irreducible leading cubic costs at least 29, versus the optimum 27.

## Higher terms can be removed over the original field

Let q be an optimal quotient, and lift a functional taking the corner to 1. Its multiplier g has principal annihilator quotient of dimension at least the floor and at most dim q, so the original quotient is exactly B/Ann(g). Its cubic part h is a product of three independent lines geometrically. Proceed through the higher degrees t in order, removing the degree-t term when lower terms are already gone. Over the algebraic closure put h=xyz. If the degree-t term contains a surviving pure power x^t, multiply g by y^(L−1). This kills the leading cubic and leaves the pure term as a nonzero x^t y^(L−1) in the first surviving layer; it cannot cancel or lie in (xyz). So the graded ideal of g strictly contains the ideal of h, contradicting optimal dimension. The other pure powers are treated by using another axis. For t≥L pure powers already vanish in B.

It follows that at each step the degree-t term belongs to the ideal (∂h/∂x,∂h/∂y,∂h/∂z) in B, because after splitting this is (xy,xz,yz). Membership is a linear system, hence descends to the original coefficient field. Write the term as the sum of the partials times homogeneous forms of degree t−2, and add those forms to the coordinates to erase it without disturbing the lower terms. Every such substitution is an automorphism of the truncated box: its linear part is the identity, and Lth powers of elements of the maximal ideal are zero. Iterating gives a coordinate change over K from g to h.

Geometrically Ann(h) is the three independent (L−1)st powers of the line factors. The unordered factors are intrinsic: in their degree-(L−1) span the only pure (L−1)st powers of linear forms are the three axes, since L−1 has all binary digits 1 and a mixed binomial coefficient such as (L−1 choose 1) survives. Over F₂ this gives exactly the split, quadratic-pair, and cubic-cycle forms from the graded census. This is a statement about unmarked quotient isomorphism, not about preserving every choice of source coefficient functional.
