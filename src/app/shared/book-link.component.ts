import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLinkWithHref } from '@angular/router';

@Component({
  selector: 'app-book-link',
  standalone: true,
  imports: [RouterLinkWithHref],
  host: { class: 'col-span-12 justify-self-end flex' },
  styles: [
    `
      .book-link {
        padding: 14px 22px;
        border-left: 6px ridge #754524;
        border-radius: 2px 5px 5px 2px;
        outline: 3px double #794319;
        outline-offset: -7px;
        box-shadow:
          inset 0 0 12px #71350988,
          1px 2px #986c42,
          2px 3px #dfbc80,
          3px 6px 10px #0006;
        color: #42200e;
        font:
          19px Georgia,
          'Times New Roman',
          serif;
        text-shadow: 0 1px #fff6;
      }
      .book-link span {
        color: #794319;
        font-size: 14px;
      }
      .book-link:hover {
        filter: brightness(1.08);
      }
      .book-link:focus-visible {
        outline: 2px solid #ffe4a6;
        outline-offset: 4px;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <a
      routerLink="/paper-sand"
      class="papyrus book-link inline-flex items-center gap-3 transition motion-safe:hover:-translate-y-0.5"
    >
      <span aria-hidden="true">❖</span>
      <strong class="font-normal">The Book <i>of</i> Sand</strong>
      <span aria-hidden="true">❖</span>
    </a>
  `,
})
export class BookLinkComponent {}
