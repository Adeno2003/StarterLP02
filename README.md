# Learning Practice 2 — Static Testing

The [original TypeScript file](bankOfTheNorth.ts) is preserved for comparison. See the [issue log](issue_log.md) for the manual review and the [review and ESLint results](check.md) for verification.

Install the project dependencies with `npm ci`. Run ESLint on each file separately:

```sh
npx eslint bankOfTheNorth.ts
npx eslint fixBankOfTheNorth.ts
```

The corrected example treats amounts as integer cents. It interprets the starter balance as 15,983 cents and adds a sample recipient named Sam so transfers can be represented. Invalid actions throw an error before changes are saved.
