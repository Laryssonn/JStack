import { useState, useRef, useImperativeHandle, useEffect } from 'react';
import isEmailValid from '../../utils/isEmailValid';
import formatPhone from '../../utils/formatPhone';
import useErros from '../../hooks/useErros';
import CategoriesService from '../../services/CategoriesService';
import useSafeAsyncState from '../../hooks/useAsyncSafeState';

export default function useContactForm(onSubmit, ref) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [categoryId, setcategoryId] = useState('');
  const [categories, setCategories] = useSafeAsyncState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useSafeAsyncState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const emailInput = useRef(null);

  const {
    errors,
    setError,
    removeError,
    getErrorMessageByFieldName
  } = useErros();

  const isFormValid = (name && errors.length === 0);

  async function loadCategories(signal) {
    try {
      const categoriesList = await CategoriesService.listCategories(signal);
      setCategories(categoriesList);
    } finally {
      setIsLoadingCategories(false);
    }
  }

  useImperativeHandle(ref, () => ({
    setFieldValues: (contact) => {
      setName(contact.name ?? '');
      emailInput.current.value = contact.email ?? '';
      setPhone(formatPhone(contact.phone ?? ''));
      setcategoryId(contact.category?.id ?? '');
    }
  }), [ref]);

  useEffect(() => {
    const controller = new AbortController();
    loadCategories(controller.signal);

    return () => {
      controller.abort();
    };
  }, [setCategories, setIsLoadingCategories]);

  function handleEmailChange() {
    if (emailInput.current.value && !isEmailValid(emailInput.current.value)) {
      setError({ field: 'email', message: 'E-mail inválido' });
    } else {
      removeError('email');
    }
  }

  function handleNameChange({ target }) {
    setName(target.value);

    if (!target.value) {
      setError({ field: 'name', message: 'Nome é obrigatório' });
    } else {
      removeError('name');
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setIsSubmitting(true);

    await onSubmit({
      name,
      email: emailInput.current.value,
      phone,
      categoryId
    });

    setIsSubmitting(false);
  }

  function handlePhoneChange({ target }) {
    setPhone(formatPhone(target.value));
  }

  function renderOptionsCategory() {
    return categories.map((category) => (
      <option key={category.id} value={category.id}> {category.name}</option>
    ));
  }

  return {
    handleSubmit,
    getErrorMessageByFieldName,
    name,
    isSubmitting,
    handleNameChange,
    emailInput,
    handleEmailChange,
    phone,
    handlePhoneChange,
    isLoadingCategories,
    categoryId,
    setcategoryId,
    renderOptionsCategory,
    isFormValid
  };
}
