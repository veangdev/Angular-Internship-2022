import { Component } from '@angular/core';

// Metadata
@Component({ //Component Decorator
  selector: 'app-root', // Represent the component or html tage.
  templateUrl: './app.component.html', // HTML file
})

// Class
export class AppComponent {
  title = 'Hello The Crazy World!';
  public name = "Veangly Kroh";
  public message = ""
}
