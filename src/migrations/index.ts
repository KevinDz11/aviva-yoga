import * as migration_20261202_050606_initial from './20261202_050606_initial';

export const migrations = [
  {
    up: migration_20261202_050606_initial.up,
    down: migration_20261202_050606_initial.down,
    name: '20261202_050606_initial'
  },
];
