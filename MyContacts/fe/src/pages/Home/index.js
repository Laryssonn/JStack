import { Container } from './styles';

import useHome from './useHome';

import Loader from '../../components/Loader';
import Modal from '../../components/Modal';

import InputSearch from './components/InputSearch';
import Header from './components/Header';
import ErrorStatus from './components/ErrorStatus';
import EmptyList from './components/EmptyList';
import SearchNotFound from './components/SearchNotFound';
import ContactsList from './components/ContactsList';

export default function Home() {
  const {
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
  } = useHome();

  const hasContacts = !contacsIsEmpty;
  const isListEmpty = !hasError && !isLoading && contacsIsEmpty;
  const isSearchEmpty = !hasError && hasContacts && filteredContacts.length < 1;

  return (
    <Container>
        <Loader isLoading={isLoading}/>

        <InputSearch
          isVisible={hasContacts}
          value={searchTerm}
          onChange={handleSearchTermChange}
        />

        <Header
          hasError={hasError}
          hasContacts={hasContacts}
          qtyOfFilteredContacts={filteredContacts.length}
        />

        {hasError && <ErrorStatus onTryAgain={handleTryAgain}/>}
        {isListEmpty && <EmptyList/> }
        {isSearchEmpty && <SearchNotFound searchTerm={searchTerm}/>}

      {hasContacts && (
        <>
          <ContactsList
            orderBy={orderBy}
            onToggleOrderBy={handleToggleOrderBy}
            renderContatcts={renderContatcts}
          />

          <Modal
            isLoading={isLoadingDelete}
            danger
            title={
              `Tem certeza que deseja excluir o contato "${contactBeingDeleted?.name}"?`
            }
            onCancel={handleCloseDeleteModal}
            onConfirm={handleConfirmDeleteContact}
            confirmLabel='Deletar'
            visible={isDelete}
          >
            <p> Esta ação não poderá ser desfeita</p>
          </Modal>
        </>
      )}
    </Container>
  );
}
