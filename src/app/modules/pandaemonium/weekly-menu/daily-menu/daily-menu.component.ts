import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-daily-menu',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="bg-gray-700 rounded-md p-6">
      <h3 class="text-lg font-semibold mb-5 text-center">{{ weekday() }}</h3>
      <div class="flex flex-col">
        <div class="flex items-center flex-grow">
          <label
            class="flex w-10 h-10 justify-center items-center bg-green-700 rounded-l"
            for="lunch-{{ weekday() }}"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
          </label>
          <input
            class="border-0 rounded-r flex-grow text-gray-700 hover:cursor-pointer active:bg-gray-200 dark:bg-gray-800 dark:text-white dark:active:bg-gray-700 dark:placeholder:text-gray-300"
            type="text"
            id="lunch-{{ weekday() }}"
            aria-label="{{ weekday() }} lunch"
            name="lunch"
            readonly
            [value]="lunch() ?? ''"
            placeholder="No lunch selected"
          />
        </div>

        <div class="flex items-center flex-grow mt-2">
          <label
            class="flex w-10 h-10 justify-center items-center bg-green-700 rounded-l"
            for="dinner-{{ weekday() }}"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
              />
            </svg>
          </label>
          <input
            class="border-0 rounded-r flex-grow text-gray-700 hover:cursor-pointer active:bg-gray-200 dark:bg-gray-800 dark:text-white dark:active:bg-gray-700 dark:placeholder:text-gray-300"
            type="text"
            id="dinner-{{ weekday() }}"
            aria-label="{{ weekday() }} dinner"
            name="dinner"
            [value]="dinner() ?? ''"
            readonly
            placeholder="No dinner selected"
          />
        </div>
      </div>
    </div>
  `,
})
export class DailyMenuComponent {
  readonly weekday = input.required<string>();
  readonly lunch = input<string>();
  readonly dinner = input<string>();
}
