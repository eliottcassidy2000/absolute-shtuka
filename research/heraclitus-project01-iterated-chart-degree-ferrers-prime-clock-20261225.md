# M26042 w323504: an exact relative degree clock with Ferrers defects

Actual source [M26042 L1451–1650](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L1451-L1650); reading edition main rechecked unchanged ebfb7833ed6b1d16a628033b1788a0b22f8dde2b. Next L1651. This is a deobfuscated algebraic model and proof, not standalone Lean compilation or the missing global absolute shtuka.

w389632 compares named transcendence ranks under inclusion and integrality. w769237 specializes monic integral equations for secondary coordinates. w323504 proves a multiplicative chart-degree identity under the pole-scaling map S.v987712: relative extension index times target v201174 equals S.d^m times source v201174, where m is the relative transcendence rank. It invokes integrality, a linear coordinate choice with equal pole envelope at all valuations, w620601 at weights one and S.d, then the tower law. w553646 bounds every linear-chart index by v201174. w781681 in the generic case uses equality of evaluation kernels to cancel the two positive chart degrees and obtain index d^n. w576283 and w038469 give the descending adjoin tower under iteration; w539854 preserves the relation condition. w074195 begins the relative rank invariance proof. The source does not assert constant d^m for every relative base.

## Exact aligned Kummer model
Let k be any field, t_1,...,t_n independent, d≥2 an integer; fix 0≤r≤n and s_1,...,s_r positive integers. Put Ψ=k(t_1^s1,...,t_r^sr) and y_j=(t_i^(d^j)) for j≥0. This is an elementary model of the relative-degree identity (all n coordinates primary, monomial map z_i↦z_i^d), not a claim of recovering the entire source object. Its maximum linear-chart degree over Ψ is exactly
    V_j=∏_(i≤r) s_i/gcd(s_i,d^j),
and relative rank m=n−r. Indeed the ambient field E_j=Ψ(y_j) is C_j(u_{r+1},...,u_n), C_j=k(t_i^gcd(s_i,d^j):i≤r), u_i=t_i^(d^j). Bezout in the exponents proves this equality. Monomials indexed by the residue boxes give the extension degree [C_j:Ψ]=V_j; the same proof works in positive characteristic, counting inseparable degree. For m linear coordinate combinations of y_j, their free-variable coefficient matrix must have full rank m for a finite relative field extension, because otherwise they generate transcendence degree <m over the algebraic field C_j. When full rank, their values are algebraically independent over C_j, and adjoining C_j to their field recovers exactly E_j by the invertible affine substitution. Hence the finite chart degree is V_j for every full-rank choice. Taking the free coordinates attains it; nonfinite choices do not increase the finite degree.

The actual extension index is
    I_j=[E_j:E_(j+1)]=d^m∏_(i≤r) gcd(s_i,d^(j+1))/gcd(s_i,d^j).
Therefore I_j V_(j+1)=d^m V_j, precisely the form of w323504. The extra height sits in the algebraic chart, and is transferred into the degree of the shrinking field; rank m alone does not encode it.

For any prime p put e_p=v_p(d), a_i=v_p(s_i). The exact remaining Ferrers mass is
    v_p(V_j)=Σ_i max(a_i−j e_p,0).
The prime mass moved in one step is Σ_i min(e_p,max(a_i−j e_p,0)). If e_p=1, those successive differences are the column lengths of the Ferrers partition of the unordered valuations a_i; hence a prime-by-prime collection of d=p readouts recovers every **marginal** valuation multiset (zeros supplied by r), not joint coordinate marks. In general e_p>1 groups adjacent columns into bands.

Even allowing every integer d and every depth j, the numerical degree clocks cannot recover the correspondence of prime columns to a coordinate. E.g. n=3,r=2 and s=(2,3) versus (1,6) have identical clocks for ALL d,j (same prime marginal multisets), same rank m=1, and same total initial chart degree six. But in the first base t_1 is not present and in the second t_1 is present; the two named subfields in k(t_1,t_2,t_3) differ. At every d prime and even in characteristic dividing d, the degree calculation alone has lost this mark. For a fixed e_p>1, even one-prime marginal recoverability fails: with d=p², the pairs a=(1,3) and (2,2) are distinct clocks (remaining sums at j=1:1 versus0), whereas a=(0,2) versus (1,1) give the same clock at all j. This is a finite-width band collision, separate from cross-prime column assignment.

Example d=6, s=(12,18), m=1: V=(216,6,1,1,...); I=(216,36,6,6,...). (At j=1 gcds 6,6 so V_1=6; at j=2 both full.) The excess cannot be ignored at an intermediate step even though the eventual generic multiplier is d.

Integer identity replay: 34,375 exact checks for d=2..12, s_1,s_2=1..25, j=0..4:
```js
let gcd=(a,b)=>b?gcd(b,a%b):a,checks=0;
for(let d=2;d<=12;d++)for(let s1=1;s1<=25;s1++)for(let s2=1;s2<=25;s2++)for(let j=0;j<5;j++){
 let x=BigInt(d)**BigInt(j),y=x*BigInt(d),ss=[BigInt(s1),BigInt(s2)],G=x=>ss.reduce((a,s)=>a*gcd(s,x),1n);
 let V=ss[0]*ss[1]/G(x),Vp=ss[0]*ss[1]/G(y),I=BigInt(d)*G(y)/G(x);
 if(I*Vp!==BigInt(d)*V)throw Error("identity");checks++
}
if(checks!==34375)throw Error("check count");
```
Three connections: Hadamard's [Ferrers prime-depth repair](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/hadamard-ferrers-rank-repair-jordan-smith-prime-depth.md) distinguishes ranks by depth from a scalar rank; Gauss's [antipodal face Smith law](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/gauss-simplex-kummer-all-rank-character-kernel-antipodal-face-smith.md) recovers integral local elementary divisors, not arbitrary Galois marks; [prime-power projective Kummer tree](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/kummer-prime-power-gaussian-projective-tree.md) preserves shared prefix directions lost in separate marginal tests. These are local model comparisons only.
