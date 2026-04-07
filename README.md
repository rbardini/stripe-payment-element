# `<stripe-payment-element>`

[![npm package version](https://img.shields.io/npm/v/stripe-payment-element)](https://www.npmjs.com/package/stripe-payment-element)
[![Build status](https://img.shields.io/github/actions/workflow/status/rbardini/stripe-payment-element/main.yml)](https://github.com/rbardini/stripe-payment-element/actions)

💳 A web component to accept payments using Stripe's [Payment Element](https://docs.stripe.com/payments/payment-element).

```html
<stripe-payment-element
  publishable-key="your_publishable_key"
  mode="payment"
  amount="100"
  currency="usd"
></stripe-payment-element>
```

> [!IMPORTANT]
> [Stripe.js](https://docs.stripe.com/js) is automatically loaded via [esm.sh](https://esm.sh/) if the global `Stripe` function is undefined, see [Options](#options).

[View demo →](https://stripe-payment-element.rbrd.in)

## Installation

### Via package manager

```console
npm install stripe-payment-element
```

```js
import 'stripe-payment-element/register'
```

### Via `<script>` tag

Download the latest release from npm:

```console
npm pack stripe-payment-element
```

Then unpack it into your project and:

```html
<!-- host yourself -->
<script type="module" src="register.js"></script>
```

Or embed from a third-party CDN (not recommended for production use):

```html
<!-- esm.sh CDN -->
<script type="module" src="https://esm.sh/stripe-payment-element/register"></script>
```

```html
<!-- UNPKG CDN -->
<script type="module" src="https://www.unpkg.com/stripe-payment-element/register"></script>
```

> [!TIP]
> Specify a fully resolved package version number to avoid redirects and breaking changes.

## Options

| Property                      | Attribute                        |   Type   | Required | Description                                                  |
| ----------------------------- | -------------------------------- | :------: | :------: | ------------------------------------------------------------ |
| `stripeJsVersion`             | `stripe-js-version`              |  string  |          | Stripe.js version to load if not present. Defaults to `9`.   |
| `advancedFraudSignals`        | `advanced-fraud-signals`         | boolean  |          | See [Advanced fraud detection][ref-advanced-fraud-signals]   |
| `publishableKey`              | `publishable-key`                |  string  |    ✓     | See [Stripe.js reference][ref-publishable-key]               |
| `stripeAccount`               | `stripe-account`                 |  string  |          | See [Stripe.js reference][ref-stripe-account]                |
| `apiVersion`                  | `api-version`                    |  string  |          | See [Stripe.js reference][ref-api-version]                   |
| `locale`                      | `locale`                         |  string  |          | See [Stripe.js reference][ref-locale]                        |
| `betas`                       | `betas`                          | string[] |          | See [Stripe.js documentation][ref-betas]                     |
| `developerTools`              | `developer-tools`                |  object  |          | See [Stripe.js reference][ref-developer-tools]               |
| `fonts`                       | `fonts`                          | object[] |          | See [Stripe.js reference][ref-fonts]                         |
| `loader`                      | `loader`                         |  string  |          | See [Stripe.js reference][ref-loader]                        |
| `customerOptions`             | `customer-options`               |  object  |          | See [Stripe.js documentation][ref-customer-options]          |
| `customerSessionClientSecret` | `customer-session-client-secret` |  string  |          | See [Stripe.js reference][ref-custom-session-client-secret]  |
| `customPaymentMethods`        | `custom-payment-methods`         | object[] |          | See [Stripe.js reference][ref-custom-payment-methods]        |
| `syncAddressCheckbox`         | `sync-address-checkbox`          |  string  |          | See [Stripe.js reference][ref-sync-address-checkbox]         |
| `paymentMethodCreation`       | `payment-method-creation`        |  string  |          | See [Stripe.js reference][ref-payment-method-creation]       |
| `disableAnimations`           | `disable-animations`             | boolean  |          | See [Elements Appearance API][ref-disable-animations]        |
| `theme`                       | `theme`                          |  string  |          | See [Elements Appearance API][ref-theme]                     |
| `variables`                   | `variables`                      |  object  |          | See [Elements Appearance API][ref-variables]                 |
| `rules`                       | `rules`                          |  object  |          | See [Elements Appearance API][ref-rules]                     |
| `labels`                      | `labels`                         |  string  |          | See [Elements Appearance API][ref-labels]                    |
| `inputs`                      | `inputs`                         |  string  |          | See [Elements Appearance API][ref-inputs]                    |
| `mode`                        | `mode`                           |  string  |   ✓\*    | See [Stripe.js reference][ref-mode]                          |
| `amount`                      | `amount`                         |  number  |   ✓\*    | See [Stripe.js reference][ref-amount]                        |
| `currency`                    | `currency`                       |  string  |   ✓\*    | See [Stripe.js reference][ref-currency]                      |
| `setupFutureUsage`            | `setup-future-usage`             |  string  |          | See [Stripe.js reference][ref-setup-future-usage]            |
| `captureMethod`               | `capture-method`                 |  string  |          | See [Stripe.js reference][ref-capture-method]                |
| `onBehalfOf`                  | `on-behalf-of`                   |  string  |          | See [Stripe.js reference][ref-on-behalf-of]                  |
| `paymentMethodTypes`          | `payment-method-types`           | string[] |          | See [Stripe.js reference][ref-payment-method-types]          |
| `excludedPaymentMethodTypes`  | `excluded-payment-method-types`  | string[] |          | See [Stripe.js reference][ref-excluded-payment-method-types] |
| `allowedPaymentMethodTypes`   | `allowed-payment-method-types`   | string[] |          | See [Stripe.js reference][ref-allowed-payment-method-types]  |
| `paymentMethodConfiguration`  | `payment-method-configuration`   |  string  |          | See [Stripe.js reference][ref-payment-method-configuration]  |
| `paymentMethodOptions`        | `payment-method-options`         |  object  |          | See [Stripe.js reference][ref-payment-method-options]        |
| `clientSecret`                | `client-secret`                  |  string  |   ✓\*    | See [Stripe.js reference][ref-client-secret]                 |
| `externalPaymentMethodTypes`  | `external-payment-method-types`  | string[] |          | See [Stripe.js reference][ref-external-payment-method-types] |
| `defaultValues`               | `default-values`                 |  object  |          | See [Stripe.js reference][ref-default-values]                |
| `business`                    | `business`                       |  object  |          | See [Stripe.js reference][ref-business]                      |
| `paymentMethodOrder`          | `payment-method-order`           | string[] |          | See [Stripe.js reference][ref-payment-method-order]          |
| `fields`                      | `fields`                         |  object  |          | See [Stripe.js reference][ref-fields]                        |
| `readOnly`                    | `read-only`                      | boolean  |          | See [Stripe.js reference][ref-read-only]                     |
| `terms`                       | `terms`                          |  object  |          | See [Stripe.js reference][ref-terms]                         |
| `wallets`                     | `wallets`                        |  object  |          | See [Stripe.js reference][ref-wallets]                       |
| `layout`                      | `layout`                         |  string  |          | See [Stripe.js reference][ref-layout]                        |
| `applePay`                    | `apple-pay`                      |  object  |          | See [Stripe.js reference][ref-apple-pay]                     |

<sup>\* conditionally required</sup>

## Events

| Event                      | Description                                                               |
| -------------------------- | ------------------------------------------------------------------------- |
| `change`                   | Fired when the element's value changes.                                   |
| `ready`                    | Fired when the element is fully rendered.                                 |
| `focus`                    | Fired when the element gains focus.                                       |
| `blur`                     | Fired when the element loses focus.                                       |
| `escape`                   | Fired when the <kbd>Esc</kbd> key is pressed within the element.          |
| `loaderror`                | Fired when the element fails to load.                                     |
| `loaderstart`              | Fired when the loader UI is mounted to the DOM and ready to be displayed. |
| `carddetailschange`        | Fired when the details of a selected card payment method changes.         |
| `savedpaymentmethodupdate` | Fired when a saved payment method is updated.                             |
| `savedpaymentmethodremove` | Fired when a saved payment method is removed.                             |

[ref-advanced-fraud-signals]: https://docs.stripe.com/disputes/prevention/advanced-fraud-detection#disabling-advanced-fraud-detection
[ref-publishable-key]: https://docs.stripe.com/js/initializing#init_stripe_js-publishableKey
[ref-stripe-account]: https://docs.stripe.com/js/initializing#init_stripe_js-options-stripeAccount
[ref-api-version]: https://docs.stripe.com/js/initializing#init_stripe_js-options-apiVersion
[ref-locale]: https://docs.stripe.com/js/initializing#init_stripe_js-options-locale
[ref-betas]: https://github.com/stripe/stripe-js/blob/v9.0.0/types/stripe-js/stripe.d.ts#L1443-L1449
[ref-developer-tools]: https://docs.stripe.com/js/initializing#init_stripe_js-options-developerTools
[ref-fonts]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements-options-fonts
[ref-loader]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements-options-loader
[ref-customer-options]: https://github.com/stripe/stripe-js/blob/v9.0.0/types/stripe-js/elements-group.d.ts#L693-L700
[ref-custom-session-client-secret]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements-options-customerSessionClientSecret
[ref-custom-payment-methods]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements-options-customPaymentMethods
[ref-sync-address-checkbox]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements-options-syncAddressCheckbox
[ref-payment-method-creation]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements-options-paymentMethodCreation
[ref-disable-animations]: https://docs.stripe.com/elements/appearance-api#others
[ref-theme]: https://docs.stripe.com/elements/appearance-api#theme
[ref-variables]: https://docs.stripe.com/elements/appearance-api#variables
[ref-rules]: https://docs.stripe.com/elements/appearance-api#rules
[ref-labels]: https://docs.stripe.com/elements/appearance-api#labels
[ref-inputs]: https://docs.stripe.com/elements/appearance-api#inputs
[ref-mode]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements_no_intent-options-mode
[ref-currency]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements_no_intent-options-currency
[ref-amount]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements_no_intent-options-amount
[ref-setup-future-usage]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements_no_intent-options-setupFutureUsage
[ref-capture-method]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements_no_intent-options-captureMethod
[ref-on-behalf-of]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements_no_intent-options-onBehalfOf
[ref-payment-method-types]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements_no_intent-options-paymentMethodTypes
[ref-excluded-payment-method-types]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements_no_intent-options-excludedPaymentMethodTypes
[ref-allowed-payment-method-types]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements_no_intent-options-allowedPaymentMethodTypes
[ref-payment-method-configuration]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements_no_intent-options-paymentMethodConfiguration
[ref-payment-method-options]: https://docs.stripe.com/js/elements_object/create_without_intent#stripe_elements_no_intent-options-paymentMethodOptions
[ref-client-secret]: https://docs.stripe.com/js/elements_object/create#stripe_elements-options-clientSecret
[ref-external-payment-method-types]: https://docs.stripe.com/js#stripe_elements-options-externalPaymentMethodTypes%20(deprecated)
[ref-default-values]: https://docs.stripe.com/js/elements_object/create_payment_element#payment_element_create-options-defaultValues
[ref-business]: https://docs.stripe.com/js/elements_object/create_payment_element#payment_element_create-options-business
[ref-payment-method-order]: https://docs.stripe.com/js/elements_object/create_payment_element#payment_element_create-options-paymentMethodOrder
[ref-fields]: https://docs.stripe.com/js/elements_object/create_payment_element#payment_element_create-options-fields
[ref-read-only]: https://docs.stripe.com/js/elements_object/create_payment_element#payment_element_create-options-readOnly
[ref-terms]: https://docs.stripe.com/js/elements_object/create_payment_element#payment_element_create-options-terms
[ref-wallets]: https://docs.stripe.com/js/elements_object/create_payment_element#payment_element_create-options-wallets
[ref-layout]: https://docs.stripe.com/js/elements_object/create_payment_element#payment_element_create-options-layout
[ref-apple-pay]: https://docs.stripe.com/js/elements_object/create_payment_element#payment_element_create-options-applePay
