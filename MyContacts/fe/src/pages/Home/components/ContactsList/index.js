import PropTypes from 'prop-types';

import { memo } from 'react';
import { Header } from './styles';
import arrow from '../../../../assets/images/icons/arrow.svg';

function ContactsList({
  orderBy,
  onToggleOrderBy,
  renderContatcts
}) {
  return (
    <>
      <Header $orderBy={orderBy}>
        <button onClick={onToggleOrderBy} type='button'>
          <span>
            Nome
          </span>
          <img src={arrow}/>
        </button>
      </Header>
      {renderContatcts()}
    </>
  );
}

ContactsList.propTypes = {
  orderBy: PropTypes.string.isRequired,
  onToggleOrderBy: PropTypes.func.isRequired,
  renderContatcts: PropTypes.func.isRequired
};

export default memo(ContactsList);
