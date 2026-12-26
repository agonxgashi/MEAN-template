import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface Endpoint {
  method: 'GET' | 'POST';
  path: string;
  description: string;
  body?: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  // • Endpoints shown on the first page. Add yours here if you want them listed.
  readonly endpoints: Endpoint[] = [
    {
      method: 'GET',
      path: '/api/example/list',
      description: 'Returns all saved examples.',
    },
    {
      method: 'POST',
      path: '/api/example',
      description: 'Saves a new example and returns the full list. Send a JSON body:',
      body: '{ "title": "Hello", "content": "My first example" }',
    },
  ];

  readonly currentYear = new Date().getFullYear();
}
