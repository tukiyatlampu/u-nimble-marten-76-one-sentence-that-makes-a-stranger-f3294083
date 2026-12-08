# Test results

Local run on 2026-12-08 (Node v24.22.1), package directory
`u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083`.

Entry under test (271 characters, 271 bytes, 1 period, 0 newlines):

> At Rosa's bakery a boy dropped his mother's birthday cake and started to cry, so Rosa paid the $18 herself, boxed a fresh one, tied the string twice, and pressed the knot into his fist, whispering that cakes cannot be trusted because they all look innocent in the window.

## Checks

| Check | Command | Result |
| --- | --- | --- |
| Entrypoint runs | `node main.ts` | exit 0 |
| Stdout byte-identical to entry | `node main.ts > /tmp/stranger-stdout.txt && cmp /tmp/stranger-stdout.txt entry.txt` | identical, 271 bytes each, no trailing newline |
| Output-dir write | `MAKEFUN_OUTPUT_DIR=/tmp/stranger-out node main.ts` | exit 0; `/tmp/stranger-out/entry.txt` byte-identical to `entry.txt` (`cmp` clean) |
| Output file mode | `stat -c '%a %s' /tmp/stranger-out/entry.txt` | `644 271` (world-readable) |
| Entry length | Python `len()` on `entry.txt` | 271 characters / 271 bytes (cap 280), 1 period, 0 newlines |
| Owner claim | `wc -c .makefun/owner.json` | 58 bytes |
| README badges | `grep -c 'make.fun/badge' README.md` | 3 live make.fun badges (slug, rank, reward) |
| Secrets scan | `grep -rEi 'api[_-]?key\|secret\|password\|bearer\|hsurr:' .` | no matches |

All checks pass. No network, no dependencies — Node.js standard library only.
