import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';

import ContactsService from '../../services/ContactsService';
import toast from '../../utils/toast';
import useSafeAsyncAction from '../../hooks/useSafeAsyncAction';

export default function useEditContact() {
  const [isLoading, setIsLoading] = useState(true);
  const [contactName, setContactName] = useState('');
  const navigate = useNavigate();

  const { id } = useParams();
  const contactFormRef = useRef(null);
  const safeAsyncAtion = useSafeAsyncAction();

  useEffect(() => {
    async function loadContact() {
      try {
        const contact = await ContactsService.getContact(id);
        safeAsyncAtion(() => {
          contactFormRef.current.setFieldValues(contact);
          setContactName(contact.name);
          setIsLoading(false);
        });
      } catch {
        safeAsyncAtion(() => {
          navigate('/', { replace: true });
          toast({ type: 'danger', text: 'Contato não encontrado' });
        });
      }
    }

    loadContact();
  }, [id, navigate, safeAsyncAtion]);

  async function handleSubmit(formData) {
    try {
      const contactData = await ContactsService.updateContact(id, formData);
      setContactName(contactData.name);
      toast({ type: 'success', text: 'Contato atualizado com sucesso', duration: 3000 });
    } catch {
      toast({ type: 'danger', text: 'Ocorreu um erro ao atualizar o contato!' });
    }
  }

  return {
    isLoading,
    contactName,
    handleSubmit,
    contactFormRef
  };
}
