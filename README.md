# Four Squares
[Try the probability garden](https://dhruvmx.github.io/four-squares-lab/)

For Aa × Aa, four independent draws average one aa. Exactly one occurs with probability 27/64. Change the tray size and compare the distribution with the expected count.

Open index.html locally. JavaScript propagates probability mass by adding one independent draw at a time. Run `node test.js` to check normalization, expected value and zero-count probability in 360 cases.

Source for the Punnett square model: [OpenStax Biology 2e, section 12.2](https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits). Illustrative symbols only, no genetic dataset. Created for GenomeX. OpenAI Codex generated the idea, code, tests and documentation and performed verification.

## Browser comparison

![Initial case](before.jpg)

![Alternative case](after.jpg)
