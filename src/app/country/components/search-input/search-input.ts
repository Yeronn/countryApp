import { Component, effect, input, linkedSignal, output, signal } from '@angular/core';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './search-input.html',
})
export class SearchInput {

  placeholder = input('Buscar');
  debounceTime = signal<number>(1000);
  initialValue = input<string>();

  value = output<string>();

  // ? No puedo usar solamente el initialValue ? para no cargar de senales el componente
  // ? O una senal input no puede ser modificada?
  inputValue = linkedSignal<string>(() => this.initialValue() ?? '');

  debounceEffect = effect((onCleanup) => {
    const value = this.inputValue();

    const timeOut = setTimeout(() => {
      this.value.emit(value);
    }, this.debounceTime())

    onCleanup(() => clearTimeout(timeOut));
  })
}
