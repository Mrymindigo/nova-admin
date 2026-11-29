import { useState } from 'react';
import Modal from '../../shared/modal';
import UserForm from '../../components/users/UserForm';
import { createUserThunk } from '../../redux/usersSlice';
import { useAppDispatch } from '../../redux/hooks';
import { useTranslation } from '../../utils/services/useTranslation';
import type { NewUser } from '../../types/user';

interface AddUserModalProps {
    onClose: () => void;
    onCreated: () => void;
}

export default function AddUserModal({ onClose, onCreated }: AddUserModalProps) {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const [hasSubmitError, setHasSubmitError] = useState(false);

    const handleSubmit = async (payload: NewUser) => {
        setHasSubmitError(false);
        try {
            await dispatch(createUserThunk(payload)).unwrap();
            onCreated();
        } catch {
            setHasSubmitError(true);
        }
    };

    return (
        <Modal title={t.users.form.title} closeLabel={t.common.close} onClose={onClose}>
            <UserForm hasSubmitError={hasSubmitError} onSubmit={handleSubmit} onCancel={onClose} />
        </Modal>
    );
}