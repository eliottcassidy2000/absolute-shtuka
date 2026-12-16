# Locally optimal Project 07 orders need not admit one global generator

The [rational-order optimization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0dc10a475497f81f1ee18d6281cb46a2667eca48/sources/project07-rational-combined-frame-optimal-quadratic-order.md) produces a single global monogenic optimum for an integral slope. For a fractional slope the [extended local formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8b05f8d775179807fd794b78e51038c2d7b1ab1b/sources/project07-nonintegral-slope-comparison-directional-cancellation.md) still gives optimal orders, but they can fail to have a common global integral generator. There is an explicit example already in a split quadratic algebra.

Let F=Q(√−5), R=O_F=Z[√−5], E=F×F and O=R×R. Use the diagonal copy of 1 and ω=(0,1). Set a=tω, β=0, where
```
t = (1+√−5)/2.
```
At a finite prime put s=v(t). In the order R_p+π^c R_pω the forward and inverse bills are max(0,c−s) and max(0,s−c); this is just the diagonal slope comparison with no translating point. Their maximum is |s−c|, so the unique optimal order exponent is c=max(0,s).

Write P₂=(2,1+√−5), and let P₃=(3,1+√−5). The norm of 1+√−5 is six; P₂ has norm two and is the unique prime above two, and P₃ has norm three. Hence the numerator ideal is P₂P₃, while (2)=P₂². Therefore (t)=P₃/P₂. The unique globally optimal order is
```
O_opt = R·1 + P₃·ω.
```
But P₃ is not principal: an integral generator would have absolute norm three, impossible for the form x²+5y². Any θ in the split order is of the form a+bω, and R[θ]=R·1+R b·ω, because θ² is a linear combination of 1 and θ over R. Thus no θ generates O_opt over R. The comparison can use the optimal order as a projective module, or local generators at each prime, but not one global monogenic coordinate while attaining every local optimum.

More generally in a quadratic maximal order O over a Dedekind base R, L=O/R is an invertible R-module. Given a conductor ideal f, the order R+f O has quotient f L. It is monogenic iff f L is free: a generator projects to a basis, and conversely any lift of a basis, together with 1, spans the order and generates it as an algebra. Therefore if local optima give intervals for conductor exponents, the existence of a single globally monogenic optimum is exactly the class-group condition that some conductor f within those intervals satisfies [f][L]=1. This is separate from weak approximation for individual translations and from solving the marked polynomial equations.

The example is a comparison over a quadratic base, not a claim of a nonprincipal conductor over Z, nor a failure of the fixed integral-slope theorem. It identifies a precise extra gluing issue if the comparison is generalized to all finite places over a number field.
