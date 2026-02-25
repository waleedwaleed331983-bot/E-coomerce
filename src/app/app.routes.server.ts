import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'allorders/:id', renderMode: RenderMode.Client },
  { path: 'shippingaddress/:id', renderMode: RenderMode.Client },
  { path: 'productdetails/:id', renderMode: RenderMode.Client },
  { path: 'categorydetails/:id', renderMode: RenderMode.Client },
  { path: 'brandsdetails/:id', renderMode: RenderMode.Client },
  { path: 'details/:id', renderMode: RenderMode.Client },
  { path: 'cartitems/:id', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Prerender }
];
