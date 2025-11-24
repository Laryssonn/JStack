import PropTypes from 'prop-types';
import Spinner from '../Spinner';
import { StyledButton } from './styles';

export default function Button({ type = 'button', children, disabled = false, isLoading = false, danger = false, onClick }) {
  return (
    <StyledButton
      type={type}
      disabled={disabled || isLoading}
      danger={danger.toString()}
      onClick={onClick}
    >
      { !isLoading && children }
      { isLoading && <Spinner size={16}/> }
    </StyledButton>
  );
}

Button.prototypes = {
  type: PropTypes.string,
  disabled: PropTypes.bool,
  isLoading: PropTypes.bool,
  children: PropTypes.node.isRequired,
  danger: PropTypes.bool,
  onClick: PropTypes.func
};
