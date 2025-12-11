import { Component } from 'react';
import PropTypes from 'prop-types';
import { STATUS } from '../../constants';

export class InformationLayout extends Component {
	render() {
		const { information, currentPlayerSign, status } = this.props;

		const isGameActive = status === STATUS.TURN;

		return (
			<div
				className={`
        text-center p-4 mb-4 rounded-2xl transition-all duration-500
        ${
					isGameActive
						? 'bg-gradient-to-r from-pink-100 to-rose-100'
						: 'bg-gradient-to-r from-pink-200 to-rose-200 animate-pulse'
				}
        shadow-lg
      `}
			>
				<div className="text-2xl md:text-3xl font-bold text-pink-800 mb-2">
					{information}
				</div>

				{isGameActive && (
					<div className="text-lg text-pink-600">
						<span className="font-semibold">Следующий ход: </span>
						<span className="text-2xl animate-bounce inline-block">
							{currentPlayerSign}
						</span>
					</div>
				)}

				{status === STATUS.WIN && (
					<div className="mt-2 text-xl text-rose-600 font-bold">
						🎉 Поздравляем! 🎉
					</div>
				)}
			</div>
		);
	}
}

InformationLayout.propTypes = {
	information: PropTypes.string.isRequired,
	currentPlayerSign: PropTypes.string.isRequired,
	status: PropTypes.string.isRequired,
};
