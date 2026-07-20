import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { CountryInterface } from 'src/app/country/interfaces/country';

@Component({
  selector: 'country-information-page',
  imports: [DecimalPipe],
  templateUrl: './country-information.html',
})
export class CountryInformation {

  country = input.required<CountryInterface>();

  currentYear = computed(() => new Date().getFullYear());
}
