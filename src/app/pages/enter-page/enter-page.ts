import { Component, HostListener, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-enter-page',
  templateUrl: './enter-page.html',
  styleUrl: './enter-page.scss',
})
export class EnterPage {
  private readonly router = inject(Router);
  protected readonly step = signal(1);
  private lastWheelAt = 0;

  @HostListener('window:wheel', ['$event'])
  onWheel(event: WheelEvent): void {
    event.preventDefault();

    const now = Date.now();
    if (now - this.lastWheelAt < 850) {
      return;
    }
    this.lastWheelAt = now;

    if (event.deltaY > 0) {
      this.next();
      return;
    }

    this.previous();
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' ') {
      event.preventDefault();
      this.next();
    }

    if (event.key === 'ArrowUp' || event.key === 'PageUp') {
      event.preventDefault();
      this.previous();
    }
  }

  protected goToStep(nextStep: number): void {
    this.step.set(nextStep);
  }

  protected activateCue(): void {
    this.next();
  }

  private next(): void {
    if (this.step() === 3) {
      this.router.navigateByUrl('/home');
      return;
    }

    this.step.update((value) => value + 1);
  }

  private previous(): void {
    this.step.update((value) => Math.max(1, value - 1));
  }
}
