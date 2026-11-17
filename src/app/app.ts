import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CatalogoAlimentosComponent } from './components/catalogo-alimentos/catalogo-alimentos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CatalogoAlimentosComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('nutrifit-front');
}
