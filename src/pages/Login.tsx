import { useState } from 'react';
import { useMutation } from '@apollo/client/react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { LOGIN_MUTATION } from '../graphql/auth';

type FormData = {
  email: string;
  password: string;
};

type LoginResponse = {
  login: {
    access_token: string;
    user: {
      id: string;
      email: string;
    };
  };
};

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const [login, { loading, error }] =
    useMutation<LoginResponse>(LOGIN_MUTATION);

  const onSubmit = async (data: FormData) => {
    const res = await login({
      variables: {
        data,
      },
    });

    const token = res.data?.login?.access_token;

    if (token) {
      localStorage.setItem('token', token);
      navigate('/produtos');
    }
  };

  return (
    <div className="auth-page">
      <div className="card auth-card">
        <div className="auth-header">
          <p className="badge">Sistema de Produtos</p>
          <h1>Entrar na sua conta</h1>
          <p>Use seu email e senha para acessar o painel.</p>
        </div>

        <form className="form" onSubmit={handleSubmit(onSubmit)}>
          <div className="field">
            <label>Email</label>
            <input
              placeholder="voce@exemplo.com"
              {...register('email', { required: 'Email é obrigatório' })}
            />
            {errors.email && <span>{errors.email.message}</span>}
          </div>

          <div className="field">
            <label>Senha</label>
            <div className="password-row">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Sua senha"
                {...register('password', { required: 'Senha é obrigatória' })}
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>
            {errors.password && <span>{errors.password.message}</span>}
          </div>

          {error && <div>Falha ao fazer login.</div>}

          <button type="submit" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>

          <p style={{ marginTop: '10px' }}>
            Não tem conta? <Link to="/register">Cadastrar</Link>
          </p>
        </form>
      </div>
    </div>
  );
}