import { jest } from '@jest/globals';
import { Command } from 'commander';
import {
  addYearOptions,
  buildDatasetOutput,
  installInterruptHandler,
  parseSeasonRange,
} from '../cli/shared.js';
import { WIKIPEDIA_DEFAULT_OUTPUT_DIR } from '../config.js';

test('a partial year override retains the configured end and default output directory', () => {
  const defaults = addYearOptions(new Command()).opts();
  expect(defaults).toMatchObject({
    start: '1888',
    end: '2000',
    output: WIKIPEDIA_DEFAULT_OUTPUT_DIR,
  });
  expect(parseSeasonRange({ start: '1910' }, defaults)).toEqual({ startYear: 1910, endYear: 2000 });
  expect(parseSeasonRange({}, defaults).startYear).toBe(1888);
  expect(buildDatasetOutput('overview')).toBe(buildDatasetOutput('overview', defaults.output));
});

test('the SIGINT handler reports that progress was saved and exits successfully', () => {
  const subscribe = jest.spyOn(process, 'on').mockImplementation(() => process);
  const exit = jest.spyOn(process, 'exit').mockImplementation(() => {});
  const log = jest.spyOn(console, 'log').mockImplementation(() => {});
  try {
    installInterruptHandler();
    const handler = subscribe.mock.calls.find(([event]) => event === 'SIGINT')[1];
    handler();
    expect(log).toHaveBeenCalledWith(expect.stringMatching(/last entry saved/i));
    expect(exit).toHaveBeenCalledWith(0);
  } finally {
    jest.restoreAllMocks();
  }
});
