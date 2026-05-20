import { DOCUMENT } from '@angular/common';
import { Component, HostListener, Inject, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-mind-spectrum-page',
  imports: [RouterLink],
  templateUrl: './mind-spectrum-page.html',
  styleUrl: './mind-spectrum-page.scss',
})
export class MindSpectrumPage implements OnInit, OnDestroy {
  protected readonly activeScene = signal(0);
  protected readonly sceneTotal = 7;
  private readonly transitionLock = 820;
  private lastMoveAt = 0;
  private touchStartY = 0;
  private wheelDelta = 0;

  constructor(@Inject(DOCUMENT) private readonly document: Document) {}

  ngOnInit(): void {
    this.document.documentElement.classList.add('ms-locked-page');
  }

  ngOnDestroy(): void {
    this.document.documentElement.classList.remove('ms-locked-page');
  }

  @HostListener('window:wheel', ['$event'])
  onWheel(event: WheelEvent): void {
    event.preventDefault();
    this.wheelDelta += event.deltaY;

    if (Math.abs(this.wheelDelta) < 18) {
      return;
    }

    this.move(this.wheelDelta > 0 ? 1 : -1);
    this.wheelDelta = 0;
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    const nextKeys = ['ArrowDown', 'PageDown', 'Space'];
    const previousKeys = ['ArrowUp', 'PageUp'];

    if (nextKeys.includes(event.code)) {
      event.preventDefault();
      this.move(1);
    }

    if (previousKeys.includes(event.code)) {
      event.preventDefault();
      this.move(-1);
    }
  }

  @HostListener('window:touchstart', ['$event'])
  onTouchStart(event: TouchEvent): void {
    this.touchStartY = event.touches[0]?.clientY ?? 0;
  }

  @HostListener('window:touchend', ['$event'])
  onTouchEnd(event: TouchEvent): void {
    const touchEndY = event.changedTouches[0]?.clientY ?? this.touchStartY;
    const distance = this.touchStartY - touchEndY;

    if (Math.abs(distance) < 48) {
      return;
    }

    event.preventDefault();
    this.move(distance > 0 ? 1 : -1);
  }

  protected goToScene(scene: number): void {
    this.activeScene.set(Math.min(Math.max(scene, 0), this.sceneTotal - 1));
    this.lastMoveAt = performance.now();
  }

  protected isScene(scene: number): boolean {
    return this.activeScene() === scene;
  }

  private move(direction: 1 | -1): void {
    const now = performance.now();
    if (now - this.lastMoveAt < this.transitionLock) {
      return;
    }

    const nextScene = Math.min(Math.max(this.activeScene() + direction, 0), this.sceneTotal - 1);
    if (nextScene === this.activeScene()) {
      return;
    }

    this.activeScene.set(nextScene);
    this.lastMoveAt = now;
  }
}
