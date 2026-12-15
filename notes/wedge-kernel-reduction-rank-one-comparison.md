# A rank-one comparison calibration: kernel marks through consecutive local levels

This is an elementary model next to the [released finite-lattice interface](finite-lattice-adelic-degree-and-intersection-obstruction.md), not an identification of the unpublished object. It audits what is lost by reducing kernels before remembering their inclusion in the ambient module.

Fix \(p\), scalar \(a\ne0\), \(v=v_p(a)\), and \(V_e=\mathbb Z/p^e\). Keep \(K_e=\ker(a:V_e\to V_e)\) as a subobject, not merely an isomorphism class. For \(1\le f\le e\), reduction of that marked kernel is
\[
 \pi_{e,f}(K_e)=p^{\min(f,\max(e-v,0))}V_f
 \ \subseteq\ K_f=p^{\max(f-v,0)}V_f.
\]
The cokernel of this inclusion has length \(\min(f,\max(e-v,0))-\max(f-v,0)\). The formulas follow immediately from the divisibility criterion \(p^e\mid ax\). For \(v=f=1,e=2\), the inclusion is zero into the full \(V_1\), the sharp length-one loss. For fixed \(f\), the image vanishes when \(e\ge f+v\), so a compatible tower of integral kernel elements gives no nonzero limiting element, although every finite \(K_e\) can remain nonzero.

In the [multiplication-wedge count](https://github.com/eliottcassidy2000/math/blob/7b9691a2288e78142e31d5470f8c024cd2426197/research/weil_wedge_zero_count_factoring_frieze_and_ph_20261215.md), the row marked by \(a\) reports \(\prod_p|K_{v_p(n)}|=\gcd(a,n)\). Losing the row indices and counting in one modulus does not individually recover the comparison maps. Changing the modulus to even powers, however, gives an exact scalar aggregate that recovers the prime factors of the *base modulus* by interpolation. This is a separate global recovery statement, not recovery of the marked kernel diagram or an admissible terminal packet of the released proof.