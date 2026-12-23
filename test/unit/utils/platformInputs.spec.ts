import { describe, expect, it } from 'vitest';
import { userInputs } from '~/utils/platformInputs';

describe('userInputs', () => {
  it('drops inputs the platform fills in', () => {
    const defs = [
      { name: '_server_address' },
      { name: 'number_of_iterations' },
      { name: '_local_data_connector' },
    ];
    expect(userInputs(defs)).toEqual([{ name: 'number_of_iterations' }]);
    expect(userInputs(undefined)).toEqual([]);
  });
});
