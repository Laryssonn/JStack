import PropTypes from 'prop-types';
import ReactPortal from '../ReactPortal';
import { Overlay, Container, Footer } from './styles';
import Button from '../Button';
import useAnimatedUnMount from '../../hooks/useAnimatedUnMount';

export default function Modal({
  onCancel,
  onConfirm,
  title,
  children,
  cancelLabel = 'Cancelar',
  confirmLabel = 'Confirmar',
  danger = false,
  isLoading = false,
  visible = false
}) {
  const { shouldRender, animatedElementRef } = useAnimatedUnMount(visible);

  if (!shouldRender) {
    return null;
  }

  return (
    <ReactPortal containerId='modal-root'>
      <Overlay ref={animatedElementRef} isLeaving={!visible}>
        <Container danger={danger} isLeaving={!visible}>
          <h1>{title}</h1>
          <div className="modal-body">
            {children}
          </div>
          <Footer>
            <button
              disabled={isLoading}
              type='button'
              onClick={onCancel} className='cancel-button'
            >
              {cancelLabel}
            </button>
            <Button
              isLoading={isLoading}
              onClick={onConfirm}
              type='button'
              danger={danger}
            >
              {confirmLabel}
            </Button>
          </Footer>
        </Container>
      </Overlay>
    </ReactPortal>
  );
}

Modal.propTypes = {
  danger: PropTypes.bool,
  isLoading: PropTypes.bool,
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  cancelLabel: PropTypes.string,
  confirmLabel: PropTypes.string,
  onCancel: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  visible: PropTypes.bool
};
