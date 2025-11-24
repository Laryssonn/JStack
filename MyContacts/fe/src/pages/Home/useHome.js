import { useEffect, useMemo, useState, useCallback, useDeferredValue } from 'react';
import toast from '../../utils/toast';
import ContactsService from '../../services/ContactsService';
import useSafeAsyncState from '../../hooks/useAsyncSafeState';
import Card from '../../components/Card';

export default function useHome() {
  const [contacts, setContacts] = useSafeAsyncState([]);
  const [orderBy, setOrderBy] = useState('asc');
  const [searchTerm, setsearchTerm] = useState('');
  const [isLoading, setIsLoading] = useSafeAsyncState(true);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);
  const [hasError, setHasError] = useSafeAsyncState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [contactBeingDeleted, setContactBeingDeleted] = useState(null);
  const deferredSearchTerm = useDeferredValue(searchTerm);

  const filteredContacts = useMemo(() => contacts.filter((contact) => (
    contact.name.toUpperCase().includes(deferredSearchTerm.toUpperCase())
  )), [contacts, deferredSearchTerm]);

  const contacsIsEmpty = useMemo(() => contacts.length < 1, [contacts]);

  const loadContacts = useCallback(async (signal) => {
    try {
      setIsLoading(true);
      const contactsList = await ContactsService.listContacts(orderBy, signal);
      setContacts(contactsList);
      setHasError(false);
    } catch {
      setHasError(true);
      setContacts([]);
    } finally {
      setIsLoading(false);
    }
  }, [orderBy]);

  useEffect(() => {
    const controller = new AbortController();
    loadContacts(controller.signal);

    return () => {
      controller.abort();
    };
  }, [loadContacts]);

  const handleToggleOrderBy = useCallback(() => {
    setOrderBy((prevState) => (prevState === 'asc' ? 'desc' : 'asc'));
  }, []);

  const handleDeleteContact = useCallback((contact) => {
    setContactBeingDeleted(contact);
    setIsDelete(true);
  }, []);

  function handleCloseDeleteModal() {
    setIsDelete(false);
    setContactBeingDeleted(null);
  }

  async function handleConfirmDeleteContact() {
    try {
      setIsLoadingDelete(true);

      await ContactsService.deleteContact(contactBeingDeleted.id);

      setContacts((prevState) => (
        prevState.filter((contact) => contact.id !== contactBeingDeleted.id)
      ));

      handleCloseDeleteModal();

      toast({ type: 'success', text: 'Contato deletado com sucesso', duration: 3000 });
    } catch {
      toast({ type: 'danger', text: 'Ocorreu um erro ao deletar o contato' });
    } finally {
      setIsLoadingDelete(false);
    }
  }

  function handleSearchTermChange({ target }) {
    setsearchTerm(target.value);
  }

  function handleTryAgain() {
    loadContacts();
  }

  const renderContatcts = useCallback(() => (
    filteredContacts.map((contact) => (
      <Card
        key={contact.id}
        contact={contact}
        onDelete={() => handleDeleteContact(contact)}
      />
    ))
  ), [filteredContacts]);

  return {
    isLoadingDelete,
    isLoading,
    isDelete,
    contactBeingDeleted,
    filteredContacts,
    handleCloseDeleteModal,
    handleConfirmDeleteContact,
    contacsIsEmpty,
    handleSearchTermChange,
    searchTerm,
    orderBy,
    hasError,
    handleTryAgain,
    renderContatcts,
    handleToggleOrderBy
  };
}
