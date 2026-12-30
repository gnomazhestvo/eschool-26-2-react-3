import type { ProfileData, ProfileInput } from "../schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema } from "../schema";
import { TextField } from "./TextField";
import './ProfileForm.css';
import { RadioGroup } from "./RadioGroup";
import { CheckboxField } from "./CheckboxField";

const EMPTY_PROFILE: ProfileInput = {
  lastName: '',
  firstName: '',

  gender: '',
  birthDate: '',

  consent: false
};

export function ProfileForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileInput, unknown, ProfileData>({
    resolver: zodResolver(profileSchema),
    defaultValues: EMPTY_PROFILE,
  });

  const onSubmit = (data: ProfileData) => {
    console.log(data);
  };

  return (
    <form
      className="profile-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate>
      <TextField
        id='lastName'
        label='Фамилия'
        error={errors.lastName?.message}
        {...register('lastName')}
      />
      <TextField
        id='firstName'
        label='Имя'
        error={errors.firstName?.message}
        {...register('firstName')}
      />
      <RadioGroup
        legend='Пол'
        options={[
          { value: 'male', label: 'Мужской' },
          { value: 'female', label: 'Женский' },
        ]}
        error={errors.gender?.message}
        {...register('gender')}
      />
      <TextField
        id='birthDate'
        label='Дата рождения'
        error={errors.birthDate?.message}
        type="date"
        {...register('birthDate')}
      />
      <CheckboxField
        id='consent'
        label='Согласие на обработку персональных данных'
        error={errors.consent?.message}
        {...register('consent')}
      />
      <button className="submit-btn" type="submit">Отправить</button>
    </form>
  );
}
