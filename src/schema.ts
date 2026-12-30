import { z } from 'zod';

export const GENDERS = ['male', 'female'] as const;
const PERSON_NAME_MASK = /^[А-ЯЁ][А-Яа-яЁё -]*$/;

const parseDate = (value: string) => {
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date;
};

const isAdult = (value: string) => {
  const birthDate = parseDate(value);
  const today = new Date();
  const dateEighteen = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());

  return dateEighteen >= birthDate;
};

const isNotTooOld = (value: string) => {
  const birthDate = parseDate(value);
  const today = new Date();
  const dateNinety = new Date(today.getFullYear() - 91, today.getMonth(), today.getDate());

  return dateNinety < birthDate;
};

const isConsent = (value: boolean) => value;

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
    .pipe(z.enum(GENDERS, { error: 'Выберите пол' })),
  birthDate: z.iso
    .date('Укажите дату рождения')
    .refine(isAdult, 'Вам должно исполниться 18 лет')
    .refine(isNotTooOld, 'Вы должны быть не старше 90 лет'),
  consent: z
    .boolean()
    .refine(isConsent, 'Необходимо согласие на обработку данных')
});

export type ProfileInput = z.input<typeof profileSchema>;
export type ProfileData = z.output<typeof profileSchema>;
