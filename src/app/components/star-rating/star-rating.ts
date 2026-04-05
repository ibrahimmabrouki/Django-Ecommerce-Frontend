import { Component, input, computed } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-star-rating',
  imports: [MatIcon],
  template: ` <div class="flex items-center">
    <div class="flex items-center mr-2">
      @for (star of starArray(); track $index) {
        <mat-icon
          class="!text-lg"
          [inline]="true"
          [class]="star ? '!text-yellow-400' : '!text-gray-300'"
        >
          star
        </mat-icon>
      }
    </div>

    <span class="text-sm text-gray-500">
      <!-- this text should be configurable based on where we are going to use the shared component -->
      <ng-content></ng-content>
    </span>
  </div>`,
  styles: ``,
})
export class StarRating {
  rating = input.required<number>();

  // this is the star 5 member array that will be either true or false depending on the rating value and this will determine whether the star will colored by yellow or gray color in the template
  starArray = computed(() => {
    // round the rating value to the nearest integer
    const fullstars = Math.floor(this.rating());
    // here am going to loop over the array and update the values to true for the range of fullstars.
    const array = Array(5).fill(false);
    for (let i = 0; i < fullstars; i++) {
      array[i] = true;
    }
    return array;
  });
}
