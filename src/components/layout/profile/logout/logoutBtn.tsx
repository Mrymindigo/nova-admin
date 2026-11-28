import { LuLogOut } from 'react-icons/lu';
import { logout } from '../../../../redux/authSlice';
import { useAppDispatch } from '../../../../redux/hooks';
import { useTranslation } from '../../../../utils/services/useTranslation';
import { LogoutButtonStyled } from './logoutBtnStyle';

export default function LogoutButton() {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();

    return (
        <LogoutButtonStyled type="button" aria-label={t.auth.logout} title={t.auth.logout} onClick={() => dispatch(logout())}>
            <LuLogOut />
        </LogoutButtonStyled>
    );
}