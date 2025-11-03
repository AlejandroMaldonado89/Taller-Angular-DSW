import { Component } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { Serie } from '../../models/serie';
import { series } from '../../data/series';

@Component({
  selector: 'app-series',
  standalone: true,
  imports: [CommonModule, DecimalPipe],
  templateUrl: './series.component.html',
  styleUrls: ['./series.component.css']
})
export class SeriesComponent {
  seriesList = series;
  selectedSerie?: Serie;

  get averageSeasons(): number {
    const total = this.seriesList.reduce((sum: any, s: { seasons: any; }) => sum + s.seasons, 0);
    return total / this.seriesList.length;
  }

  showDetail(serie: Serie) {
    this.selectedSerie = serie;
  }
}

//a
