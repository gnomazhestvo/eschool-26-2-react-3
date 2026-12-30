import { type ProfileData, type ProfileInput } from "../schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema } from "../schema";
import { TextField } from "./TextField";

const EMPTY_PROFILE: ProfileInput = {
   lastName: '',
   firstName: '',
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
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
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
      <button type="submit">Отправить</button>
    </form>
  );
}
