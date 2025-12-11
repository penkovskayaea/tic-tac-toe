import { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { selectCurrentPlayer, selectStatus } from '../../selectors';
import { InformationLayout } from './information-layout';

export class InformationContainer extends Component {
	render() {
		const { status, currentPlayer } = this.props;
		const {
			PLAYER,
			PLAYER_ACTION,
			PLAYER_NAME,
			PLAYER_SIGN,
		} = require('../../constants');

		const playerAction = PLAYER_ACTION[status] || '';
		const playerName = PLAYER_NAME[currentPlayer] || '';
		const playerSign = PLAYER_SIGN[currentPlayer] || '';

		let information = '';

		if (status === 'DRAW') {
			information = '🤝 Ничья! Игра завершена';
		} else if (status === 'WIN') {
			information = `${playerAction} ${playerName} ${playerSign}`;
		} else {
			information = `${playerAction} ${playerName}`;
		}

		return (
			<InformationLayout
				information={information}
				currentPlayerSign={playerSign}
				status={status}
			/>
		);
	}
}

const mapStateToProps = (state) => ({
	status: selectStatus(state),
	currentPlayer: selectCurrentPlayer(state),
});

export const Information = connect(mapStateToProps)(InformationContainer);

InformationContainer.propTypes = {
	status: PropTypes.string.isRequired,
	currentPlayer: PropTypes.string,
};
