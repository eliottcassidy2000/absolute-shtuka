# One missing residue box forces a sharp collar for distance 4d

The [weighted-cycle distance](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3839fa9c7e6abc40503b8b53f8cffdc6b133eb96/sources/heraclitus-project-zeros-nonsaturated-polynomial-weighted-cycle-distance.md) measures recoverability, not just rank. Here is the exact cost of a compulsory local deficit. Fix integers d≥1 and 0≤t≤d. On a labelled R×C grid, R,C≥3, require every simple cycle in K_(R,C) to have weight at least 4d, and fix one box to have weight d−t. Allow arbitrary nonnegative integer weights elsewhere. The sharp total is

    d RC + (min(R,C)−2)t.

On a square p×p with p≥4, every equality layout has one integer q∈[0,t]: the marked box has d−t, the rest of its row d+q, the rest of its column d+t−q, and all other boxes d. On an unequal grid with both sides at least four, there is one optimum: put the whole addition on the shorter arm. For p=3 exactly binom(2t+3,3) square layouts attain equality. In particular at p=7, d=t=1, a mandatory hole costs 54 reports at distance four instead of the 49 required without a hole. At p=3 the corresponding answer is 10, with ten distinct layouts. Read multiplicities can be realized by sites with distinct higher digits.

## Why a single hole costs an entire arm

Subtract d in each box; put the fixed mark at (0,0), and write a=R−1 and b=C−1. Let x,y,z denote average *excesses* on the rest of row zero, on the interior, and on the rest of column zero respectively. Average the rectangle inequalities through the hole, through row zero but not column zero, and wholly in the interior. They give

    x+z+y≥t,   x+y≥0,   y≥0.

Assume a≤b, transposing if needed. The total excess satisfies

    −t+b x+a z+ab y ≥ (a−1)t+(b−a)x+a(b−1)y
                     ≥ (a−1)t+b(a−1)y ≥ (a−1)t.

The collar described above attains it. A cycle avoiding the mark has only baseline and positive terms. A cycle through the mark also uses exactly one other edge of its marked row and exactly one other edge of its marked column, repaying t. Every such cycle therefore has weight at least d times its length. The unconstrained total dRC follows by averaging all rectangles, and for R,C≥3 equality then forces all weights d: all rectangle slacks vanish, so each row pair has zero excess sum in each column and each column is entirely zero.

At equality with a,b≥3 the mean y is zero, so every interior rectangle is tight. The same rectangle identity forces all interior excesses zero. Every rectangle through the marked box is tight and hence each row arm entry plus each column arm entry equals t, giving the constant split; other rectangles give nonnegative arm excesses. For a<b the equality condition forces x=0, so the shorter column arm takes all t.

For the 3×3 case, write the excesses in the two arms as x₁,x₂,z₁,z₂. Equality forces interior excess t−xⱼ−zᵢ and x₁+x₂+z₁+z₂=2t. The four other arm rectangles force each xⱼ,zᵢ≤t. Equivalently their four deficits from t are weakly nonnegative and sum to 2t. Each is at most 2t≤d+t, so those four boxes and all interior boxes are nonnegative. The only other simple cycles are hexagons, the complements of matchings in the 3×3 graph. A matching through the fixed box has excess −t. A matching avoiding it has excess 2(xⱼ+zᵢ)−t≤3t. The total excess is t, so all hexagons cost at least 6d−2t≥4d. Every weak composition works, giving the count.

## Source and scope

The [original compatibility proof M48617 / w024930](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M48617.lean#L124-L151) needs the same values at the marked nodes under the injective relabelling, not just equality of rank. The [unchanged reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/fdcd369af82144e9543786706ea52100278ceea6/Edition/P/PrimeCoordinates/G/GeodesicMixRowInterpolation.lean) offers a reading map. The missing box here models a known absent *label*, not a random erased report. The forced row/column collar is a complexity bound in the finite polynomial surrogate, not a Lean reconstruction of global shtuka descent.

In the rectangular extension take R and C distinct residue labels in each coordinate over F_p (so R,C≤p), and degrees at most R−2 and C−2. For each coordinate set A, multiply its evaluations by the nonzero factors 1/∏_(u∈A,u≠a)(a−u). Lagrange interpolation at its leading coefficient makes the weighted sum zero for the stated degrees. Multiply in both directions. The resulting rectangular arrays are exactly the cycle-code arrays by the two one-variable root bounds and their common dimension (R−1)(C−1). The minimal-coefficient-valuation argument from the square case then gives exactly the same weighted distance at arbitrary p-adic precision. The experiment makes no inference that those bidegrees occur in the source.

## Newly traced original dependency: marked Frobenius, not rank invariance

The shared callee is now located in [M12300, lines 18–49](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M12300.lean#L18-L49). The statement of w771558 explicitly requires equality of the two value functions on the finite set N. It unfolds the canonical enumeration v842903 via v997628 and substitutes the values at those enumerated labels. Its neighbor w144377 allows enlargement of N only when the additional values are zero. Neither lemma says unknown missing values can be filled by decreasing the expected rank.

The same exact w771558 edge is reused in [w878228, lines 88–96](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M12300.lean#L88-L96), not just in w024930. Here w385714 first moves the marked set and argument by the iterate v485831 and scales the output by the real nonnegative scalar p^e. Then w314239 fixes each named F_p point in the embedded projective line, both for the forward iterate and its up-map; its proof checks infinity and uses ZMod.pow_card for the finite coordinates. The rewrite of the value function in w878228 is consequently legal *point by point*. This is a concrete arithmetic Frobenius covariance identity on the marked F_p interpolation object, stronger than saying only its rank is invariant. It does not supply compatible geometric lifts or descent between different primes. The finite collar calculation above addresses a separate question: how much redundancy is needed when the value at one label cannot be read, rather than proved identical.

## Small exact check

For d=t=1 and side three, enumerate the eight remaining multiplicities through the first feasible total. The six-cycle masks are the complements of the six perfect matchings.
```js
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const masks=perms.map(p=>511^p.reduce((m,j,i)=>m|1<<(3*i+j),0));
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)
for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)
 masks.push((1<<(3*i+a))|(1<<(3*i+b))|(1<<(3*j+a))|(1<<(3*j+b)));
function count(total){
 const w=[0], f=(p,n)=>{
   if(p===8){
      w[8]=n;
      return masks.every(m=>w.reduce((s,v,i)=>s+((m>>i)&1)*v,0)>=4)?1:0;
   }
   let ans=0;for(let c=0;c<=n;c++){w[p]=c;ans+=f(p+1,n-c);}return ans;
 };return f(1,total);
}
if(count(9)!==0||count(10)!==10)throw Error("p=3 collar count");
```
