import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { ThemeToggleComponent } from '../../shared/theme-toggle.component';
import { makePage, SandPage } from './sand.util';
import { SandKeyService } from './sand-key.service';

@Component({
  selector: 'app-paper-sand',
  standalone: true,
  imports: [RouterLink, ThemeToggleComponent],
  styleUrl: './paper-sand.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <main>
      <app-theme-toggle
        class="fixed top-0 right-0 z-10 rounded-bl bg-stone-900 p-1 text-amber-200"
      />
      <a
        routerLink="/fox-hound"
        aria-label="Back to Fox Hound"
        title="Back to Fox Hound"
        class="fixed top-0 left-0 z-10 flex h-12 w-11 flex-col items-center justify-center text-sm rounded-br bg-stone-900 text-amber-200 hover:text-amber-50"
      >
        <span class="text-2xl leading-5" aria-hidden="true">←</span>
        Back
      </a>
      @if (page; as sheet) {
        <article class="papyrus sand-book-leaf">
          @for (leaf of [sheet]; track leaf.number) {
            <section
              [class.sand-book-back]="back"
              tabindex="0"
              aria-label="Book page"
            >
              <div class="sand-book-columns">
                <svg
                  class="mx-auto mb-4"
                  width="108"
                  height="108"
                  viewBox="-54 -54 108 108"
                  fill="none"
                  stroke="currentColor"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  @for (angle of leaf.doodle.angles; track angle) {
                    <g [attr.transform]="'rotate(' + angle + ')'">
                      <path [attr.d]="leaf.doodle.petal" />
                      <path
                        d="M0 -8Q3 -19 0 -36M0 -41V-47"
                        stroke-width=".65"
                      />
                      <circle cy="-50" r="1" fill="currentColor" />
                    </g>
                  }
                  <circle r="8" />
                  <circle r="5" stroke-dasharray="1 2" />
                  <circle r="2" fill="currentColor" />
                </svg>
                <p #prose></p>
                <svg
                  class="mx-auto mt-2 break-inside-avoid"
                  width="120"
                  height="64"
                  viewBox="-60 -32 120 64"
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  aria-hidden="true"
                >
                  <path [attr.d]="leaf.flourish" stroke-width="1.4" />
                  <path
                    [attr.d]="leaf.flourish"
                    transform="rotate(5) scale(.92)"
                    stroke-width=".55"
                  />
                  <circle cx="-54" r="1.5" fill="currentColor" />
                  <circle cx="54" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <span
                class="absolute right-0 bottom-0 text-xs italic"
                aria-live="polite"
                >{{ leaf.number }}</span
              >
            </section>
          }
        </article>
        <nav aria-label="Page navigation">
          <button aria-label="Turn page backward" (click)="turn(true)"></button>
          <button aria-label="Turn page forward" (click)="turn()"></button>
        </nav>
      } @else {
        <article class="papyrus sand-book-cover" (click)="openBook(openButton)">
          <span>✧　✦　✧</span>
          <h1>The Book<br /><i>of</i> Sand</h1>
          <svg
            viewBox="-100 -100 200 200"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <circle r="77" stroke-dasharray="1 4" />
            <circle r="70" />
            @for (ray of rays; track ray) {
              <path
                [attr.transform]="'rotate(' + ray + ')'"
                d="M0 -82V-91 M4 -82V-86"
              />
            }
            <path
              stroke-width="3"
              d="M-34 -49H34M-34 49H34M-30 -44H30M-30 44H30"
            />
            <path
              d="M-27 -44 C-27 0 27 0 27 44H-27C-27 0 27 0 27 -44Z M-32 -42V42 M32 -42V42"
            />
            <path
              fill="currentColor"
              d="M-19 -29Q0 -24 19 -29L0 -5Z M-22 40L0 26L22 40Z"
            />
            <path stroke-dasharray="2 3" d="M0 -4V26" />
            <path
              id="star"
              fill="currentColor"
              d="M49 -12Q49 0 57 0Q49 0 49 12Q49 0 41 0Q49 0 49 -12"
            />
            <use href="#star" transform="rotate(180)" />
          </svg>
          <button
            #openButton
            type="button"
            aria-label="Open The Book of Sand"
            (mouseenter)="!opening && blowLetters(openButton)"
          >
            @for (letter of 'Open'; track $index) {
              <span aria-hidden="true">{{ letter }}</span>
            }
          </button>
          <span>────　❖　────</span>
        </article>
      }
    </main>
  `,
})
export class PaperSandComponent implements OnDestroy {
  private readonly keys = inject(SandKeyService);
  protected readonly rays = Array.from({ length: 60 }, (_, i) => i * 6);
  page?: SandPage;
  protected back = false;
  protected opening = false;

  protected blowLetters(button: HTMLButtonElement) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    return Promise.allSettled(
      Array.from(button.children, (letter, index) => {
        letter.getAnimations().forEach((animation) => animation.cancel());
        return letter.animate(
          [
            { transform: 'none', opacity: 1 },
            {
              transform: 'translate(.24em, -.38em) rotate(12deg)',
              offset: 0.35,
            },
            {
              transform: 'translate(.82em, -.55em) rotate(25deg)',
              opacity: 0,
              offset: 0.58,
            },
            {
              transform: 'translate(-.45em, .15em) rotate(-14deg)',
              opacity: 0,
              offset: 0.59,
            },
            { transform: 'none', opacity: 1 },
          ],
          { duration: 480, delay: index * 45, easing: 'ease-in-out' },
        ).finished;
      }),
    );
  }

  protected async openBook(button: HTMLButtonElement) {
    if (this.opening) {
      return;
    }
    this.opening = true;
    try {
      await this.blowLetters(button);
      if (button.isConnected) {
        await this.turn();
      }
    } finally {
      this.opening = false;
    }
  }

  private observer?: ResizeObserver;

  @ViewChild('prose')
  set prose(ref: ElementRef<HTMLParagraphElement> | undefined) {
    this.observer?.disconnect();
    this.observer = undefined;
    if (!ref || !this.page) {
      return;
    }
    const paragraph = ref.nativeElement;
    const columns = paragraph.parentElement;
    if (!columns || typeof ResizeObserver === 'undefined') {
      return;
    }
    const words = this.page.verses.join('\n').split(' ');

    // Overflow creates extra columns. Binary search for the longest prefix that fits without horizontal scrolling.
    this.observer = new ResizeObserver(() => {
      const render = (count: number) => {
        paragraph.textContent = words
          .slice(0, count)
          .join(' ')
          .replace(/[,.]?$/, '.');
      };
      let low = 0;
      let high = words.length;
      while (low < high) {
        const count = Math.ceil((low + high) / 2);
        render(count);
        if (columns.scrollWidth > columns.clientWidth) {
          high = count - 1;
        } else {
          low = count;
        }
      }
      render(low);
    });
    this.observer.observe(columns);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  protected async turn(back = false) {
    const key = await this.keys.nextKey();
    this.back = back;
    this.page = makePage(key);
    window.scrollTo(0, 0);
  }
}
