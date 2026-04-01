//app.ts
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ArticleComponent } from './article-component/article-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ArticleComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class AppComponent {
  protected readonly title = signal('my-news');
}
