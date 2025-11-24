import { useRef } from 'react';
import ContactsService from '../../services/ContactsService';
import toast from '../../utils/toast';

export default function useNewContact() {
  const contactForm = useRef(null);

  async function handleSubmit(contact) {
    try {
      await ContactsService.createContact(contact);
      contactForm.current.setFieldValues({});
      toast({ type: 'success', text: 'Contato cadastrado com sucesso', duration: 3000 });
    } catch {
      toast({ type: 'danger', text: 'Ocorreu um erro ao cadastrar o contato!' });
    }
  }

  return {
    handleSubmit,
    contactForm
  };
}
