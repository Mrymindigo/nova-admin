import type { User } from '../../types/user';

export const getNextUserId = (users: User[]): number =>
    Math.max(0, ...users.map((user) => user.id)) + 1;