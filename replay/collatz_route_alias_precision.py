from collections import defaultdict
from itertools import combinations


def words(r, h):
    if r == 1:
        if h >= 1:
            yield (h,)
        return
    for a in range(1, h - r + 2):
        for tail in words(r - 1, h - a):
            yield (a,) + tail


def constant(w):
    c, d = 0, 1
    for a in w:
        c, d = (c << a) + d, 3 * d
    return c


counts = []
for t in range(2, 6):
    count = 0
    for k in range(1, t):
        for j in range(1, t - k + 1):
            for u in words(k, t):
                for v in words(k, t - j):
                    count += 1
                    assert (constant(u) - (constant(v) << j)) % (3 ** (k + 1))
    counts.append(count)
assert counts == [1, 4, 15, 56]

tested = 0
for r in range(2, 7):
    m = 3**r
    for h in range(r, r + 10):
        buckets = defaultdict(list)
        for w in words(r, h):
            buckets[constant(w) % m].append(w)
        for bucket in buckets.values():
            for w, z in combinations(bucket, 2):
                diff = (constant(w) - constant(z)) // m
                v2 = (diff & -diff).bit_length() - 1
                s = 0
                for a, b in zip(reversed(w), reversed(z)):
                    s += min(a, b)
                    if a != b:
                        break
                assert v2 == s <= h - 6
                tested += 1
assert tested == 9966
for h in range(7, 80):
    a = h - 6
    assert constant((1, 4, a+1)) - constant((3, 3, a)) == 27 << a
assert [(128*11 - constant(w))//27 for w in [(3,3,1), (1,4,2)]] == [51,49]
print(counts, tested, "checks passed")
