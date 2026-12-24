# Commentary Review Component SDK

Bundle `index.js` with your static HTML, JavaScript and CSS, then publish the hosted renderer through the existing package renderer publication workflow. The package and exact renderer digest are referenced in a `commentary-component` fenced JSON declaration in a Review Guide or a Markdown Decision alternative.

```js
import { connectReviewComponent } from "./review-component-sdk.js";

const client = await connectReviewComponent();
const context = await client.readContext();
document.querySelector("h1").textContent = context.component;
document.querySelector("button").onclick = () => client.addContext();
```

The child can read only the declared summary, host title, exact revision and named resource IDs. It can request attaching the authored section or Decision alternative to the native conversation or opening the exact native package or host. The host rechecks authority for every operation. Human votes, approvals, evidence mutations, messages and arbitrary navigation remain owned by Commentary. The component has an accessible, native Markdown summary and runs in an opaque iframe with bounded, revocable access. Include the SDK inside the immutable hosted bundle; it has no network dependencies.

The SDK does not have a deployed registry version until the package is published. Use the local package or copy the module into the hosted bundle during development.
