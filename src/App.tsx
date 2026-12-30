import './App.css'
import { ProfileForm } from './components/ProfileForm';
import { profileSchema } from './schema';

console.log(profileSchema.safeParse({
  lastName: 'Корсаков'
}));

function App() {

  return (
    <>
      <h1>Анкета</h1>
      <ProfileForm />
    </>
  )
}

export default App;
