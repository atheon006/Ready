// Types minimaux du lecteur lottie-web utilisés par le site.
export interface LottieAnimation {
  isLoaded: boolean;
  play(): void;
  pause(): void;
  destroy(): void;
  playSegments(segment: [number, number], forceFlag?: boolean): void;
  addEventListener(event: 'DOMLoaded' | 'data_failed', callback: () => void): void;
}

declare const lottie: {
  loadAnimation(options: {
    container: Element;
    renderer: 'svg';
    loop?: boolean;
    autoplay?: boolean;
    animationData: unknown;
    rendererSettings?: { preserveAspectRatio?: string; progressiveLoad?: boolean };
  }): LottieAnimation;
};
export default lottie;
