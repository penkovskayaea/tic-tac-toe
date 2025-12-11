import { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { FieldLayout } from './field-layout';
import { checkEmptyCell, checkWin } from '../../utils';
import { setCurrentPlayer, setField, setStatus } from '../../actions';
import {
	selectCurrentPlayer,
	selectField,
	selectStatus,
} from '../../selectors';
import { PLAYER } from '../../constants';

export class FieldContainer extends Component {
	handleCellClick = (cellIndex) => {
		const { status, currentPlayer, field, dispatch } = this.props;
		const { PLAYER } = require('../../constants');

		if (
			status === 'WIN' ||
			status === 'DRAW' ||
			field[cellIndex] !== PLAYER.NOBODY
		) {
			return;
		}

		const newField = [...field];
		newField[cellIndex] = currentPlayer;

		dispatch(setField(newField));

		if (checkWin(newField, currentPlayer)) {
			dispatch(setStatus('WIN'));
		} else if (checkEmptyCell(newField)) {
			const newCurrentPlayer =
				currentPlayer === PLAYER.FLOWER ? PLAYER.HEART : PLAYER.FLOWER;
			dispatch(setCurrentPlayer(newCurrentPlayer));
		} else {
			dispatch(setStatus('DRAW'));
		}
	};

	render() {
		const { field, status } = this.props;

		return (
			<FieldLayout
				field={field}
				handleCellClick={this.handleCellClick}
				status={status}
			/>
		);
	}
}

const mapStateToProps = (state) => ({
	status: selectStatus(state),
	currentPlayer: selectCurrentPlayer(state),
	field: selectField(state),
});

export const Field = connect(mapStateToProps)(FieldContainer);

FieldContainer.propTypes = {
	status: PropTypes.string.isRequired,
	currentPlayer: PropTypes.string,
	field: PropTypes.array.isRequired,
	dispatch: PropTypes.func.isRequired,
};
