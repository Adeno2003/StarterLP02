# Final Review and Static Analysis

## Group sign-offs

Each group member should add their name, role, and a short note after completing their own final cross-review.

## ESLint results

| Command | Result |
| --- | --- |
| `npx eslint --version` | [v9.39.5](screenshots/eslint-version.png) |
| `npx eslint bankOfTheNorth.ts` | [4 errors, 0 warnings](screenshots/eslint-original.png) |
| `npx eslint fixBankOfTheNorth.ts` | [0 errors, 0 warnings](screenshots/eslint-corrected.png) |

The images show the captured output of the commands, including their exit codes.

- **What ESLint identified.** The unused account name, the deposit parameter assignment whose value was never read, the unused withdrawal amount, and the unused transfer result. All four came from the `@typescript-eslint/no-unused-vars` rule.
- **What the manual review identified.** The review traced the behavior beyond the lint messages. It found that deposits did not update the stored balance, withdrawals lacked an overdraft check, balance checks skipped the PIN, and transfers did not credit the recipient.
- **What ESLint found that the manual review missed.** No additional defects were reported by this configuration. ESLint provided exact positions and rule names for the four unused-value findings.

The corrected file also passed `npx tsc --noEmit --strict --target es2022 fixBankOfTheNorth.ts`. The application was not executed.
