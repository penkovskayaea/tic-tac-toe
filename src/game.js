import { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { GameLayout } from './game-layout';
import { RESTART_GAME } from './actions';
import { selectStatus } from './selectors';

export class GameContainer extends Component {
	render() {
		return (
			<GameLayout
				handleRestart={this.props.handleRestart}
				status={this.props.status}
			/>
		);
	}
}

const mapStateToProps = (state) => ({
	status: selectStatus(state),
});

const mapDispatchToProps = (dispatch) => ({
	handleRestart: () => dispatch(RESTART_GAME),
});

export const Game = connect(mapStateToProps, mapDispatchToProps)(GameContainer);

GameContainer.propTypes = {
	handleRestart: PropTypes.func.isRequired,
	status: PropTypes.string.isRequired,
};
