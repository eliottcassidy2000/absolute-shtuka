# Shifted norm test for the two-sided Eisenstein height gap

The [two-sided height dichotomy](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aaaef1534925d54868741a80e74428854a5f737b/sources/three-point-eisenstein-two-sided-jets-height-dichotomy.md) gives an effective lower bound of order N for an unmatched quadratic kernel. Here is an exact test of whether a bounded multiple of N suffices, using a fixed collection of shifted norms rather than a four-entry matrix search.

Keep its notation. Write Λ=Zr+Zs⊂O for the lattice spanned by the two entries of the kernel mark; assume it has finite index d in O. A unimodular matrix U amounts to a basis u,v of Λ. Put κ=1−ω and θ=1+2ω, so Norm(θ)=3. The domain condition is α=κu+v divisible by Δ; write α=Δγ. With the determinant bracket relative to the basis (1,ω), one has [u,κu]=−Norm(u), hence [u,v]=[u,α]+Norm(u). Expanding the square in the complex embedding gives

    Norm(θu+α) = Norm(α)+3[u,v] = N·Norm(γ) ± 3d.

Conversely, for a representation Norm(W)=N Norm(γ)±3d, put u=(W−Δγ)/θ and v=Δγ−κu. If both lie in Λ they form a basis by the same identity. This is an exact reversible norm-and-congruence test. It keeps the sign of the determinant and the named ideal Δ, not just a representation count by the norm form.

For a fixed Λ, matrices of height O(N) have ||U||=O(sqrt(N)) and therefore bounded Norm(γ). Conversely, a representation with bounded Norm(γ) gives u,v=O(sqrt(N)), hence U=O(sqrt(N)) in the fixed basis of Λ and the resulting matrix has height O(N). The bounded-height problem is thus equivalent to a finite menu of shifted norm-and-congruence tests. This equivalence does not assert that some fixed menu succeeds at every depth.

## The index-two test at the earlier worked modulus

For k=(2ω,1), Λ=Z+2ωZ and d=2. At (n,m)=(3,2), N=41,777,743, all positive multiplier shells below 9 fail. The possible smaller norms are 1,3,4,7. For each of these, both N·Norm(γ)−6 and N·Norm(γ)+6 already fail to be Eisenstein norms (the replay also tests the named congruence). At norm 9, γ=−3−3ω gives u=−9633−6434ω, v=−5887−3932ω, with bracket −2. This corresponds to the determinant-one matrix U with rows (−3217,−9633) and (−1966,−5887). Multiplication by the marked Δ gives a common two-sided matrix with rows (17,861,594,53,484,843) and (−71,647,381,−214,541,260). This is an attaining norm-shell witness, not a claim of exact optimal max-entry height.

Across the eleven nonzero depth pairs with n≤3 and m≤2, ten already have a norm-one multiplier; this last pair is the exception. Thus the two-sided cost does not reduce to the basis-angle law for the image alone.

```js

const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d], norm=([a,b])=>a*a-a*b+b*b;
const pow=(z,n)=>{let y=[1,0];while(n-->0)y=mul(y,z);return y};
let gs=[];for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++)if(norm([a,b])>0&&norm([a,b])<=16)gs.push([a,b]);
gs.sort((x,y)=>norm(x)-norm(y));
function* reps(J){if(J<=0)return;for(let b=-Math.floor(Math.sqrt(4*J/3));b<=Math.floor(Math.sqrt(4*J/3));b++){
 let d=4*J-3*b*b,y=Math.floor(Math.sqrt(d));if(y*y!==d||(b+y)%2)continue;
 for(let x of new Set([(b+y)/2,(b-y)/2]))yield [x,b];
}}
function solve(n,m){
 let D=mul(pow([2,-1],n),pow([20,3],m)),N=norm(D);
 for(let g of gs){
  let A=mul(D,g);
  for(let s of [-1,1])for(let W of reps(N*norm(g)+6*s)){
   let U=mul([-1,-2],[W[0]-A[0],W[1]-A[1]]);
   if(U.some(x=>x%3))continue;
   U=U.map(x=>x/3);
   let z=mul([1,-1],U),V=[A[0]-z[0],A[1]-z[1]];
   if(U[1]%2||V[1]%2)continue;
   if(U[0]*V[1]-U[1]*V[0]!==2*s)throw Error("identity");
   return {depths:[n,m],N,g,gn:norm(g),u:U,v:V,sgn:s};
  }
 }
 return {depths:[n,m],N,failThrough:16};
}
let rows=[];for(let n=0;n<=3;n++)for(let m=0;m<=2;m++)if(n||m)rows.push(solve(n,m));
console.log(rows);

```
