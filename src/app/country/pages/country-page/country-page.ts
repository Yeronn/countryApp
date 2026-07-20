import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { Country } from '../../services/country';
import { NoFound } from "src/app/shared/components/no-found/no-found";
import { CountryInformation } from './country-information/country-information';

@Component({
  selector: 'app-country-page',
  imports: [NoFound, CountryInformation],
  templateUrl: './country-page.html',
})
export class CountryPage {

  countryCode = inject(ActivatedRoute).snapshot.params['code'];
  countryService = inject(Country);

  countryResource = rxResource({
    params: () => ({ code: this.countryCode }),
    stream: ( {params} ) => {
      return this.countryService.searchCountryByAlphaCode(params.code);
    }
  })

}
