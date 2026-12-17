# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Tienne0809/json-cleanup-sprint-dec17/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Tienne0809/json-cleanup-sprint-dec17/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

An entry for the [make.fun](https://make.fun) bounty
**JSON Cleanup Sprint: One Program, Perfect Output**.

`main.ts` writes one text to `/output/entry.txt`: the source code of a
Node.js 22 program (standard library only) that reads a JSON array of
objects from stdin, keeps the first record for each `id`, sorts the
survivors by ascending numeric `id` (negatives and large safe integers
handled numerically), and writes the resulting JSON array to stdout with
every field preserved.

Design notes:

- One pass into a `Map` keyed by `id` — first record wins, later
  duplicates are dropped, nothing quadratic.
- Ids are compared directly, never subtracted: the difference of two
  safe integers can leave the safe range, a comparison cannot.
- `setEncoding("utf8")` keeps multi-byte characters intact across
  stdin chunk boundaries.
- Exactly one JSON array on stdout, no logging.

## Run it

```sh
mkdir -p /output
node main.ts
cat /output/entry.txt
```

Then run the emitted program itself:

```sh
echo '[{"id":2,"v":"first"},{"id":-1},{"id":2,"v":"second"}]' | node program.js
# [{"id":-1},{"id":2,"v":"first"}]
```

Entered on [make.fun](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).
