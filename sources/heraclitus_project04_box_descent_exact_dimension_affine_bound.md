# Project 04: keep the remaining dimension and the affine box budget

The [reading edition update #1003](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/ff683960cf1963060ab6db9ee065ca4765deb9dc) maps the point-bound assembly. In the pinned original, [M44144:36](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M44144.lean#L35-L37) calls [M71097:7–21](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M71097.lean#L7-L21) to obtain [M33989's w835588](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M33989.lean#L94-L95). Its uniform multiplier is `(2a+2+(2a+2)mn+1+a)^(n+1)`, with `a=1+2c_n`. The induction spends this ambient worst-case cost even after the transcendence degree falls.

## Preserve the budget rather than enlarging it

Let the current transcendence degree be d>0, the current positive box parameter be x, and let c_d denote the bound provided by [w279451 at ambient cutoff d](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M30747.lean#L11-L48). In source notation c_d = 2^d ·3d ·2·w488808(d). Apply [w084595](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M30747.lean#L54-L80) with its cutoff n instantiated by d: it returns an intermediate field of degree e<d and an actual box parameter A_d(x)=(1+c_d)x+c_d. Keep this affine expression instead of replacing it by (1+2c_n)x. The original lower-dimensional hypothesis still applies (e<d≤original n). [M38482 w651658](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M38482.lean#L13-L35) gives either a positive witness at level at most
```
L_d(x) = 2 A_d(x)+2 = 2(c_d+1)(x+1)
```
or the next large-growth input at `m e L_d(x)+1`. For e=0 its proof forces the first alternative. For e≥1 the new parameter dominates A_d(x), so the box predicate can be enlarged by the same monotonicity used in M30747. The scalar tower and field hypotheses carry exactly as in [w310048](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M30747.lean#L82-L102). Degree zero cannot arrive as a simultaneous box/large-growth input, since applying w084595 to that input would produce a negative natural transcendence degree.

Define F_j(x)=m(j−1)L_j(x)+1 for j≥2, P_1=L_1, and P_j=P_(j−1)∘F_j. Then the witness level is ≤P_d(x). Proof: all F_j are increasing and dominate the identity, so P_j dominates P_(j−1). A jump to e∈[1,d−1] costs at most P_e(m e L_d(x)+1)≤P_(d−1)(F_d(x)). An immediate witness costs L_d(x)≤P_d(x); for d=1 the only destination is degree zero. Thus taking every intermediate degree gives the largest bound among the scalar recurrence branches. It does not claim that such a chain is realizable by fields.

In y=x+1 the transitions are y↦D_j y+2, D_j=2(c_j+1)m(j−1). Thus P_d is affine, and a uniform multiplicative specialization for positive x is:
```
C_new(n,m) = 4(c_1+1) · product_{j=2..n} (4(c_j+1)m(j−1)+1)   (n≥1).
```
Use C_new=0 when n=0, where the supplied box/large-growth input is impossible. Each factor is ≤ the old base by the explicit nondecreasing source growth constant and j≤n. This puts C_new below the old (n+1)-power and hence below the same E(100,n+m) ceiling through the old comparison. The bound in m has degree n−1 rather than n+1. The earlier existential consumer [M38482 w842031](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M38482.lean#L36-L59) has the same two branches with a generic box hypothesis: if retaining its uniform c instead of the explicit c_d, the very same induction goes through with c_d=c throughout. These are two uses of the same box interface, not two distinct geometric inputs.

## Replay (integer recurrence only)
```js
let checks=0;
const c=d=>BigInt(d*d+1), L=(d,x)=>2n*(c(d)+1n)*(x+1n);
for(let d=1;d<=10;d++) for(const m of [1n,2n,13n]) for(const mu of [1n,2n,17n]){
  const brute=(j,x)=>{
    let b=L(j,x);
    for(let e=1;e<j;e++){const v=brute(e,m*BigInt(e)*L(j,x)+1n);if(v>b)b=v;}
    return b;
  };
  let x=mu,C=4n*(c(1)+1n);
  for(let j=d;j>1;j--){x=m*BigInt(j-1)*L(j,x)+1n;C*=4n*(c(j)+1n)*m*BigInt(j-1)+1n;}
  if(L(1,x)!==brute(d,mu)||L(1,x)>C*mu)throw Error("budget");
  checks++;
}
if(checks!==90)throw Error("cases");
```

Source audit plus independent prose proof, not a fresh Lean build. It improves a numerical subroutine, not the published threshold for the entire assembly. It adds no Frobenius or comparison transport and does not recover the proposed absolute shtuka.
