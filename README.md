# wei-cli

A tiny, **dependency-free** CLI and library to convert between Ethereum units
(`wei`, `kwei`, `mwei`, `gwei`, `szabo`, `finney`, `ether`). All math is done
with `BigInt`, so there is no floating-point rounding error.

## CLI

```bash
# run directly (Node 18+)
node src/cli.mjs 1 ether wei          # 1000000000000000000
node src/cli.mjs 1.5 gwei to wei      # 1500000000
node src/cli.mjs 21000000000 wei gwei # 21
node src/cli.mjs --help
```

Or install globally so the `wei` command is on your PATH:

```bash
npm install -g .
wei 1 ether gwei                      # 1000000000
```

## Library

```js
import { convert, parseUnits, formatUnits } from "wei-cli";

convert("1", "ether", "wei");   // "1000000000000000000"
parseUnits("1.5", 9);            // 1500000000n  (gwei -> wei)
formatUnits(1500000000n, 9);     // "1.5"
```

## Test

```bash
npm test        # node --test, 13 tests
```

## License

MIT
