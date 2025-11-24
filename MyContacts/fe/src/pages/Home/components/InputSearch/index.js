import PropTypes from 'prop-types';

import { Container } from './styles';

export default function InputSearch({ isVisible, onChange, value }) {
  if (!isVisible) {
    return null;
  }

  return (
    <Container>
      <input
        onChange={onChange}
        value={value}
        type="text"
        placeholder="Pesquisar contato..."
      />
    </Container>
  );
}

InputSearch.propTypes = {
  isVisible: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired
};
