# forkcast-demo-shop

A small checkout library for an online shop in Lagos: carts, coupons, 7.5% VAT, bill splitting and same-day delivery cut-offs. Amounts are in naira.

It is the demo repository for [Forkcast](https://github.com/nwabu001/forkcast), so it ships with three real bugs, each with a failing test and an issue:

1. Coupons are taken off after VAT, so customers pay VAT on money they never spend.
2. Splitting a bill loses or gains a kobo (₦100 split three ways comes to ₦99.99).
3. The same-day delivery cut-off uses the server's clock, not Lagos time.

```sh
npm test
```
