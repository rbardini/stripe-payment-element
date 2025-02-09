export class LightDOMBridgeController {
  #slotName
  #slotTrail = []
  assignedElement

  constructor(host, slotName) {
    ;(this.host = host).addController(this)
    this.#slotName = slotName
  }

  hostConnected() {
    const hosts = [this.host]

    let [host] = hosts
    while ((host = host.getRootNode().host)) hosts.push(host)
    const root = hosts.pop()

    let assignedElement = root.querySelector(`[slot=${this.#slotName}]`)
    if (!assignedElement) {
      assignedElement = document.createElement('div')
      assignedElement.slot = this.#slotName
      root.appendChild(assignedElement)
    }
    this.assignedElement = assignedElement

    hosts.forEach(host => {
      const slot = Object.assign(document.createElement('slot'), {
        name: this.#slotName,
        slot: this.#slotName,
      })
      this.#slotTrail.push(host.appendChild(slot))
    })
  }

  hostDisconnected() {
    this.#slotTrail.forEach(slot => slot.remove())
    this.#slotTrail = []

    this.assignedElement?.remove()
    this.assignedElement = undefined
  }
}
