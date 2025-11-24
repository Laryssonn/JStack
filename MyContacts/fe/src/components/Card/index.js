import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { Container } from './styles';
import trash from '../../assets/images/icons/trash.svg';
import edit from '../../assets/images/icons/edit.svg';

export default function Card({ contact, onDelete }) {
  return (
    <Container>
      <div className='info'>
        <div className='contact-name'>
          <strong> { contact.name }</strong>
          { contact.category.name && <small>{ contact.category.name }</small> }
        </div>
        <span>{ contact.email }</span>
        <span>{ contact.phone }</span>
      </div>

      <div className='actions'>
        <Link to={`/edit/${contact.id}`}>
          <img src={edit} alt='Edit'/>
        </Link>
        <button onClick={onDelete} type="button">
          <img src={trash} alt='Delete'/>
        </button>
      </div>
    </Container>
  );
}

Card.propTypes = {
  contact: PropTypes.object.isRequired
};
