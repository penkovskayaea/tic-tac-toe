import { Component } from 'react';
import PropTypes from 'prop-types';
import { Field, Information } from './components';
import { STATUS } from './constants';

export class GameLayout extends Component {
	render() {
		const { handleRestart, status } = this.props;
		const isGameOver = status !== STATUS.TURN;

		return (
			<div className="flex flex-col items-center p-6 max-w-md mx-auto">
				<h1 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
					❀ Крестики-Нолики ❤
				</h1>

				<p className="text-pink-700 text-center mb-4">
					Цветочек ❀ против Сердечка ❤
				</p>

				<Information />
				<Field />

				<button
					className={`
            px-8 py-3 rounded-full font-bold text-lg
            transition-all duration-300 transform
            ${
							isGameOver
								? 'animate-pulse bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xl'
								: 'bg-pink-100 text-pink-700 border-2 border-pink-300 hover:bg-pink-200'
						}
            hover:scale-105 active:scale-95
            shadow-lg hover:shadow-xl
          `}
					onClick={handleRestart}
				>
					{isGameOver ? '🎮 Играть снова' : '🔄 Начать заново'}
				</button>

				<div className="mt-8 text-center text-pink-600">
					<div className="flex justify-center items-center space-x-4 mb-2">
						<div className="flex items-center">
							<span className="text-2xl mr-2">❀</span>
							<span>Цветочек</span>
						</div>
						<div className="flex items-center">
							<span className="text-2xl mr-2">❤</span>
							<span>Сердечко</span>
						</div>
					</div>
					<p className="text-sm opacity-75">Сделано с любовью 💖</p>
				</div>
			</div>
		);
	}
}

GameLayout.propTypes = {
	handleRestart: PropTypes.func.isRequired,
	status: PropTypes.string.isRequired,
};
