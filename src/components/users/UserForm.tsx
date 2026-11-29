import { useMemo } from 'react';
import { Formik } from 'formik';
import FormField from '../../shared/formField';
import {
    FormBody,
    SubmitError,
    Footer,
    CancelButton,
    SubmitButton,
} from '../../shared/formLayout/Style';
import { createUserSchema } from '../../validations/userSchema';
import { EMPTY_USER_FORM } from '../../utils/constants/userForm';
import { useTranslation } from '../../utils/services/useTranslation';
import type { NewUser } from '../../types/user';

interface UserFormProps {
    hasSubmitError: boolean;
    onSubmit: (payload: NewUser) => Promise<void>;
    onCancel: () => void;
}

export default function UserForm({ hasSubmitError, onSubmit, onCancel }: UserFormProps) {
    const { t } = useTranslation();
    const validationSchema = useMemo(() => createUserSchema(t), [t]);

    return (
        <Formik
            initialValues={EMPTY_USER_FORM}
            validationSchema={validationSchema}
            onSubmit={async (values) => {
                await onSubmit({
                    firstname: values.firstname.trim(),
                    lastname: values.lastname.trim(),
                    username: values.username.trim(),
                    email: values.email.trim(),
                    password: values.password,
                    phone: values.phone.trim(),
                });
            }}
        >
            {({ handleSubmit, isSubmitting }) => (
                <FormBody onSubmit={handleSubmit} noValidate>
                    <FormField
                        name="firstname"
                        label={t.users.form.fields.firstname}
                        placeholder={t.users.form.placeholders.firstname}
                    />
                    <FormField
                        name="lastname"
                        label={t.users.form.fields.lastname}
                        placeholder={t.users.form.placeholders.lastname}
                    />
                    <FormField
                        name="username"
                        dir="ltr"
                        label={t.users.form.fields.username}
                        placeholder={t.users.form.placeholders.username}
                    />
                    <FormField
                        name="email"
                        type="email"
                        dir="ltr"
                        label={t.users.form.fields.email}
                        placeholder={t.users.form.placeholders.email}
                    />
                    <FormField
                        name="password"
                        type="password"
                        dir="ltr"
                        label={t.users.form.fields.password}
                        placeholder={t.users.form.placeholders.password}
                    />
                    <FormField
                        name="phone"
                        type="tel"
                        dir="ltr"
                        label={t.users.form.fields.phone}
                        placeholder={t.users.form.placeholders.phone}
                    />

                    {hasSubmitError && <SubmitError role="alert">{t.users.form.error}</SubmitError>}

                    <Footer>
                        <CancelButton type="button" onClick={onCancel} disabled={isSubmitting}>
                            {t.common.cancel}
                        </CancelButton>
                        <SubmitButton type="submit" disabled={isSubmitting}>
                            {isSubmitting ? t.users.form.submitting : t.users.form.submit}
                        </SubmitButton>
                    </Footer>
                </FormBody>
            )}
        </Formik>
    );
}