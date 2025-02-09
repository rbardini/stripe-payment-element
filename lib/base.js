export class ReactiveControllerHost extends HTMLElement {
  #controllers

  connectedCallback() {
    this.#controllers?.forEach(controller => controller.hostConnected?.())
    this.isInitialized = true
  }

  disconnectedCallback() {
    this.#controllers?.forEach(controller => controller.hostDisconnected?.())
    this.isInitialized = false
  }

  addController(controller) {
    ;(this.#controllers ??= new Set()).add(controller)
    if (this.isInitialized) controller.hostConnected?.()
  }

  removeController(controller) {
    this.#controllers?.delete(controller)
  }
}

export class ReactiveElement extends ReactiveControllerHost {
  static createProperties() {
    this.attributeToPropertyMap = new Map()

    Object.entries(this.properties).forEach(([propName, options]) => {
      const key = Symbol()
      const { get, set } = Object.getOwnPropertyDescriptor(this.prototype, propName) ?? {
        get() {
          return this[key]
        },
        set(value) {
          this[key] = value
        },
      }

      Object.defineProperty(this.prototype, propName, {
        get() {
          return get.call(this)
        },
        set(value) {
          const oldValue = get.call(this)
          set.call(this, value)
          this.isInitialized && this.updated?.(propName, oldValue)
        },
        configurable: true,
        enumerable: true,
      })

      const attrName = options.attribute ?? propName.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
      this.attributeToPropertyMap.set(attrName, propName)
    })

    this.createProperties = function noop() {}
  }

  static get observedAttributes() {
    this.createProperties()
    return Array.from(this.attributeToPropertyMap.keys())
  }

  attributeChangedCallback(name, oldValue, newValue) {
    super.attributeChangedCallback?.(name, oldValue, newValue)

    const ctor = this.constructor
    const propName = ctor.attributeToPropertyMap.get(name)
    const { converter } = ctor.properties[propName]
    this[propName] = converter ? converter(newValue) : newValue
  }
}
