import { useMemo } from 'react';
import { Formik } from 'formik';
import { Navigate } from 'react-router';
import FormField from '../../shared/formField';
import { loginThunk, selectIsAuthenticated } from '../../redux/authSlice';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { AuthError } from '../../types/Enums/AuthError';
import { RequestStatus } from '../../types/Enums/RequestStatus';
import { RoutePath } from '../../types/Enums/RoutePath';
import { useTranslation } from '../../utils/services/useTranslation';
import { createLoginSchema } from '../../validations/loginSchema';
import { Page, Card, Brand, Title, Form, SubmitButton, ErrorMessage } from './style';

const initialValues = { username: '', password: '' };

const LoginPage = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const status = useAppSelector((state) => state.auth.status);
  const error = useAppSelector((state) => state.auth.error);

  const validationSchema = useMemo(
    () => createLoginSchema({ required: t.validation.required }),
    [t],
  );

  // کاربر وارد شده نباید صفحه ورود را ببیند (بعد از ورود موفق هم همین ریدایرکت اتفاق می‌افتد)
  if (isAuthenticated) return <Navigate to={RoutePath.Products} replace />;

  const errorMessages: Record<AuthError, string> = {
    [AuthError.InvalidCredentials]: t.auth.invalidCredentials,
    [AuthError.Network]: t.auth.networkError,
    [AuthError.Unknown]: t.auth.genericError,
  };

  const isLoading = status === RequestStatus.Loading;

  return (
    <Page>
      <Card>
        <Brand>NOVA</Brand>
        <Title>{t.auth.title}</Title>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={async (values) => {
            await dispatch(loginThunk(values));
          }}
        >
          {({ handleSubmit }) => (
            <Form onSubmit={handleSubmit} noValidate>
              <FormField
                name="username"
                label={t.auth.username}
                placeholder={t.auth.usernamePlaceholder}
                dir="ltr"
              />
              <FormField
                name="password"
                type="password"
                label={t.auth.password}
                placeholder={t.auth.passwordPlaceholder}
                dir="ltr"
              />

              {error && <ErrorMessage role="alert">{errorMessages[error]}</ErrorMessage>}

              <SubmitButton type="submit" disabled={isLoading}>
                {isLoading ? t.auth.loggingIn : t.auth.login}
              </SubmitButton>
            </Form>
          )}
        </Formik>
      </Card>
    </Page>
  );
};

export default LoginPage;