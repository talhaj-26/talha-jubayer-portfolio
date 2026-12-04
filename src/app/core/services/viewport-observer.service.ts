import { Injectable, OnDestroy } from '@angular/core';
import { prefersReducedMotion } from '../utils/motion';

type ViewportCallback = (visible: boolean) => void;

const REVEAL_OPTIONS: IntersectionObserverInit = {
  threshold: 0.12,
  rootMargin: '0px 0px -6% 0px',
};

const DEFAULT_OPTIONS: IntersectionObserverInit = { threshold: 0 };

/** One observer per concern instead of one observer per element. */
@Injectable({ providedIn: 'root' })
export class ViewportObserverService implements OnDestroy {
  private readonly observers = new Map<string, IntersectionObserver>();
  private readonly callbacks = new Map<string, WeakMap<Element, ViewportCallback>>();

  observe(
    element: Element,
    callback: ViewportCallback,
    key = 'reveal',
    options: IntersectionObserverInit = DEFAULT_OPTIONS,
  ): void {
    if (typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) {
      callback(true);
      return;
    }

    let registry = this.callbacks.get(key);
    if (!registry) {
      registry = new WeakMap<Element, ViewportCallback>();
      this.callbacks.set(key, registry);
    }
    registry.set(element, callback);
    this.getObserver(key, options).observe(element);
  }

  unobserve(element: Element, key = 'reveal'): void {
    this.callbacks.get(key)?.delete(element);
    this.observers.get(key)?.unobserve(element);
  }

  ngOnDestroy(): void {
    for (const observer of this.observers.values()) {
      observer.disconnect();
    }
    this.observers.clear();
    this.callbacks.clear();
  }

  private getObserver(key: string, options: IntersectionObserverInit): IntersectionObserver {
    const existing = this.observers.get(key);
    if (existing) {
      return existing;
    }

    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);
      if (key === 'reveal') {
        visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      }

      visible.forEach((entry, index) => {
        if (key === 'reveal' && entry.target instanceof HTMLElement) {
          entry.target.style.transitionDelay = `${Math.min(index, 6) * 60}ms`;
        }
        this.callbacks.get(key)?.get(entry.target)?.(true);
      });

      for (const entry of entries) {
        if (!entry.isIntersecting) {
          this.callbacks.get(key)?.get(entry.target)?.(false);
        }
      }
    }, key === 'reveal' ? REVEAL_OPTIONS : options);

    this.observers.set(key, observer);
    return observer;
  }
}
