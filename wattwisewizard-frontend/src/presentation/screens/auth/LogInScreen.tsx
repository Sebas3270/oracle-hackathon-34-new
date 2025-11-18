import { Button, Input } from '@heroui/react'
import { MainLayout } from '../../layouts/MainLayout'
import { useState } from 'react';
import { useAuthStore } from '../../context/auth.store';
import { useNavigate } from 'react-router';

export const LogInScreen = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const { login } = useAuthStore();

  const handleForm = async () => {
    const succeded = await login(email, password);
    if(succeded){
      navigate('/addresses');
    }
  }

  return (
    <MainLayout showBackground={false}>
      <div className={'flex h-screen md:grid grid-rows-1 grid-cols-2'}>
        <div className={'hidden md:block z-0 h-screen brightness-50'}>
          <img
            src={"/solar_panels_login.webp"}
            alt="login-cover"
            className="w-full h-full object-cover rounded-3xl"
          />
        </div>

        <div className={'flex flex-col justify-center h-full w-full px-6'}>

          <h1 className={'font-bold text-3xl mb-4'}>Wattwise Wizard</h1>
          <h1 className={'text-xl mb-4'}>Log in</h1>

          <form
            className={'space-y-3'}
          >
            <div>
              <Input
                onValueChange={value => setEmail(value)}
                value={email}
                type={'email'}
                placeholder={'Email'}
                required
              />
            </div>
            <div>
              <Input
                onValueChange={value => setPassword(value)}
                value={password}
                type={'password'}
                placeholder={'Password'}
                required
              />
            </div>
            <Button
              color={'primary'}
              className={'w-full'}
              onPress={handleForm}
            >
              Log In
            </Button>
          </form>
        </div>

      </div>
    </MainLayout>
  )
}
