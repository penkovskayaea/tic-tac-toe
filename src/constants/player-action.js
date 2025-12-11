import { STATUS } from './status';

export const PLAYER_ACTION = {
	[STATUS.TURN]: 'Сейчас ходит',
	[STATUS.WIN]: 'Победил',
	[STATUS.DRAW]: 'Ничья!',
};
