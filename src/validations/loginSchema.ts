import * as Yup from 'yup';

interface LoginMessages {
    required: string;
}

export const createLoginSchema = (messages: LoginMessages) =>
    Yup.object({
        username: Yup.string().trim().required(messages.required),
        password: Yup.string().required(messages.required),
    });