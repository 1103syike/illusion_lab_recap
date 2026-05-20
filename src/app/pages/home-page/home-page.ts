import { NgClass } from '@angular/common';
import { Component, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ProjectSlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  route: string;
  logo: string;
  background: string;
  figure: string;
}

@Component({
  selector: 'app-home-page',
  imports: [NgClass, RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {
  protected readonly activeIndex = signal(0);
  private lastWheelAt = 0;

  protected readonly slides: ProjectSlide[] = [
    {
      id: 'life-casino',
      eyebrow: 'Project 01',
      title: 'Life Casino',
      description:
        '在人生賭場裡，每一次下注都是對命運的挑戰。用華麗、危險又帶點幽默的方式，重新觀看人生選擇。',
      route: '/lifecasino',
      logo: '/assets/images/logo_lifecasino2.svg',
      background: '/assets/images/carousel1.png',
      figure: '/assets/images/carousel1_1_1.png',
    },
    {
      id: 'stellar-frontier',
      eyebrow: 'Project 02',
      title: 'Strellar Frontier',
      description:
        '前往星際邊境，揭開宇宙深處的奇幻冒險。這是一段關於未知、探索與勇氣的旅程。',
      route: '/strellarfrontierintro',
      logo: '/assets/images/logo_StrellarFrontierIntro.svg',
      background: '/assets/images/STBackground.png',
      figure: '/assets/images/carousel2_1.png',
    },
    {
      id: 'mind-spectrum',
      eyebrow: 'Project 03',
      title: 'Mind Spectrum',
      description:
        '心靈光譜提供一段溫柔的療癒旅程，走進繪本般的世界，慢慢拆開那些藏在心裡的情緒。',
      route: '/mindspectrum',
      logo: '/assets/images/logo_MindSpectrum.svg',
      background: '/assets/images/carousel3.png',
      figure: '/assets/images/carousel3_1_1.png',
    },
  ];

  @HostListener('window:wheel', ['$event'])
  onWheel(event: WheelEvent): void {
    const now = Date.now();
    if (now - this.lastWheelAt < 800) {
      return;
    }
    this.lastWheelAt = now;

    if (event.deltaY > 0) {
      this.next();
    } else {
      this.previous();
    }
  }

  protected setActive(index: number): void {
    this.activeIndex.set(index);
  }

  protected next(): void {
    this.activeIndex.update((index) => (index + 1) % this.slides.length);
  }

  protected previous(): void {
    this.activeIndex.update((index) => (index + this.slides.length - 1) % this.slides.length);
  }
}
