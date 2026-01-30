export const enum Direction {
  trezoaneon = 'trezoaneon',
  trezoa = 'trezoa'
}

export const enum StepType {
  source = 'source',
  target = 'target',
  confirm = 'confirm',
}

export interface Curriencies {
  [Direction.trezoaneon]: number;
  [Direction.trezoa]: number;
  loading?: boolean;
}
