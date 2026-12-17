# Repairing a binary time bank after availability losses: exact read cost

The [availability threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7b91d1dd9931b1c6c10959a064b9d1bb86dafcb/sources/hardy-project03-binary-optimal-bank-adversarial-time-availability.md) decides whether a 2d-read optimum survives. When it does not, the [all-extra-digit distance formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20a12afd381963283f2f9c56271a9127f161a22b/sources/project03-binary-three-root-all-extra-precision-time-classes.md) gives an exact repair budget at any nonuniform capacities, with no search over named times. Here d=2e+h+1>=2 and the number of extra precision bits is at least one.

Write S_E(a)=sum_j min(C_Ej,a) for the surviving even capacities truncated at a, and S_O(b) likewise. For a,b>=1 set N(a,b)=max(2d,d+a+b). The exact minimum bank size is
```
min N(a,b), over pairs with S_E(a)>=d, S_O(b)>=d, and S_E(a)+S_O(b)>=N(a,b).
```
An empty feasible set means no bank works. Indeed any chosen bank with even and odd totals E,O and actual largest class counts a,b has distance min(E,O,E+O-a-b), proving necessity. Conversely take at least d times on each side and a total N(a,b); the two truncated capacities suffice, and any selection respecting the caps has distance at least d. The argument also constructs a bank by filling available class slots independently.

### Asymmetric availability and the exact repair jump

A nonuniform deletion price for forcing the even or odd maximum-occupancy cap to exceed A is also explicit. Start from class capacities C_j. Let X=max(0,sum_j min(C_j,A)-d+1) be the required loss in truncated capacity. Delete first from the classes with C_j<=A, which cost one physical deletion per unit of truncated loss. If total capacity there is insufficient, finish the remaining loss among the larger classes in increasing order of C_j, exhausting each truncated class of capacity A before opening the next. A large class touched at all charges C_j-A setup plus one per unit of truncated loss. The large classes have equal relief capacity, so charging the cheapest setups is optimal. This extends the uniform deletion price without assuming equal class populations; the case A=0 is immediate because the truncated capacity is already zero.

For four classes per parity, four available times per class and d=4, the exact worst-case repaired bank size after at most D unavailable times is
```
D <= 11 : 8
D = 12  : 10
D >= 13 : impossible in the worst case.
```
At D=12 there are **exactly eight** deletion patterns that force repair. The only cheapest way to break an eight-read bank is to wipe three entire classes in one parity, leaving the other parity intact. To check this from the threshold formula, the costs of enforcing minimal cap >=2, >=3 and >=4 are 4,11,12 on one side. The mixed obstruction 2+3 would cost at least 15; the 1+4 obstruction at cost 12 makes the truncated capacity at 3 fall from 12 to at most 3, which means exactly one populated class remains at total 4. This if-and-only-if gives two parities times four class choices. For such a survivor profile take a=4. With four or five reads on the intact side the max occupancy there is at least 1 or 2 respectively; neither total 8 nor total 9 attains distance four. Six reads of max occupancy two do, giving 10. Thirteen removals can leave only three times in one parity, so no larger bank can help.

More generally, if one parity is down to exactly d times in a single class and the opposite parity has m>=2 full uniform classes of size L, the cheapest opposite count is ceil(md/(m-1)), provided it does not exceed mL. In fact it must satisfy n-ceil(n/m)>=d, and balanced filling attains equality in the largest-class bound. The extra budget is ceil(d/(m-1)). This is about preselection availability, not postselection flagged erasure feedback; compare the [marked bank repair atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/erasure-location-feedback-repairs-a-marked-bank.md).
