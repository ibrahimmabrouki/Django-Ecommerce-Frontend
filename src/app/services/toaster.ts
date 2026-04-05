import { inject, Injectable } from '@angular/core';
import { HotToastService } from '@ngxpert/hot-toast';

@Injectable({
  providedIn: 'root',
})
export class Toaster {
  toater = inject(HotToastService);

  success(message: string) {
    this.toater.success(message);
  }

  error(message: string) {
    this.toater.error(message);
  }
}
