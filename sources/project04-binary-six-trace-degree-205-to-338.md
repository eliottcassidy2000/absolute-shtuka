# Binary six-trace obstruction: degree between 205 and 338

For primitive univariate binary coefficients, six input-selected traces can be necessary. The least degree is at least **205** and at most **338**. The [repeated-jet budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1efe1dc923ff6795d01dd235431f307e614afbaa/sources/project04-binary-five-six-trace-degree-floors-repeated-jets.md) rules out degree below 204. The next step adapts the [two-slice obstruction in dimension five](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ecc1df7d632a789a00909ac6332c4e6868807ba/sources/project04-binary-five-trace-numerator-degree-82-to-127.md).

## Exclusion at 204

For a primitive six-coordinate numerator to defeat every five-row bank, each nonzero normal n in F_2^6 needs its own irreducible f_n with residue in that named direction. These 63 factors are distinct, because one nonzero residue cannot lie in two rational lines. Let w_n=deg f_n and B=sum_n w_n. The cheapest multiset has multiplicities (2,1,2,3,6,9,18,22) for degrees one through eight, so B>=408. The projected polynomial on a row x must have degree at least s_x=sum_(n·x=0) w_n. The 63 projected degree bounds from the distinct leading degrees of a reduced basis sum to at most 63*204−57=12795 if D<=204. Hence 31B<=12795, so B<=412. Both monic linear factors occur: omitting one would replace degree one by at least degree eight and force B>=415.

Let u and v be the two linear-factor normals, and w=w_(u+v)>=2. On the 16-row affine slice (u·x,v·x)=(1,1), the forced sum is 8B−16+8w >=3264. The total actual degree is at most 16*204=3264. Consequently B=408 and w=2, and every row in the slice has forced and actual degree 204. The degree-204 coefficient, as a linear functional on rows, is identically one there, so equals u or v. After swapping names take it to be u.

On the slice (0,1) every projected degree is now at most 203, while its forced total is 8B−8w=3248=16*203. Both slices therefore have constant forced degree. In normal coordinates (a,b,t), for t≠0 in F_2^4, their nonconstant Walsh coefficients respectively give
  w_(0,0,t)+w_(1,1,t)=w_(1,0,t)+w_(0,1,t)
  w_(0,0,t)+w_(1,0,t)=w_(0,1,t)+w_(1,1,t).
Thus the four weights for each t occur in equal pairs. Outside the normal plane, however, the minimum multiset (which B=408 forces) contains three quartics and nine sextics. Their odd multiplicities are a contradiction.

## Degree-338 certificate

A binary kernel calculation killed the top coefficients of the CRT polynomials while keeping all 63 local blocks nonzero. Only the direct verifier below is needed. Bit i in each decimal mask is the coefficient of T^i.

```js
const F=["2","3","7","11","13","19","25","31","37","41","47","55","59","61","67","73","87","91","97","103","109","115","117","131","137","143","145","157","167","171","185","191","193","203","211","213","229","239","241","247","253","283","285","299","301","313","319","333","351","355","357","361","369","375","379","391","395","397","415","419","425","433","445"].map(BigInt);
const N=[14,29,33,61,43,18,20,52,13,16,27,36,28,1,55,48,40,19,49,44,2,46,56,47,8,39,22,15,23,10,26,35,41,62,30,54,17,59,4,51,58,45,57,11,37,3,12,38,5,21,53,34,42,7,24,63,9,32,31,50,6,60,25];
const P=["970026473079043356798702736961134364867504835609867444497459231896979147242547884798995223607391353282","713817430185027184474167254021917844456344713300816893012027360659300590043895144754329805559745430645","584561696538299545834230802542931362992721152707833648629278943580433008436886703326484162570913704525","177800681458958285160652322714330593492102684373515257390156966730151193551452841149107911439411001057","822367736004385024247535321313548448562691488701663408611744230088518231515678485353052224196149679344","1008683157948643451962075071911477341254446135940417977130972686702830244525812192041959911951885827056"].map(BigInt);
const deg=a=>a?a.toString(2).length-1:-1;
function rem(a,b){while(deg(a)>=deg(b))a^=b<<BigInt(deg(a)-deg(b));return a;}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a;}
if(new Set(F).size!==63||new Set(N).size!==63||
   N.some(v=>v<1||v>63)||P.reduce(gcd)!==1n||
   Math.max(...P.map(deg))!==338)throw Error("invariants");
for(let i=0;i<63;i++){
 const f=F[i],n=N[i],v=P.map(a=>rem(a,f)),c=v.find(Boolean);
 if(!c||v.some((a,j)=>a!==((n>>j&1)?c:0n)))throw Error("direction");
 for(let a=2n;2*deg(a)<=deg(f);a++)if(!rem(f,a))throw Error("reducible");
}
console.log(P.map(deg));
```

All five-dimensional row spaces are annihilated by a marked normal and therefore report an artificial gcd at its assigned irreducible. Lower-rank banks are subspaces of those. There is no denominator or global descent assumption.
