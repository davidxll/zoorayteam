import { FormsModule } from '@angular/forms';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-daily-menu',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="bg-gray-700 rounded-md p-6">
      <h3 class="text-lg font-semibold mb-5 text-center">{{weekday}}</h3>
      <div class="flex flex-col">
        <div class="flex items-center flex-grow">
          <label class="flex w-10 h-10 justify-center items-center bg-green-600 rounded-l" for="lunch">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </label>
          <input
            class="border-0 rounded-r flex-grow text-gray-700 hover:cursor-pointer active:bg-gray-200"
            type="text"
            name="lunch"
            readonly
            [(ngModel)]="lunch"
            placeholder="Click to select a lunch recipe..."/>
        </div>

        <div class="flex items-center flex-grow mt-2">
          <label class="flex w-10 h-10 justify-center items-center bg-green-600 rounded-l" for="dinner">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </label>
          <input
            class="border-0 rounded-r flex-grow text-gray-700 hover:cursor-pointer active:bg-gray-200"
            type="text"
            name="dinner"
            [(ngModel)]="dinner"
            readonly
            placeholder="Click to select a dinner recipe..."/>
        </div>
      </div>
    </div>
  `
})
export class DailyMenuComponent {

  @Input() weekday: string
  @Input() lunch: string | undefined
  @Input() dinner: string | undefined

  constructor() { }

}
