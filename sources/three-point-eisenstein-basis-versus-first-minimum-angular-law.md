# The second vector can cost four times the first

Use exactly the coordinate map (a,b)↦(b,a−2b) of the [four-basis projective jet result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb1940310d3ae3e2792f7e00749d53ed1d78c821/sources/three-point-eisenstein-projective-four-basis-angle-dictionary.md), and rotate the Eisenstein generator Δ=A+Dω into 0≤D≤A. Let H be the optimal basis max-entry height and h the shortest nonzero lattice-vector height **in the same coordinates**. With t=D/A, the first minimum is

| t | h | a minimizing parameter |
|---|---|---|
| [0,1/3] | A−2D | 1 |
| [1/3,3/4] | D | 1 |
| [3/4,4/5] | 3A−3D | 1−ω |
| [4/5,1] | −A+2D | 1−ω |

Consequently 1≤H/h≤4. The upper endpoint occurs at orientation t=1/3, in the conjugate one-step lattice (A,D)=(3,1), h=1 and H=4. On the actual projective 7/349 branches Δ=(2−ω)^n(20+3ω)^m, the ratio 4 is a sharp limit by angle density; for instance, depth (2,0) has (A,D)=(8,3), h=3 and H=11.

## Proof of the first minimum

Write Q=A²−AD+D². Since h≤H≤√(3Q), a shortest vector z=Δβ has Norm β≤21: writing z in chart coordinates (x,y) gives Norm z=y²+3xy+3x²≤7h². Thus β ranges over the same 42 parameters up to sign as in the [projective dictionary](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb1940310d3ae3e2792f7e00749d53ed1d78c821/sources/three-point-eisenstein-projective-four-basis-angle-dictionary.md). In its finite replay, replace the pair minimum by single parameters, and compare the same signed linear functions. The following can be appended to that replay, where W is the 42-element set and v the sorted breakpoint list:

```js
const hForm=(A,D)=>D*3<=A?A-2*D:4*D<=3*A?D:5*D<=4*A?3*(A-D):2*D-A
const hParam=(A,D)=>4*D<=3*A?[1,0]:[1,-1]
for(let i=1;i<v.length;i++){
 const [l,L]=v[i-1],[u,U]=v[i],A=L+U,D=l+u;
 const h=Math.min(...W.map(p=>evalAt([p],A,D)));
 if(h!==hForm(A,D)||h!==evalAt([hParam(A,D)],A,D))throw Error("first minimum");
}
```

Divide the seven pieces for H by the four above. A ratio of linear forms is monotone or constant on each shared piece. Evaluating endpoints gives the bounds and also the exact open intervals H>2h iff 1/5<t<4/7, and H>3h iff 2/7<t<1/2.

Every shortest vector, even in a general planar lattice with any norm, extends to a basis attaining the second minimum. A shortest vector u is primitive and extends to a basis (u,b). If a shortest independent vector v=ku+mb has |m|=1, use it. Otherwise, choose the sign so m≥2 and replace b by b+ju, making the coefficient of u in b+ju−v/m have absolute value ≤1/2. The norm of this basis partner is at most ||v||/m+||u||/2≤||v||. Thus the genuine second-vector cost does not have to do with a bad choice among equally short first vectors.

## Angular frequencies

The phase in the sector has angle θ(t)=atan(√3 t/(2−t)); it is equidistributed on either split-prime depth rail and in growing rectangular depth windows by the same irrational rotations as in the [shell-frequency result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3d027fcd137bc2f1e6a64dcc43cb3dfb8d9a62b4/sources/bombieri-lang-eisenstein-marked-height-angle-frequency.md). Subtracting angles gives the frequencies

- H>2h: (3/π) atan(13√3/51) ≈ 39.70%.
- H>3h: (3/π) atan(√3/7) ≈ 23.16%.

The latter equals the norm-three shortcut frequency for the single marked rational witness, but it is a different event. The scalar generator is conjugate to the matrix generator. In the common **matrix** angle sector, the rational shortcut therefore lives between θ(3/4) and π/3, while the basis penalty lives between atan(√3/6) and π/6. These equal-length arcs are disjoint. The [same-depth scalar comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b0dbb55c4e1a064245d577a3d67416386ec38f08/sources/bombieri-lang-eisenstein-joint-scalar-matrix-angle-law.md) identifies this first minimum with the marked scalar height in the conjugate chart. Equal frequencies therefore do not mean the same depths trigger those phenomena.

This uses the exact common split-lattice chart. Neither the shortest vector nor the basis optimization changes the pinned affine coefficient or gives global descent.
