import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withViewTransitions } from '@angular/router';

import { routes } from './app.routes';
import { provideHotToastConfig } from '@ngxpert/hot-toast';
import { MAT_DIALOG_DEFAULT_OPTIONS } from '@angular/material/dialog';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // what withComponentInputBinding() does is that it allows us to bind the route parameters to the component inputs, so if we have a route like /products/:category and we have a component that has an input called category, then the value of the category parameter in the route will be automatically bound to the category input of the component, this is very useful because it allows us to easily access the route parameters in our components without having to use the ActivatedRoute service to manually extract the parameters from the route, and this also makes our code cleaner and more concise
    // so this is my note: it will allow us to read the :after the colon in the url as read input to the component, so if we have a route like /products/:category and we have a component that has an input called category, then the value of the category parameter in the route will be automatically bound to the category input of the component, this is very useful because it allows us to easily access the route parameters in our components without having to use the ActivatedRoute service to manually extract the parameters from the route, and this also makes our code cleaner and more concise
    // withViewTransitions() is used to enable the view transition API in our application, so we can use the view transition API to create smooth transitions between different views in our application, for example when we navigate from the products grid page to the product details page, we can use the view transition API to create a smooth transition between the two pages, this will enhance the user experience and make our application feel more polished and professional
    provideRouter(routes, withComponentInputBinding(), withViewTransitions()),

    provideHotToastConfig({ style: { marginTop: '70px' }, stacking: 'depth', duration: 2000 }),
    {
      provide: MAT_DIALOG_DEFAULT_OPTIONS,
      useValue: {
        appearance: 'outline',
        subsriptSizing: 'dynamic',
        floatLabel: 'never',
      },
    },
  ],
};
