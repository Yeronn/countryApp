import type { CountryInterface } from "../interfaces/country";
import { NewRESTCountry, Codes } from '../interfaces/New-rest-countries';
import type { RESTCountry } from "../interfaces/rest-countries";

export class CountryMapper {

  // static mapRestCountryToCountry(restCountry: RESTCountry) : CountryInterface {
  //   return {
  //     alpha_3: restCountry.cca2,
  //     flag: restCountry.flag,
  //     flagSvg: restCountry.flags.svg,
  //     // name: restCountry.name.common,
  //     name: restCountry.translations['spa'].common ?? 'No Spanish Name',
  //     capital: restCountry.capital.join(','),
  //     population: restCountry.population,
  //   }
  // }

  // static mapRestCountryArrayToCountryArray(countries: RESTCountry[]) : CountryInterface[]{
  //   return countries.map(this.mapRestCountryToCountry);
  // }

  static mapNewRestCountryToCountry( newRestCountry : NewRESTCountry) : CountryInterface {
    return {
      alpha_3: newRestCountry.codes.alpha_3,
      flag: newRestCountry.flag.emoji,
      flagSvg: newRestCountry.flag.url_svg,
      name: newRestCountry.names.translations['spa'].common ?? 'No Spanish Name',
      capital: newRestCountry.capitals.map( capital => capital.name).join(', '),
      population: newRestCountry.population,
      region: newRestCountry.region,
      subregion: newRestCountry.subregion
    }
  }

  static mapNewRestCountryArrayToCountryArray( countries : NewRESTCountry[] ) : CountryInterface[] {
    return countries.map(this.mapNewRestCountryToCountry);
  }

}
