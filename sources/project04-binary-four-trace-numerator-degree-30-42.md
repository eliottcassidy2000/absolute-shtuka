# Forcing four binary traces: degree between 30 and 42

The [degree-nine Fano case](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c806330be7bbe4f6fa7505ffb8b6545c376a1b6f/sources/project04-fano-three-trace-numerator-minimum-degree-nine.md) extends to fifteen marked lines in the four-dimensional coefficient space. For a primitive vector of four polynomials over F₂, the least degree that can force four traces rather than three lies in **[30,42]**. These are bounds, not an exact classification. The construction has no poles.

If the four coordinate polynomials span fewer than four dimensions, a basis of their span gives at most three traces recovering the same primitive gcd. Otherwise row-reduce their span to a basis of distinct polynomial degrees. Order the basis from smallest degree to largest; if its maximum is D, projection r has degree at most D−3+floor(log₂ r). A three-dimensional bank misses a factor only if the residue vector modulo that irreducible is a nonzero scalar multiple of the binary normal x to the bank. Scalar multiples of distinct binary normals cannot coincide, even over an extension, because their support patterns differ. Consequently forcing four traces requires one distinct irreducible per each of the 15 projective points. Each factor for x divides every polynomial indexed by r orthogonal to x.

Replace the degrees of the assigned irreducibles, in sorted order, by the degrees of the 15 cheapest irreducibles over F₂. This only relaxes every incidence inequality. The resulting multiset is two ones, one two, two threes, three fours, six fives and one six. Testing the 15 orthogonality budgets excludes D=29 in 1,678,299 states (using the lexicographic traversal below). At D=30 the *degree-only* test does allow an assignment, without promising those divisibilities can be realized.

An upper witness uses four binary polynomials whose decimal coefficient masks (bit i is the coefficient of T^i) are

    620558678583, 5242942725384, 2338398367311, 6528350809930.

Their degrees are (39,42,41,42). Use irreducible masks (2,3,7,11,13,19,25,31,37,41,47,55,59,61,67) for the respective nonzero normal masks (5,10,8,14,6,11,9,3,12,1,15,13,2,4,7). The gcd of the four coordinate polynomials is 1. At a named factor the vector reduces to a nonzero common scalar on exactly the bits of its normal mask, and vanishes on the complementary bits. This gives an actual failure of every three-row bank; smaller banks can be extended to three rows and therefore fail too.

The 15-point orthogonality ledger is a higher-dimensional version of the [Fano gluing archive](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fano-flip-optimum-recovers-lines-and-six-spheres.md). The weight of each irreducible is paid at every named incidence, rather than pooled across projections. This is the local numerator problem in a fixed frame, not a global comparison theorem.

## Replay

```js
function lower(H,T){
const w=[0,2,1,2,3,6,1]; // number of marks of each of the six cheapest degrees
const pc=Array.from({length:16},(_,n)=>n.toString(2).replaceAll('0','').length%2);
const rem=Array.from({length:16},(_,r)=>r?H-Math.clz32(r)+28:0); // deg(r-projection) <= H−(3−floor(log2(r)))
const pts=Array.from({length:15},(_,i)=>i+1);
const inc=pts.map(x=>pts.filter(r=>pc[r&x]===0));
const output=[],rest=orderDummy();
function orderDummy(){return Array.from({length:16},()=>new Uint8Array(16));}
const order=[1,2,4,8,3,5,6,7,9,10,11,12,13,14,15],v=Array(16).fill(0);
let nodes=0;for(let i=14;i>=0;i--)for(const r of pts)rest[i][r]=rest[i+1][r]+(pc[r&order[i]]===0);
function go(i){
 nodes++;
 if(i===15){output.push(v.slice());return output.length>=T;}
 const x=order[i];
 for(let d=1;d<=6;d++)if(w[d]&&inc[x-1].every(r=>rem[r]>=d)){
 w[d]--;v[x]=d;
 for(const r of inc[x-1])rem[r]-=d;
 let possible=true;
 for(const r of pts){
 const k=rest[i+1][r];
 let demand=0,left=k;
 for(let e=1;e<=6&&left;e++){const z=Math.min(left,w[e]);demand+=z*e;left-=z;}
 if(rem[r]<demand){possible=false;break;}
 }
 if(possible&&go(i+1))return true;
 for(const r of inc[x-1])rem[r]+=d;
 w[d]++;
 }
 return false;
}
go(0);return [H,nodes,output];}
const low=lower(29,1);
if(low[1]!==1678299||low[2].length)throw Error("degree 29");
if(!lower(30,1)[2].length)throw Error("relaxation at 30");
const P=["620558678583","5242942725384","2338398367311","6528350809930"].map(BigInt),F=[2,3,7,11,13,19,25,31,37,41,47,55,59,61,67],I=[5,10,8,14,6,11,9,3,12,1,15,13,2,4,7];
const deg=x=>x.toString(2).length-1;
function rem(a,b){while(a&&deg(a)>=deg(b))a^=b<<BigInt(deg(a)-deg(b));return a;}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a;}
if(P.reduce(gcd,0n)!==1n||new Set(I).size!==15||Math.max(...P.map(deg))!==42)throw Error("witness");
for(let i=0;i<F.length;i++){
 const p=BigInt(F[i]),x=I[i];
 for(let a=2n;deg(a)*2<=deg(p);a++)if(!rem(p,a))throw Error("reducible");
 const b=P.map(u=>rem(u,p)),v=b.find(y=>y!==0n);
 if(v===undefined||b.some((y,k)=>y!==((x>>k&1)?v:0n)))throw Error("mark");
}
```
