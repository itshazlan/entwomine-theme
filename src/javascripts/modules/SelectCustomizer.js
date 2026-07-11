var Opale = Opale || {} /* eslint no-var: "off", no-use-before-define: "off" */

Opale.SelectCustomizer = (function () {
  'use strict'

  let instance

  function SelectCustomizer () {
    if (instance) {
      return instance
    }

    instance = this

    initSelect2()
  }

  function initSelect2 () {
    // Initialize select2 on all standard selects except excluded ones
    $('select').not('.no-selectize, .no-select2').select2({
      width: 'resolve',
      dropdownAutoWidth: false
    })
  }

  return SelectCustomizer
}())
