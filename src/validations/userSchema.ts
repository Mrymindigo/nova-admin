import * as Yup from 'yup';
import type { Dictionary } from '../dictionary';
import { interpolate } from '../utils/services/translate';

export const createUserSchema = (t: Dictionary) =>
    Yup.object({
        firstname: Yup.string()
            .trim()
            .required(t.validation.required)
            .min(2, interpolate(t.validation.minLength, { min: 2 })),

        lastname: Yup.string()
            .trim()
            .required(t.validation.required)
            .min(2, interpolate(t.validation.minLength, { min: 2 })),

        username: Yup.string()
            .trim()
            .required(t.validation.required)
            .min(3, interpolate(t.validation.minLength, { min: 3 })),

        email: Yup.string().trim().required(t.validation.required).email(t.validation.invalidEmail),

        password: Yup.string()
            .required(t.validation.required)
            .min(6, interpolate(t.validation.minLength, { min: 6 })),

        phone: Yup.string()
            .trim()
            .required(t.validation.required)
            .matches(/^[0-9+\-\s()]{7,20}$/, {
                message: t.validation.invalidPhone,
                excludeEmptyString: true,
            }),
    });