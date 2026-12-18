# Each fifth exchange adds exactly one genuinely new address

The [49-board minimum-trade support exhaustion](https://github.com/eliottcassidy2000/abstract-structures/blob/d300cf8ca812a0a8ef6eb8aecfcc378d9a804b93/abstract-concepts/witt-nine-cube-minimum-trade-support-exhaustion.md) ensures that a fifth exchange goes outside the 72-word support. The exact strengthening is that every one of the 64 fifth-exchange boards keeps the insertion set of **one whole minimum trade** and adds exactly one word outside the support. Every new outside word occurs in exactly one fifth-exchange board. Each minimum trade has eight such extensions.

## Replay from the named eight trades

Let C be the 40-center parent and T_i=(D_i,I_i) the eight lists in [the named trade certificate](split-witt-nine-cube-eight-minimum-trades-gluing.md). Let V be the union of C and all I_i. For each i, inspect each x outside V. Its distance-two blocker set B(x) on C must be contained in D_i plus the one additional deletion. Test that property and every cross distance from x to I_i. Then test balance of odd and even removals. The following finite replay is complete *for this construction*. The published [64-board fifth-exchange census](https://github.com/eliottcassidy2000/math/blob/62fe28e98361233897c67d8194e916537bd45073/research/split-witt-nine-cube-flat-frontier-exchange-barrier.md) supplies the global count, so reaching all 64 proves exhaustion without a new large search.

```js
const C="0 7 19 2a 3f 55 5a 63 6d 70 8e 93 a1 b6 b8 c2 c9 dc e4 fb 10b 116 125 133 13c 141 14c 15f 166 179 184 19a 19d 1a2 1af 1c7 1d0 1e8 1f5 1fe".split(" ").map(x=>parseInt(x,16));
const T=[
 [[7,25,194,410],[21,199,409,466]],[[7,351,388,410],[4,87,346,400]],
 [[25,194,220,321],[157,206,265,451]],[[63,99,184,418],[60,111,354,424]],
 [[63,293,418,510],[45,255,417,490]],[[99,184,228,377],[102,180,312,371]],
 [[220,321,351,388],[94,140,256,331]],[[228,293,377,510],[165,246,305,507]]
];
function wt(x){let n=0;for(;x;x&=x-1)n++;return n}
const V=new Set(C.concat(T.flatMap(t=>t[1]))),seen=new Set();
for(const [D,I] of T){
 let count=0;
 for(let x=0;x<512;x++)if(!V.has(x)&&I.every(y=>wt(x^y)!==2)){
  const B=C.filter(y=>wt(x^y)===2&&!D.includes(y));
  if(B.length!==1 || wt(x)%2!==wt(B[0])%2)continue;
  if(seen.has(x))throw Error('repeated external word');
  seen.add(x);count++;
 }
 if(count!==8)throw Error(count);
}
if(seen.size!==64)throw Error(seen.size);
```

Here the additional deletion has the same parity as the new word because the base trade is parity-balanced. The distance-two exclusion suffices for legality; in a binary cube two distinct neighbors of one center would be at distance two, so the distance-one graph is automatically a matching. For example deleting 42 from the board given by the first minimum trade and inserting 2 produces the fifth-exchange witness with external address 2. No fifth exchange mixes partial insertion sets from different minimum trades.

This exact nearest-layer statement does not constrain all larger exchanges or prove global arithmetic gluing.
