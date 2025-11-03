import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SeriesComponent } from './components/series/series.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SeriesComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'TV Series App';
}

