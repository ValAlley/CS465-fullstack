import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripListingComponent } from './trip-listing/trip-listing';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TripListingComponent],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = 'Travlr Getaways Admin!';
}
