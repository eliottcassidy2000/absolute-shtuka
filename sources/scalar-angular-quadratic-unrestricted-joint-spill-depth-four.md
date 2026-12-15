# Unrestricted depth-four quadratic joint spill is 22

In the balanced rank-two transpose angular comparison with p=5, weight j=2 and ambient depth b=4, prescribe first-layer leading word f=XY and zero leading words on higher layers. Count nonzero normalized changes mod 625 on output depths 2, 3, and 4. The exact minimum is **22**, allowing all reciprocal input layers. The profile **(8,8,6)** attains it. The separate layer minima (6,6,6) cannot be attained together.

This continues the [depth-three unrestricted example](https://github.com/eliottcassidy2000/math/blob/c95041bd3dbb09a81f5918cd21ae7a690aa6df12/research/ramanujan_angular_quadratic_joint_spill_depth_three_unrestricted.md), not only the [top-only optimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0ce5746d884b6c99eafd6a23ce237aad9306c2f4/sources/scalar-angular-top-input-only-simultaneous-spill.md).

## Notation and sparse regime

In y=Nw, let A_{e,t} be the pushforward of reciprocal layer w_e to depth t by summing over descendants, followed by the depth-t angular kernel. Its entries at output depth d≥t are read by pullback, hence constant on the fibers to t. In this notation
```text
y_2 = 5 A_{4,2} + A_{3,1},
y_3 = 25 A_{4,3} + 5 A_{3,2} + A_{2,1},
y_4 = 125 A_{4,4} + 25 A_{3,3} + 5 A_{2,2} + A_{1,1}.
```
As in the [separate-layer bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c9818bde29ef11e9e601f96d346e19dfe90fa4b7/sources/scalar-angular-prescribed-first-digit-each-layer-spill.md), every layer costs at least six, since XY needs at least two weighted squares. Assume a candidate has total at most 21. Then each layer costs at most nine.

A top output sibling fiber means a group of five depth-four children over one depth-three parent. By the [top support lemma](https://github.com/eliottcassidy2000/math/blob/91b64b57be1cbd7812aed4f4ccadaed8b66d6697/research/ramanujan_angular_transpose_terminal_top_spill_exact.md), every nonzero top fiber costs at least three entries. Thus there are at most three such fibers. Call a depth-three reciprocal parent active if its w_4 descendant sum is nonzero mod 5. It forces a nonzero top fiber at its orthogonal output parent. There are at least two active parents in distinct depth-one roots (their sums produce XY), so no output root contains more than two nonzero top fibers, even when one nonzero fiber comes from a parent whose total is zero.

## First extraction: empty top fibers fix the divided depth-three input

Fix an output depth-two parent and vary its five depth-three children x. At least three of their top fibers are zero. On those children the y_4 equation mod 125 reads
```text
25 P(x) + C = 0 mod 125.
```
Here P is the level-three response of w_3, a quadratic mod 5 on this group, while C contains both lower terms and is constant in x. Therefore C is divisible by 25. After division, three distinct zeros force the resulting mod-5 quadratic to vanish identically. Its quadratic coefficient is a unit times the sum of w_3 over the matched reciprocal depth-two parent. Thus **the pushforward of w_3 to depth two is pointwise divisible by 5**. In particular 5 A_{3,2} is divisible by 25.

## Second extraction: empty middle fibers fix the depth-two correction

At depth three, each output root has 25 children, more than the support budget nine, so there is a zero in every root. As the two upper terms in y_3 are divisible by 25, this implies A_{2,1} is pointwise divisible by 25. In a depth-two parent, divide y_3 by 25 and reduce mod 5. The term from A_{4,3} is a quadratic in the last child coordinate, from the mod-5 active depth-three aggregate. The lower terms give a constant within that parent. As a function of the five depth-two children inside each output root, this constant correction
```text
D = A_{3,2}/5 + A_{2,1}/25  mod 5
```
is itself a quadratic: the first summand comes from the already divided integral depth-two input, while the second is constant on the root.

At least two distinct output roots have a depth-two parent where the top term has nonzero quadratic coefficient, forcing at least six y_3 entries in those parents. If D is nonzero at any depth-two parent with **no active depth-three child** on the reciprocal side, its top term vanishes throughout and all five output children are nonzero. That forces at least eleven entries, impossible. So D vanishes at every such inactive parent. At most two active parents lie in each root (there are at most three active depth-three nodes, including distinct roots). Thus D has at least three zeros in each root and vanishes identically. Its quadratic coefficient gives a further digit on every root sum of w_3: the pushforward of w_3 to depth one is divisible by 25. Consequently y_2/5 mod 5 now sees only A_{4,2}; likewise y_3/25 mod 5 sees only A_{4,3}.

## Final budget

If there are just two active reciprocal depth-three parents, there is exactly one in each of two roots. The upper contribution on each relevant sibling fiber at depths two and three is a nonzero multiple of a squared translated coordinate, with four nonzero children. Thus the middle two layers cost at least eight each and the top costs at least six. If there are three active parents, the top costs at least nine and one active root has a single active parent; it forces four entries at depth three, alongside at least three in the other active root. With six at depth two the total is again at least 22. More than three active parents was excluded. This contradicts the supposed budget 21.

The top-only witness is an allowed unrestricted witness and attains (8,8,6). The following modular replay constructs it by the elementary decomposition 4XY=(X+Y)^2−(X−Y)^2, choosing two exact child zeros in each of two top parent fibers. Its direct evaluation is modulo p^b, so it checks the claimed normalized support rather than just its first digit.

```js
const out=(()=>{
function run(b){
 const p=5,j=2,M=p**b,mod=x=>(x%M+M)%M;
 function power(a,n){let t=1;while(n){if(n%2)t=t*a%M;a=a*a%M;n=Math.floor(n/2);}return t;}
 const inv=a=>power(mod(a),4*p**(b-1)-1),E=Array.from({length:p},(_,k)=>k?power(power(k,p**(b-1)),j):0);
 const U=Array.from({length:3},(_,k)=>k);
 const A=[U.map(()=>1).concat(1),U.map(k=>E[k]).concat(0),U.map(k=>E[(k+1)%p]).concat(0)];
 for(let i=0;i<3;i++){const l=A.findIndex((r,k)=>k>=i&&r[i]%p);if(l<0)throw Error("pivot");
  [A[l],A[i]]=[A[i],A[l]];const x=inv(A[i][i]);A[i]=A[i].map(t=>mod(t*x));
  for(let k=0;k<3;k++)if(k!==i){const z=A[k][i];A[k]=A[k].map((t,j)=>mod(t-z*A[i][j]));}
 }
 const coeff=A.map(r=>r[3]),parents=[1,-1],weights=[inv(4),-inv(4)];
 const hist=[];
 for(let d=1;d<=b;d++){
  const q=p**d,marks=[...Array.from({length:q},(_,z)=>[1,z]),...Array.from({length:q/p},(_,z)=>[z*p,1])];
  let n=0;
  for(const [x,y] of marks){
   let v=0;
   for(let a=0;a<2;a++)for(let k=0;k<3;k++){
    let z=((x+(parents[a]+k*p**(b-1))*y)%q+q)%q;
    if(z%(q/p)===0)v=mod(v+p**(d-1)*weights[a]*coeff[k]*E[z/(q/p)]);
   }
   if(d===1&&v%p!==x*y%p)throw Error("specified digit");
   if(d>1&&v%p)throw Error("other leading digit");
   if(v)n++;
  }hist.push(n);
 }return hist;
}
return [2,3,4].map(run);
})();
if(String(out)!=="4,6,4,8,6,4,8,8,6")throw Error("witness");
console.log(out.at(-1));
```

## Archive transfers

- [Empty fibers in the discriminant tower](https://github.com/eliottcassidy2000/math/commit/45d8382c20e01af6a45c1def226c98c6400ea279) suggest using the vanishing slots as constraints on a lower layer, not only counting occupied slots. No cusp identification is used.
- [Conic-pair fibers and trace-law checks](https://github.com/eliottcassidy2000/math/commit/15784205767170a5e0190d55090550c63cdcffcf) distinguish an actual polynomial identity from a few compatible values. Here three empty slots certify the full quadratic at each successive parent.
- [Prescribed-edge square-sum absorbers](https://github.com/eliottcassidy2000/math/commit/7b43ed35428e2b4103ec805f45f9530a424e85d9) motivate paying for compulsory disjoint sites before trying to absorb excess. The contradiction 6+5>9 is the relevant capacity test here.

This proof uses the small quadratic and support budget at these depths. It does not establish the unrestricted optimum at larger depths, for other weights, or on the original projective Lean object.
