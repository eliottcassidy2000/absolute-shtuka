# An F128 geodesic middle drops two degrees at the first extra orbit

At the global fixed-square total **7,525** over F128, keep the nearest final repair at Boolean degree at most eight, and name the first translation in advance. The [sharp named cap and top-degree test](https://github.com/eliottcassidy2000/math/blob/81089709a7743140726b0eb7585bf46b17725cf8/research/littlewood-project11-radial-f128-nearest-repair-degree.md) give middle degree 13 at budget 7,217, and first permit degree at most 12 at 7,231. In fact **the exact minimum middle degree at 7,231 is 11, not 12**. It is not possible at any lower budget, since below 7,231 even degree 12 is impossible. At that cap exactly **24·2^35 = 824,633,720,832** ordered (palette, intermediate, endpoint) routes have middle degree at most 11; all have exact degree 11. No lower middle degree at larger caps is asserted.

This is the F128 counterpart of the [two trace slices used for staged repairs](https://github.com/eliottcassidy2000/abstract-structures/blob/7d78094d7499bd8c0b7557518071251fb4d64d90/abstract-concepts/witt-staged-degree-repair-moment-budget.md). It imposes the endpoint moment equations and the middle slice equations on the *same* free majority bits.

## The affine replay and its exhaustive cutoff

Name translation in the first coordinate, without loss by swapping the binary axes. Use the same field representation and all 36 ordered optimal palettes from the linked global replay. Squaring leaves the constant coefficient of a field element unchanged in this basis (squaring t^j for 1≤j≤6 reduces via t^7=t+1 without a constant term). Thus the even sections used in the replay are Frobenius-stable. Each square splits into two first-translation edges, indexed by h=0 or 1 for the constant bit of the second coordinate. Its 13-bit quotient address is (z<<1)|h, where z is the 12-bit even-square address. On a representative, the radial corrected label already subtracts the binary displacement; normalizing the middle map by the additive binary trace therefore gives exactly that corrected label. Adding back trace does not change any of the high-degree thresholds tested.

A nearest endpoint chooses from each square's majority set, of size 1, 2 or 4. Express each as a base point and zero, one or two free variables. The endpoint degree bound is orthogonality to all squarefree monomials through degree three on the 12-bit square quotient. The middle bound d is orthogonality to all monomials through degree 12−d on the 13-bit edge quotient. For d=11 this is equivalent to the two trace-slice XORs per output bit, because the only nonconstant invariant linear test is the remaining trace. The replay retains *all* tests, avoiding dependence on the choice of an invariant basis.

On any geodesic, a bad first-matching edge must be moved directly to the final majority label; a good edge stays at its old value or is advanced to that majority label. The old good-edge label is a constant in the middle system. Advancing an edge simply replaces that constant by the same endpoint affine variable. Thus, for a fixed list of advances, the combined equations are affine, and their rank gives the exact route count. A nontrivial advance on one square orbit costs 14 early edits. The unique fixed square is the already-repaired pin. The earlier stage floors leave exactly four palettes at cap 7,231: two with minimum early costs 7,217 and two with 7,231. In the first pair only zero or one advance can be used; in the last pair no advance can be used. This is complete for the cap, not a search over a subset of possible routes.

At degree 10 all these systems are inconsistent. At degree 11 neither no-advance system works, but each 7,217 palette admits 12 different single edge-orbit advances (both trace slices in six square orbits). Each such system has nullity 35, giving the displayed count. Because no no-advance solution exists, the chosen edge necessarily changes in each counted solution; no fictitious zero-cost advance and no duplicate route is counted.

## Replay

Run the first JavaScript block of [Littlewood’s F128 nearest-degree note](https://github.com/eliottcassidy2000/math/blob/81089709a7743140726b0eb7585bf46b17725cf8/research/littlewood-project11-radial-f128-nearest-repair-degree.md) through its definition of `top` (stop before `const z=[7,8,9,10,11,12].map(top)`). Append the following. It regenerates the eligible palettes from the global census and tests all admissible advances.

```js
const n8=Array.from({length:4096},(_,x)=>x).filter(x=>pop(x)<=3);
const ef=order2.map(o=>{let acc=0n;for(let i=0;i<n8.length;i++){let v=0;for(const x of o)v^=Number((x&n8[i])===n8[i]);if(v)acc|=1n<<BigInt(i);}return acc;});
const enc=(x,z)=>(z&1?x:0n)^(z&2?x<<BigInt(n8.length):0n);
const offset=BigInt(2*n8.length);
function topPairTest(p,d,cap){
 const n=Array.from({length:8192},(_,x)=>x).filter(x=>pop(x)<=12-d),len=BigInt(n.length);
 const on=(b,z)=>((z&1?b:0n)^(z&2?b<<len:0n))<<offset;
 let base=0n,cols=[],opts=[],early=0;
 for(let k=0;k<order2.length;k++){
  const o=order2[k],z=o[0],x=(z&63)<<1,y=(z>>6)<<1,v=[];
  for(let j=0;j<4;j++){
   const xx=x^(j&1),yy=y^(j>>1),l=xx?R[mul(yy,inv[xx])]:yy?M+2:M;
   v.push((l<M?witness[p].palette[l]:l-M)^j);
  }
  const P=maps[p][k],indices=[],s=[P[0]];
  if(P.length===2)s.push(P[0]^P[1]);if(P.length===4)s.push(1,2);
  let u=0n,con=0n,G=[];
  for(let h=0;h<2;h++){
   let V=0n;for(let j=0;j<n.length;j++){
    let b=0;for(const a of o){const z=(a<<1)|h;b^=Number((z&n[j])===n[j]);}
    if(b)V|=1n<<BigInt(j);
   }
   const a=2*h;
   if(v[a]!==v[a+1]){early+=o.length*(Number(v[a]!==P[0])+Number(v[a+1]!==P[0]));u^=V;}
   else {con^=on(V,v[a]);if(P.some(c=>c!==v[a]))G.push([V,v[a],o.length,k,h]);}
  }
  const vec=c=>enc(ef[k],c)^on(u,c);
  base^=vec(s[0])^con;
  for(let a=1;a<s.length;a++){indices.push(cols.length);cols.push(vec(s[a]));}
  for(const [B,old,w,k,h] of G)opts.push({w,k,h,rhs:on(B,s[0]^old),delta:s.slice(1).map((a,j)=>[indices[j],on(B,a)])});
 }
 function search(pick){
  let rhs=base;const stock=cols.slice();
  for(const opt of pick){rhs^=opt.rhs;for(const [j,d] of opt.delta)stock[j]^=d;}
  const basis=[];let rank=0;
  for(let v of stock)while(v){let i=v.toString(2).length-1;if(basis[i])v^=basis[i];else{basis[i]=v;rank++;break;}}
  while(rhs){let i=rhs.toString(2).length-1;if(!basis[i])return 0n;rhs^=basis[i];}
  return 1n<<BigInt(cols.length-rank);
 }
 if(early>cap)return null;
 const empty=search([]),possible=[];
 for(const opt of opts)if(early+2*opt.w<=cap){const count=search([opt]);if(count)possible.push([opt.k,opt.h,String(count)]);}
 return {early,empty:String(empty),possible};
}
const b11=[],b10=[];for(let p=0;p<witness.length;p++){const a=topPairTest(p,11,7231),b=topPairTest(p,10,7231);if(a)b11.push([p,a]);if(b)b10.push([p,b]);}
if(String(b11.map(x=>x[0]))!=="2,14,25,29"||b11.some(x=>x[1].empty!=="0")||b11.map(x=>x[1].possible.length).join()!=="12,0,12,0"||b10.some(x=>x[1].empty!=="0"||x[1].possible.length))throw Error("boundary");
const n=b11.flatMap(x=>x[1].possible).reduce((s,x)=>s+BigInt(x[2]),0n);if(n!==24n*(1n<<35n))throw Error("multiplicity");
console.log(b11);
```

The point model is the finite depth-one interpretation of the two pinned substitutions in the [original-source audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c94f3266bad3624b66e28d9b848357966aa683f0/research/heraclitus-project11-radial-pinned-translation-repair.md#source-boundary); this neither constructs integral descent nor settles the limiting repair fraction.
