import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { PropertyService } from './services/property.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AsyncPipe, CurrencyPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private propertyService = inject(PropertyService);
  properties$ = this.propertyService.getProperties();
}
