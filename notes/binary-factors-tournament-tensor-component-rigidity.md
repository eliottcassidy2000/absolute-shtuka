# What the zero pattern retains when a tournament tensor has binary factors

The [zero-mark reconstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3e18fd0dd829e25f9981c545aaee3e15882ad920/notes/hardy_tournament_tensor_factor_rigidity_chowla_deninger_20261215.md) recovers each direction if all factors have size at least three. A binary factor breaks that global conclusion. Here is the exact residual symmetry, including when two indistinguishable support components have *different* sign types. This tests information in a finite marked tensor; it neither identifies the kernel in [Chowla's same-time projection](https://github.com/Vlado-V/ordinary-chowla/blob/eb022d3b81880c295389e55757edebb56e03eb8d/Chowla/Direct/Fiber.lean#L33-L105) nor asserts arithmetic descent.

Take k≥1 two-point factors, each labeled so 0→1, and any number of factors of size ≥3. On X, the product of these latter alphabets, put A(x,y) equal to the product of their signed tournament edges, zero when any coordinate coincides. For the empty product take X to be one point and A=1. Let G be the Hamming coordinate group on X (equal-sized coordinate permutations and independent symbol permutations). Let G₊ and G₋ denote the elements preserving A or negating A, respectively. G₋ can be empty; if nonempty it has the same size as G₊. A tensor with an even total number of factors is symmetric, not a tournament; in all cases keep its zero entries as genuine marks.

## The component theorem

The zero pattern has exactly N=2^(k−1) components, one for each complementary binary pair {b,b̄}. Each is a bipartite double cover on two copies of X, with cross adjacency if all the nonbinary coordinates differ. There are no edges between components. A component is connected: with nonbinary coordinates present any two points on a shore have a common neighbor, since each alphabet has at least three symbols, and every vertex has a neighbor. With no such coordinates it is simply an edge.

A zero-pattern isomorphism has three independent choices: permute the components; in each chosen component either keep or exchange its two shores; and apply one Hamming map g∈G to **both** shores. Indeed a connected bipartite graph makes its shores intrinsic up to exchange. On one shore the maximum common-neighbor intersections recover Hamming neighbors as in the size-≥3 result, using the opposite shore for the reads. Once the Hamming map on that first shore is fixed, the map on the other is forced because opposite vertices have distinct neighborhoods. The same Hamming map is one valid extension, and hence the only one. Thus the support reconstructs the nonbinary factor geometry inside each component and identifies common coordinates between its two shores. It does not align those coordinates between different components or recover the individual binary axes. The support symmetry order is (2|G|)^N·N!.

## Signs and the odd/even split

Orient each pair by choosing a first shore with binary word b and write ε=(-1)^popcount(b). A forward cross edge in that component has sign εA(x,y); a backwards cross edge has sign (-1)^k εA(x,y), with x,y still its ordered nonbinary arguments. For a proposed component map with shore swap s∈{0,1}, sign preservation is equivalent to
```
A(gx,gy) = (ε_source / ε_target) · (−1)^(k s) · A(x,y).
```
The sign on the right is global on the component. It can be checked by the ordinary independent factor sign-ratio test on the nonbinary factors. Thus:
- **Odd k.** All components have the same signed type; each g∈G₊∪G₋ forces one shore choice. The signed order is (|G₊∪G₋|)^N·N!.
- **Even k, G₋ nonempty.** All components again have the same signed type. For any component map the prescribed sign chooses a coset of G₊, and either shore choice works. The signed order is (2|G₊|)^N·N!.
- **Even k, G₋ empty.** Half the components are intrinsically positive type and half negative, since complement does not change parity of b. Only same-type permutations survive. The signed order is (2|G₊|)^N·((N/2)!)².

For example, two binary factors and one directed triangle give 288 support automorphisms and 72 signed automorphisms. Replace the triangle by a four-point tournament consisting of a directed triangle with a new sink: the two components have identical support but different signed type, because the factor is not self-converse. There are 4,608 support and 36 signed automorphisms. In the all-binary odd case there is no further mark tying the independent directed edges together: every permutation of those edges survives.

## Exhaustive component replay

Enumerate independent shore permutations and both swap choices, including proposals that do not respect common coordinates. The replay verifies the numbers of maps of one signed component into either type; independently permuting identical components then gives the displayed orders.

```js
function perms(n){
 if(!n)return [[]];return perms(n-1).flatMap(x=>Array.from({length:n},(_,j)=>[...x.slice(0,j),n-1,...x.slice(j)]));
}
const cyc=(x,y)=>x===y?0:(y-x+3)%3===1?1:-1;
const sink=(x,y)=>x===y?0:x===3?-1:y===3?1:cyc(x,y);
function iso(n,S,k,A,B){
 let support=0,signed=0;
 for(let sw=0;sw<2;sw++)for(const p of perms(n))for(const q of perms(n)){
   let ok=true,sig=true;
   for(let x=0;x<n;x++)for(let y=0;y<n;y++){
     const s=A*S(x,y),t=B*((sw&&k%2)?-1:1)*S(p[x],q[y]);
     if(Boolean(s)!==Boolean(t))ok=false;
     if(s!==t)sig=false;
   }
   support+=ok;signed+=sig;
 }
 return [support,signed].join();
}
for(const [n,S,k,A,B,want]of [
 [1,()=>1,3,1,-1,"2,1"],
 [3,cyc,2,1,1,"12,6"],[3,cyc,2,1,-1,"12,6"],
 [3,cyc,3,1,-1,"12,6"],
 [4,sink,2,1,1,"48,6"],[4,sink,2,1,-1,"48,0"]
])if(iso(n,S,k,A,B)!==want)throw Error([n,k,A,B]);
```
