export enum AppSection {
  COUNTDOWN = 'COUNTDOWN',
  INTRO = 'INTRO',
  POLAROID = 'POLAROID',
  LETTER = 'LETTER',
  WISH = 'WISH',
  CLOSING = 'CLOSING'
}

export interface SectionProps {
  onNext: () => void;
}