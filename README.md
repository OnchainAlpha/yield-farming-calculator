# Yield Farming Calculator with Harvest Costs

**[Try the live demo →](https://onchainalpha.github.io/yield-farming-calculator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare four ways to reinvest a year of hypothetical rewards. A smaller gap between harvests compounds more often, but each harvest carries a cost.

[Explore Bureau Labs ↗](https://labs.onchainbureau.com/) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![Annual through daily harvest schedules compared after one dollar per harvest](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20yield-farming-calculator) to request access. Mention `yield-farming-calculator` and the scenario you want to explore.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/yield-farming-calculator/archive/refs/heads/main.zip), unzip it and open `index.html`. The app runs offline without a wallet, login or API key.

Start with $10,000, a 12% reward APR and $1 paid separately for each harvest. An annual harvest earns $1,200 gross, leaving $1,199 after the cost. The monthly schedule earns about $1,268.25 gross and leaves $1,256.25.

Set the cost to zero to isolate the compounding effect. Then shrink the deposit to $100 and raise the cost to $10. Each bar starts at zero and shows the magnitude of the gain or loss. Orange bars identify losses.

## What gets reinvested

The year is split into 1, 12, 52 or 365 equal periods. For a schedule of `n` harvests the model uses

- Gross reward = principal × ((1 + APR / 100 / n)ⁿ − 1)
- Total cost = n × cost per harvest
- Net reward = gross reward − total cost

Each harvest includes the final claim. The transaction costs come from a separate balance, so they do not reduce the amount reinvested. Ties favor the schedule with fewer harvests. The comparison excludes skipping the farm altogether.

```js
const { harvestSchedules } = require("./model.js");
const [annual, monthly] = harvestSchedules(10000, 12, 1);
console.log(annual.net.toFixed(2), monthly.net.toFixed(2)); // 1199.00 1256.25
```

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

The reward rate and token price stay fixed. All rewards are reinvested, with harvest costs paid separately. The model omits changing rates and liquidity risks. Orange bars show losses by magnitude. The model uses fictional inputs for education only. It gives no financial advice and never connects to a wallet or executes a transaction.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) or [explore Onchain Bureau’s tools](https://onchainbureau.com/). Explore [Wirebrain](https://wirebrain.onchainbureau.com/) for campaign planning.
