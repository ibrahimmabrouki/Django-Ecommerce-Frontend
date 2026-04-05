import { Directive } from '@angular/core';

@Directive({
  // used to add some classes to our components or elements
  selector: '[appViewPanel]',
  host: {
    class: 'border border-gray-200 rounded-xl p-6 bg-white',
  },
})
export class ViewPanel {
  constructor() {}
}
