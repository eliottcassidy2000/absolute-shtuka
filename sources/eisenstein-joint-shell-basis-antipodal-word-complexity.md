# Three reads suffice for either of two opposite Eisenstein height events

In the common matrix phase circle of circumference T=π/3, mark S if the scalar norm-three shortcut wins and B if the optimal matrix costs strictly more than three times the scalar minimum. Otherwise mark 0. From the [common-angle formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b0dbb55c4e1a064245d577a3d67416386ec38f08/sources/bombieri-lang-eisenstein-joint-scalar-matrix-angle-law.md), S occupies (T−L,T) and B occupies (T/2−L,T/2), where L=atan(√3/7). Thus doubling the angle identifies the colors but retains the union as one open arc of width 2L.

Three tests, including the start, always find S **or** B. The optimal monotone schedules of two subsequent steps are 7,7; 7,349; and 349,7. Two tests cannot suffice even with feedback since their all-zero branch covers at most 4L<T. This does not guarantee a prescribed color, unlike the [six-test scalar-specific cover](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e84eb42064d864b25943878d60471cfb7447c300/sources/littlewood-eisenstein-mixed-depth-six-read-winning-shell.md). The Pareto-minimal adjacent rectangles guaranteeing a nonzero color are (1,4), (2,2), (3,1). The pure-7, pure-349, positive diagonal, and opposed diagonal first cover widths are respectively 3,4,3,7.

## Word complexity

For any finite set of N distinct marked depth offsets there are 4N distinct endpoints. Indeed the four unshifted endpoints are 0, T/2, −L, T/2−L; a coincidence of two translates would force the difference of their endpoint phases to equal a combination of the split 7 and 349 angles. Taking valuations of z/conj(z) at marked 7 and 349 first forces both offset differences to be zero, since endpoint representatives have norms supported only at 3 and 13. The four endpoints are distinct modulo T.

Every word with a nonzero letter occurs on exactly one open chamber. Anchor at one of its nonzero arcs. All color windows have equal length L<T/2, so intersecting with any color window or excluding any color window only trims from the ends of the anchor, and the two exclusions for a 0 letter do so as well. Thus if the window covers, there are exactly 4N words. Otherwise with g uncovered components there are 4N−g+1. Boundary observations introduce no additional words: only one color can change at an endpoint, whose strict-test value matches the zero side. Dense rails realize the open words. This extends the [one-color return and word law](https://github.com/eliottcassidy2000/math/blob/4f4318f01184324e0b403cdafc75425ce6dc672c/research/fermat-eisenstein-marked-height-return-words.md); it is not a descent or a pinned affine witness.

## Exact replay

Square representatives, then check gaps against the angle of (4+ω)². The sign of a 2×2 integer determinant compares the phases after unit rotation.

```js
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d]
const inv=([a,b])=>[a-b,-b],turn=[1n,1n],one=[1n,0n]
function red(z){for(let i=0;i<6;i++,z=mul(z,turn))if(z[0]>z[1]&&z[1]>=0n)return z;throw Error("zero")}
const rs=(a,b)=>red(mul(a,b)),sq=x=>rs(x,x)
const cmp=(a,b)=>{const d=a[1]*b[0]-a[0]*b[1];return d<0n?-1:d>0n?1:0}
const z=sq([2n,-1n]),w=sq([20n,3n]),length=sq([4n,1n])
function powers(a,n){let r=one,V=[];for(let i=0;i<n;i++,r=rs(r,a))V.push(r);return V}
function covers(G){
 G=G.sort(cmp).filter((x,i,V)=>!i||cmp(V[i-1],x))
 return G.length>1&&G.every((x,i)=>cmp(rs(G[(i+1)%G.length],inv(x)),length)<0)
}
const steps=[z,w,rs(z,w),rs(z,inv(w))]
const widths=steps.map(a=>Array.from({length:8},(_,i)=>i+1).find(n=>covers(powers(a,n))))
const P=[];for(let n=1;n<=3;n++)for(let m=1;m<=4;m++)
 if(covers(powers(z,n).flatMap(x=>powers(w,m).map(y=>rs(x,y)))))P.push([n,m])
const F=P.filter(([u,v])=>!P.some(([a,b])=>a<=u&&b<=v&&(a<u||b<v)))
const schedules=[z,w].flatMap(a=>[z,w].map(b=>covers([one,a,rs(a,b)])))
if(String(widths)!=="3,4,3,7"||JSON.stringify(F)!=="[[1,4],[2,2],[3,1]]"||
 String(schedules)!=="true,true,true,false")throw Error("joint angular cover")
```
