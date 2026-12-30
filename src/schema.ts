import { xid, z } from 'zod';

const PERSON_NAME_MASK = /^[А-ЯЁ][А-Яа-яЁё -]*$/;

export const GENDERS = ['male', 'female'] as const;

export const profileSchema = z.object({
  lastName: z
    .string()
    .trim()
    .min(1, 'Введите фамилию')
    .regex(PERSON_NAME_MASK, 'Кириллицей, с большой буквы'),
  firstName: z
    .string()
    .trim()
    .min(1, 'Введите имя')
    .regex(PERSON_NAME_MASK, 'Кириллицей, с большой буквы'),
  gender: z
    .string()
    .pipe(z.enum(GENDERS, { error: 'Выберите пол' }))
});

export type ProfileInput = z.input<typeof profileSchema>;
export type ProfileData = z.output<typeof profileSchema>;
