import { ReactiveElement } from './lib/base.js'
import { LightDOMBridgeController } from './lib/controllers.js'

// https://github.com/stripe/stripe-js/blob/v9.0.0/types/pure.d.ts#L3-L5
const loadParamsProps = {
  advancedFraudSignals: { converter: Boolean },
}
// https://github.com/stripe/stripe-js/blob/v9.0.0/types/stripe-js/stripe.d.ts#L1406-L1418
const stripeConstructorProps = {
  publishableKey: {},
}
// https://github.com/stripe/stripe-js/blob/v9.0.0/types/stripe-js/stripe.d.ts#L1420-L1459
const stripeConstructorOptionsProps = {
  stripeAccount: {},
  apiVersion: {},
  locale: {},
  betas: { converter: JSON.parse },
  developerTools: { converter: JSON.parse },
}
// https://github.com/stripe/stripe-js/blob/v9.0.0/types/stripe-js/elements-group.d.ts#L665-L729
const baseStripeElementsOptionsProps = {
  fonts: { converter: JSON.parse },
  // `locale` already in `stripeConstructorOptionsProps`
  // `appearance` flattened to `baseStripeElementsOptionsAppearanceProps`
  loader: {},
  customerOptions: { coverter: JSON.parse },
  customerSessionClientSecret: {},
  customPaymentMethods: { converter: JSON.parse },
  syncAddressCheckbox: {},
  paymentMethodCreation: {},
}
// https://github.com/stripe/stripe-js/blob/v9.0.0/types/stripe-js/elements-group.d.ts#L1089-L1265
const baseStripeElementsOptionsAppearanceProps = {
  disableAnimations: { converter: Boolean },
  theme: {},
  variables: { converter: JSON.parse },
  rules: { converter: JSON.parse },
  labels: {},
  inputs: {},
}
// https://github.com/stripe/stripe-js/blob/v9.0.0/types/stripe-js/elements-group.d.ts#L754-L903
const stripeElementsOptionsModeProps = {
  mode: {},
  amount: { converter: parseInt },
  currency: {},
  setupFutureUsage: {},
  captureMethod: {},
  onBehalfOf: {},
  paymentMethodTypes: { converter: JSON.parse },
  excludedPaymentMethodTypes: { converter: JSON.parse },
  allowedPaymentMethodTypes: { converter: JSON.parse },
  paymentMethodConfiguration: {},
  paymentMethodOptions: { converter: JSON.parse },
  clientSecret: {},
  externalPaymentMethodTypes: { converter: JSON.parse },
}
// https://github.com/stripe/stripe-js/blob/v9.0.0/types/stripe-js/elements/payment.d.ts#L239-L287
const stripePaymentElementOptionsProps = {
  defaultValues: { converter: JSON.parse },
  business: { converter: JSON.parse },
  paymentMethodOrder: { converter: JSON.parse },
  fields: { converter: JSON.parse },
  readOnly: { converter: Boolean },
  terms: { converter: JSON.parse },
  wallets: { converter: JSON.parse },
  layout: {},
  applePay: { converter: JSON.parse },
}

// https://github.com/stripe/stripe-js/blob/v9.0.0/types/stripe-js/elements/payment.d.ts#L7-L142
const events = new Set([
  'change',
  'ready',
  'focus',
  'blur',
  'escape',
  'loaderror',
  'loaderstart',
  'carddetailschange',
  'savedpaymentmethodupdate',
  'savedpaymentmethodremove',
])

export class StripePaymentElement extends ReactiveElement {
  #lightDOMBridgeController = new LightDOMBridgeController(
    this,
    [this.tagName.toLowerCase(), crypto.randomUUID()].join('-'),
  )

  static register(tagName = 'stripe-payment-element') {
    customElements.define(tagName, StripePaymentElement)
  }

  static properties = {
    stripeJsVersion: {},
    ...loadParamsProps,
    ...stripeConstructorProps,
    ...stripeConstructorOptionsProps,
    ...baseStripeElementsOptionsProps,
    ...baseStripeElementsOptionsAppearanceProps,
    ...stripeElementsOptionsModeProps,
    ...stripePaymentElementOptionsProps,
  }

  get paymentElement() {
    return this.elements?.getElement('payment')
  }

  get blur() {
    return this.paymentElement?.blur
  }
  get clear() {
    return this.paymentElement?.clear
  }
  get focus() {
    return this.paymentElement?.focus
  }

  async connectedCallback() {
    super.connectedCallback?.()
    this.mount()
  }

  disconnectedCallback() {
    this.unmount()
    super.disconnectedCallback?.()
  }

  async #loadStripe() {
    const args = [this.publishableKey, this.#getProperties(stripeConstructorOptionsProps)]

    const { Stripe } = globalThis
    if (typeof Stripe === 'function') return Stripe(...args)

    const { stripeJsVersion = '9' } = this
    const { loadStripe } = await import(/* @vite-ignore */ `https://esm.sh/@stripe/stripe-js@${stripeJsVersion}/pure`)

    const loadParams = this.#getProperties(loadParamsProps)
    if (Object.keys(loadParams).length) loadStripe.setLoadParameters(loadParams)

    return loadStripe(...args)
  }

  async mount() {
    const stripe = await this.#loadStripe()

    this.elements = stripe.elements({
      ...this.#getProperties(baseStripeElementsOptionsProps),
      appearance: {
        ...this.#getProperties(baseStripeElementsOptionsAppearanceProps),
      },
      ...this.#getProperties(stripeElementsOptionsModeProps),
    })

    const paymentElement = this.elements.create('payment', this.#getProperties(stripePaymentElementOptionsProps))
    paymentElement.mount(this.#lightDOMBridgeController.assignedElement)

    events.forEach(type =>
      paymentElement.on(type, event =>
        this.dispatchEvent(new CustomEvent(type, { detail: event, bubbles: true, cancelable: true })),
      ),
    )
  }

  unmount() {
    this.paymentElement?.destroy()
    this.elements = undefined
  }

  remount() {
    this.unmount()
    return this.mount()
  }

  updated(propName) {
    super.updated?.(propName)

    if (propName in stripeConstructorProps || propName in stripeConstructorOptionsProps) {
      return this.remount()
    }

    if (
      propName in baseStripeElementsOptionsProps ||
      propName in baseStripeElementsOptionsAppearanceProps ||
      propName in stripeElementsOptionsModeProps
    ) {
      return this.elements?.update({
        ...this.#getProperties(baseStripeElementsOptionsProps),
        appearance: {
          ...this.#getProperties(baseStripeElementsOptionsAppearanceProps),
        },
        ...this.#getProperties(stripeElementsOptionsModeProps),
      })
    }

    if (propName in stripePaymentElementOptionsProps) {
      return this.paymentElement?.update(this.#getProperties(stripePaymentElementOptionsProps))
    }
  }

  #getProperties(props) {
    return Object.fromEntries(
      Object.keys(props)
        .map(key => this[key] != null && [key, this[key]])
        .filter(Boolean),
    )
  }
}
