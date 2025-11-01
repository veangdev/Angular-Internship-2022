import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styles: [`nav a.active{background:red}`],
})
export class AppComponent {
  title = 'routing-demo';
}
