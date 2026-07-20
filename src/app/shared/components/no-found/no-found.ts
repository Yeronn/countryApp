import { Location } from '@angular/common';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-no-found',
  imports: [],
  templateUrl: './no-found.html',
})
export class NoFound {
  location = inject(Location);

  goBack() {
    this.location.back();
  }
}
