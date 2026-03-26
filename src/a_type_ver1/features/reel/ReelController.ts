export interface SlideResult {
  slideCount: number;
  isCaught: boolean;
}

interface ReelWindow {
  top: string;
  middle: string;
  bottom: string;
}

export function calculateSlideResult(
  reelLayout: string[],
  pressedPos: number,
  winningFlag: string,
  maxSlide: number = 4,
): SlideResult {
  if (reelLayout.length === 0) {
    throw new Error('Reel layout must not be empty.');
  }

  if (!Number.isInteger(pressedPos) || pressedPos < 1 || pressedPos > reelLayout.length) {
    throw new Error(`pressedPos must be between 1 and ${reelLayout.length}.`);
  }

  const pressedIndex = pressedPos - 1;

  for (let slide = 0; slide <= maxSlide; slide += 1) {
    const index = (pressedIndex + slide) % reelLayout.length;
    if (reelLayout[index] === winningFlag) {
      return { slideCount: slide, isCaught: true };
    }
  }

  // 取りこぼし時は0コマ（ビタ止まり）として扱う
  return { slideCount: 0, isCaught: false };
}

export class ReelController {
  constructor(private readonly reelLayout: string[]) {}

  private getSymbolAt(index: number): string {
    const symbol = this.reelLayout[index];
    if (symbol === undefined) {
      throw new Error(`Invalid reel index: ${index}`);
    }
    return symbol;
  }

  getSlideCount(pressedPos: number, winningFlag: string): number {
    return calculateSlideResult(this.reelLayout, pressedPos, winningFlag).slideCount;
  }

  getStopIndex(pressedPos: number, winningFlag: string): number {
    const slide = this.getSlideCount(pressedPos, winningFlag);
    const pressedIndex = pressedPos - 1;
    return (pressedIndex + slide) % this.reelLayout.length;
  }

  isCaught(pressedPos: number, winningFlag: string): boolean {
    return calculateSlideResult(this.reelLayout, pressedPos, winningFlag).isCaught;
  }

  private getWindow(stopIndex: number): ReelWindow {
    const topIndex = (stopIndex + this.reelLayout.length - 1) % this.reelLayout.length;
    const bottomIndex = (stopIndex + 1) % this.reelLayout.length;
    return {
      top: this.getSymbolAt(topIndex),
      middle: this.getSymbolAt(stopIndex),
      bottom: this.getSymbolAt(bottomIndex),
    };
  }

  static isWinningOnAnyPayline(
    left: ReelController,
    middle: ReelController,
    right: ReelController,
    leftPressedPos: number,
    middlePressedPos: number,
    rightPressedPos: number,
    winningFlag: string,
  ): boolean {
    const leftStop = left.getStopIndex(leftPressedPos, winningFlag);
    const middleStop = middle.getStopIndex(middlePressedPos, winningFlag);
    const rightStop = right.getStopIndex(rightPressedPos, winningFlag);

    const lw = left.getWindow(leftStop);
    const mw = middle.getWindow(middleStop);
    const rw = right.getWindow(rightStop);

    const paylines: string[][] = [
      [lw.top, mw.top, rw.top],
      [lw.middle, mw.middle, rw.middle],
      [lw.bottom, mw.bottom, rw.bottom],
      [lw.bottom, mw.middle, rw.top],
      [lw.top, mw.middle, rw.bottom],
    ];

    return paylines.some((line) => line.every((symbol) => symbol === winningFlag));
  }

  static hasPatternOnAnyPayline(
    left: ReelController,
    middle: ReelController,
    right: ReelController,
    leftPressedPos: number,
    middlePressedPos: number,
    rightPressedPos: number,
    pattern: [string, string, string],
  ): boolean {
    const leftStop = left.getStopIndex(leftPressedPos, pattern[0]);
    const middleStop = middle.getStopIndex(middlePressedPos, pattern[1]);
    const rightStop = right.getStopIndex(rightPressedPos, pattern[2]);

    const lw = left.getWindow(leftStop);
    const mw = middle.getWindow(middleStop);
    const rw = right.getWindow(rightStop);

    const paylines: string[][] = [
      [lw.top, mw.top, rw.top],
      [lw.middle, mw.middle, rw.middle],
      [lw.bottom, mw.bottom, rw.bottom],
      [lw.bottom, mw.middle, rw.top],
      [lw.top, mw.middle, rw.bottom],
    ];

    return paylines.some((line) => line[0] === pattern[0] && line[1] === pattern[1] && line[2] === pattern[2]);
  }
}
