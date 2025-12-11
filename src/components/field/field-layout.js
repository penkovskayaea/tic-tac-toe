import { Component } from 'react';
import PropTypes from 'prop-types';
import { PLAYER, PLAYER_SIGN } from '../../constants';

export class FieldLayout extends Component {
	render() {
		const { field, handleCellClick, status } = this.props;
		const { PLAYER, PLAYER_SIGN } = require('../../constants');

		return (
			<div className="grid grid-cols-3 gap-2 my-6 bg-pink-100 p-4 rounded-2xl shadow-lg">
				{field.map((cellPlayer, index) => {
					const isDisabled = cellPlayer !== PLAYER.NOBODY || status !== 'TURN';

					return (
						<button
							key={index}
							className={`
                w-20 h-20 md:w-24 md:h-24
                flex items-center justify-center
                text-4xl md:text-5xl
                rounded-xl transition-all duration-300
                ${
									isDisabled
										? 'bg-pink-50 cursor-not-allowed opacity-80'
										: 'bg-white hover:bg-pink-50 hover:scale-105 active:scale-95'
								}
                ${
									cellPlayer === PLAYER.FLOWER
										? 'text-pink-600'
										: cellPlayer === PLAYER.HEART
										? 'text-rose-500'
										: ''
								}
                border-2 ${isDisabled ? 'border-pink-200' : 'border-pink-300'}
                shadow-md hover:shadow-lg
              `}
							onClick={() => handleCellClick(index)}
							disabled={isDisabled}
							aria-label={`Клетка ${index + 1}, ${
								cellPlayer ? 'занята' : 'пустая'
							}`}
						>
							<span className="transition-transform duration-300 hover:scale-110">
								{PLAYER_SIGN[cellPlayer] || ''}
							</span>
						</button>
					);
				})}
			</div>
		);
	}
}

FieldLayout.propTypes = {
	field: PropTypes.array.isRequired,
	handleCellClick: PropTypes.func.isRequired,
	status: PropTypes.string.isRequired,
};
