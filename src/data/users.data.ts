import { UserCredentials } from '../types/auth.types';
import { ENV } from '@utils/env';
export const USERS = {
  standard: {
    username: ENV.sauceUsername,
    password: ENV.saucePassword,
  },
  lockedOut: {
    username: 'locked_out_user',
    password: ENV.saucePassword,
  },
  invalid: {
    username: 'invalid_user',
    password: 'wrong_password',
  },
} satisfies Record<string, UserCredentials>;
export const LOGIN_ERRORS = {
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials:
    'Epic sadface: Username and password do not match any user in this service',
} as const;