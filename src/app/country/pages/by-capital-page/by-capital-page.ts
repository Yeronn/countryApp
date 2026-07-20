import { Component, inject, linkedSignal, resource, signal } from '@angular/core';
import { SearchInput } from "../../components/search-input/search-input";
import { CountryList } from "../../components/country-list/country-list";
import { Country } from '../../services/country';
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInput, CountryList],
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPage {

  countryService = inject(Country);

  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  queryParam = this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';

  // ? Por que deberia usar linkedSignals para senales que se inician con un proceso computarizado??
  query = linkedSignal(() => this.queryParam);

  //METODO observables\
  capitalResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => { //error aqui
      if(!params.query) return of([]); //el of es para regresar un observable de lo que sea

      this.router.navigate(['/country/by-capital'], {
        queryParams: {
          query: this.query()
        }
      });

      return this.countryService.searchByCapital(params.query);
    },
  });

  //METODO usando promesas
  // countryResource = resource({

  //   params: () => ({ query: this.query() }),
  //   loader: async ({ params }) => {
  //     if(!params.query) return [];
  //     return await firstValueFrom(
  //       this.countryService.searchByCapital(params.query)
  //     );
  //   }
  // })


  // isLoading = signal(false);
  // isError = signal<string|null>(null);
  // countries = signal<CountryInterface[]>([])

  // onSearch(query: string){

  //   if (this.isLoading()) return;

  //   this.isLoading.set(true);
  //   this.isError.set(null);

  //   this.countryService.searchByCapital(query)
  //     .subscribe( {
  //       next: ( countries ) => {
  //         this.isLoading.set(false);
  //         this.countries.set(countries);
  //       },
  //       error: ( err ) => {
  //         this.isLoading.set(false);
  //         this.countries.set([]);
  //         this.isError.set(err);
  //       },
  //     }
  //   );
  // }
}
