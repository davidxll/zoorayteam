import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SandKeyService {
  private last = 0;

  async nextKey(): Promise<number> {
    return navigator.locks
      ? navigator.locks.request('paper-sand', () => this.reserve())
      : this.reserve();
  }

  private reserve(): number {
    const name = 'paper-sand.last';
    try {
      this.last = Math.max(
        Date.now(),
        this.last + 1,
        Number(localStorage.getItem(name)) + 1,
      );
      localStorage.setItem(name, String(this.last));
    } catch {
      this.last = Math.max(Date.now(), this.last + 1);
    }
    return this.last;
  }
}
