import { JwtAuthGuard } from './jwt.auth.guard';

describe('JwtAuthGuardTs', () => {
  it('should be defined', () => {
    expect(new JwtAuthGuard()).toBeDefined();
  });
});
