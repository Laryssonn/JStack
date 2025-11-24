import ContactForm from '../../components/ContactForm';
import PageHeader from '../PageHeader';
import useNewContact from './useNewContact';

export default function NewContact() {
  const { handleSubmit, contactForm } = useNewContact();

  return (
    <>
      <PageHeader title="Novo contato" />
      <ContactForm ref={contactForm} onSubmit={handleSubmit} buttonLabel='Cadastrar'/>
    </>
  );
}
