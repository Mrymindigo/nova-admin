import { useEffect, useState } from 'react';
import { LuPlus } from 'react-icons/lu';
import UserTable from '../../components/users/UserTable';
import AddUserModal from '../../modals/addUser';
import Pagination from '../../shared/pagination';
import SearchInput from '../../shared/searchInput';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { fetchUsers } from '../../redux/usersSlice';
import { RequestStatus } from '../../types/Enums/RequestStatus';
import { USERS_PAGE_SIZE } from '../../utils/pagination';
import { filterUsers } from '../../utils/services/filterUsers';
import { getTotalPages, paginate } from '../../utils/services/paginate';
import { useTranslation } from '../../utils/services/useTranslation';
import { Wrapper, Toolbar, AddButton, SuccessNotice, EmptyMessage } from './Style';

const NOTICE_DURATION_MS = 4000;

const UserPage = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const users = useAppSelector((state) => state.users.items);
  const status = useAppSelector((state) => state.users.status);

  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  // پیام موفقیت بعد از چند ثانیه محو شود
  useEffect(() => {
    if (!showSuccess) return;
    const timer = setTimeout(() => setShowSuccess(false), NOTICE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [showSuccess]);

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const handleCreated = () => {
    setQuery('');
    setPage(1);
    setIsAddOpen(false);
    setShowSuccess(true);
  };

  if (status === RequestStatus.Idle || status === RequestStatus.Loading) {
    return <p>{t.common.loading}</p>;
  }
  if (status === RequestStatus.Failed) return <p>{t.common.error}</p>;

  const filteredUsers = filterUsers(users, query);
  const totalPages = getTotalPages(filteredUsers.length, USERS_PAGE_SIZE);
  const currentPage = Math.min(page, totalPages);
  const visibleUsers = paginate(filteredUsers, currentPage, USERS_PAGE_SIZE);

  return (
    <Wrapper>
      <Toolbar>
        <SearchInput
          value={query}
          onChange={handleSearchChange}
          placeholder={t.users.searchPlaceholder}
          ariaLabel={t.common.search}
        />
        <AddButton type="button" onClick={() => setIsAddOpen(true)}>
          <LuPlus aria-hidden="true" />
          {t.users.add}
        </AddButton>
      </Toolbar>

      {showSuccess && <SuccessNotice role="status">{t.users.form.success}</SuccessNotice>}

      {users.length === 0 ? (
        <EmptyMessage>{t.users.empty}</EmptyMessage>
      ) : filteredUsers.length === 0 ? (
        <EmptyMessage>{t.users.noResults}</EmptyMessage>
      ) : (
        <>
          <UserTable users={visibleUsers} />
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      {isAddOpen && <AddUserModal onClose={() => setIsAddOpen(false)} onCreated={handleCreated} />}
    </Wrapper>
  );
};

export default UserPage;