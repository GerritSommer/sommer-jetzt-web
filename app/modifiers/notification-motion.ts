import Modifier from 'ember-modifier';
import { registerDestructor } from '@ember/destroyable';
import { waitForPromise } from '@ember/test-waiters';

type Phase = 'enter' | 'exit' | 'idle';

interface NotificationMotionSignature {
  Element: HTMLElement;
  Args: {
    Positional: [phase: Phase, onExit: () => void];
  };
}

export default class NotificationMotion extends Modifier<NotificationMotionSignature> {
  private phase?: Phase;
  private animation?: Animation;
  private cleanupRegistered = false;

  modify(element: HTMLElement, [phase, onExit]: [Phase, () => void]) {
    if (phase === this.phase) return;
    this.phase = phase;
    this.animation?.cancel();

    if (!this.cleanupRegistered) {
      registerDestructor(this, () => this.animation?.cancel());
      this.cleanupRegistered = true;
    }
    if (phase === 'idle') return;

    const configuredDuration = getComputedStyle(element)
      .getPropertyValue('--duration-normal')
      .trim();
    const duration =
      parseFloat(configuredDuration) *
      (configuredDuration.endsWith('ms') ? 1 : 1000);
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const animation = element.animate(
      phase === 'exit'
        ? [
            { transform: 'none', opacity: 1 },
            { transform: 'translateX(calc(100% + 1em))', opacity: 0 },
          ]
        : [
            { transform: 'translateY(-100%)', opacity: 0 },
            { transform: 'none', opacity: 1 },
          ],
      {
        duration: reducedMotion
          ? 0
          : Number.isFinite(duration)
            ? duration
            : 300,
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        fill: 'both',
      },
    );
    this.animation = animation;
    void waitForPromise(animation.finished).then(
      () => {
        if (phase === 'exit' && this.animation === animation) onExit();
      },
      () => {},
    );
  }
}
