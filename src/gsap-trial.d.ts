declare module "gsap-trial/SplitText" {
  export class SplitText {
    constructor(
      target: string | string[] | Element | Element[],
      vars?: Record<string, unknown>
    );
    chars: Element[];
    words: Element[];
    lines: Element[];
    revert(): void;
  }
}
