import { forwardRef } from 'react';

import PropTypes from 'prop-types';
import FormGroup from '../FormGroup';
import Input from '../Input';
import Select from '../Select';
import Button from '../Button';
import { Form, ButtonContainer } from './styles';
import useContactForm from './useContactForm';

const ContactForm = forwardRef(({ buttonLabel, onSubmit }, ref) => {
  const {
    handleSubmit,
    isSubmitting,
    getErrorMessageByFieldName,
    name,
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
  } = useContactForm(onSubmit, ref);

  return (
    <Form onSubmit={handleSubmit} noValidate>
      <FormGroup error={getErrorMessageByFieldName('name')}>
        <Input
          error={getErrorMessageByFieldName('name')}
          placeholder='Nome *'
          value={name}
          disabled={isSubmitting}
          onChange={handleNameChange}
        />
      </FormGroup>

      <FormGroup error={getErrorMessageByFieldName('email')}>
        <Input
          type="email"
          error={getErrorMessageByFieldName('email')}
          ref={emailInput}
          disabled={isSubmitting}
          placeholder='E-mail'
          onBlur={handleEmailChange}
        />
      </FormGroup>

      <FormGroup>
        <Input
          placeholder='Telefone'
          value={phone}
          disabled={isSubmitting}
          onChange={handlePhoneChange}
          maxLength='15'
        />
      </FormGroup>

      <FormGroup isLoading={isLoadingCategories}>
        <Select
          value={categoryId}
          onChange={({ target }) => setcategoryId(target.value)}
          disabled={isLoadingCategories || isSubmitting}
        >
          <option value='' defaultValue> Categoria</option>
          {renderOptionsCategory()}
        </Select>
      </FormGroup>

      <ButtonContainer>
        <Button
          type='submit'
          disabled={!isFormValid}
          isLoading={isSubmitting}
        >
         {buttonLabel}
        </Button>
      </ButtonContainer>
    </Form>
  );
});

ContactForm.propTypes = {
  buttonLabel: PropTypes.string.isRequired,
  onSubmit: PropTypes.func.isRequired
};

export default ContactForm;
