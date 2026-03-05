/// <reference types="cypress" />

declare namespace Mocha {
  interface Suite {
    timeout(ms: number | string): this;
  }
  interface Test {
    timeout(ms: number | string): this;
  }
}

declare const describe: {
  (suiteTitle: string, suiteFn: () => void): Mocha.Suite;
  only(suiteTitle: string, suiteFn: () => void): Mocha.Suite;
  skip(suiteTitle: string, suiteFn: () => void): Mocha.Suite;
};

declare const it: {
  (testTitle: string, testFn: () => void | Promise<void>): Mocha.Test;
  only(testTitle: string, testFn: () => void | Promise<void>): Mocha.Test;
  skip(testTitle: string, testFn: () => void | Promise<void>): Mocha.Test;
};

declare const beforeEach: (fn: () => void | Promise<void>) => void;
declare const before: (fn: () => void | Promise<void>) => void;
declare const afterEach: (fn: () => void | Promise<void>) => void;
declare const after: (fn: () => void | Promise<void>) => void;
