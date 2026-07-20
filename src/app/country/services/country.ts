import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { RESTCountry } from '../interfaces/rest-countries';
import { map, Observable, catchError, throwError, delay, of, tap } from 'rxjs';
import { CountryMapper } from '../mappers/country-mapper';
import type { CountryInterface } from '../interfaces/country';
import { environment } from '@environments/environment.development';
import { NewRestCountryResponse } from '../interfaces/New-rest-countries';
import { Region } from '../interfaces/region.type';


const API_URL = environment.API_URL;
const API_KEY = environment.API_KEY;

@Injectable({
  providedIn: 'root'
})
export class Country {

  private http = inject(HttpClient);

  private queryCacheCapital = new Map<string, CountryInterface[]>();
  private queryCacheCountry = new Map<string, CountryInterface[]>();
  private queryCacheRegion = new Map<Region, CountryInterface[]>();


  searchByCapital( query: string ) : Observable<CountryInterface[]>{
    query = query.toLowerCase();

    if (this.queryCacheCapital.has(query)) {
      return of(this.queryCacheCapital.get(query)!);
    }

    const headers = {
      Authorization: `Bearer ${API_KEY}`
    }

    return this.http.get<NewRestCountryResponse>(`${API_URL}/capitals?q=${query}`,
      {
        headers
      }
    )
      .pipe(
        map( (resp) => resp.data.objects ),
        map( (resp) => CountryMapper.mapNewRestCountryArrayToCountryArray(resp) ),
        tap((countries) => this.queryCacheCapital.set(query, countries)),
        catchError( (error) => {
          console.log('Error fetching:', error);
          return throwError(() => new Error(`No se pudo obtener paises con ese query ${query}`));
        })
      )
  }

  searchByCountry(query: string) : Observable<CountryInterface[]>{
    query = query.toLowerCase();

    if (this.queryCacheCountry.has(query)) {
      return of(this.queryCacheCountry.get(query) ?? []);
    }

    const headers = {
      Authorization: `Bearer ${API_KEY}`
    }

    const url = `${API_URL}/names.translations?q=${query}`

    return this.http.get<NewRestCountryResponse>( url,
      {
        headers
      }
    )
      .pipe(
        map( (resp) => resp.data.objects ),
        map( (resp) => CountryMapper.mapNewRestCountryArrayToCountryArray(resp) ),
        tap( countries => this.queryCacheCountry.set(query, countries)),
        delay(2000),
        catchError( (error) => {
          console.log('Error fetching:', error);
          return throwError(() => new Error(`No se pudo obtener paises con ese query ${query}`));
        })
      );
  }

  searchCountryByAlphaCode(code: string) {

    const headers = {
      Authorization: `Bearer ${API_KEY}`
    }

    const url = `${API_URL}/code?q=${code}`;

    return this.http.get<NewRestCountryResponse>(url,
      {
        headers
      }
    )
      .pipe(
        map( (resp) => resp.data.objects ),
        map( (resp) => CountryMapper.mapNewRestCountryArrayToCountryArray(resp) ),
        map( (countries) => countries.at(0) ),
        catchError((error) => {
          console.log('Error fetching:', error);
          return throwError(() => new Error(`No se pudo obtener paises con ese codigo ${code}`));
        })
      );
  }

  searchByRegion(region: Region) : Observable<CountryInterface[]>{

    if (this.queryCacheRegion.has(region)) {
      return of(this.queryCacheRegion.get(region) ?? []);
    }

    const headers = {
      Authorization: `Bearer ${API_KEY}`
    }

    const url = `${API_URL}?region=${region}`

    return this.http.get<NewRestCountryResponse>( url,
      {
        headers
      }
    )
      .pipe(
        map( (resp) => resp.data.objects ),
        map( (resp) => CountryMapper.mapNewRestCountryArrayToCountryArray(resp) ),
        tap( countries => this.queryCacheRegion.set(region, countries)),
        catchError( (error) => {
          console.log('Error fetching:', error);
          return throwError(() => new Error(`No se pudo obtener paises con ese query ${region}`));
        })
      );
  }
}
