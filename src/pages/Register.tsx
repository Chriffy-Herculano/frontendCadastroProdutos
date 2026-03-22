import { useState } from 'react';
import { useMutation } from '@apollo/client/react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { REGISTER_MUTATION } from '../graphql/auth';

type FormData = {
  email: string;
  password: string;
};

type RegisterResponse = {
  register: {
    access_token: string;
    user: {
      id: string;
      email: string;
    };
  };
};

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const [createUser, { loading, error }] =
    useMutation<RegisterResponse>(REGISTER_MUTATION);

  const onSubmit = async (data: FormData) => {
    const res = await createUser({
      variables: { data },
    });

    const token = res.data?.register?.access_token;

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
          <h1>Criar conta</h1>
          <p>Preencha os dados para acessar o sistema.</p>
        </div>

        <form className="form" onSubmit={handleSubmit(onSubmit)}>
          <div className="field">
            <label>Email</label>
            <input
              placeholder="voce@exemplo.com"
              {...register('email', { required: 'Email é obrigatório' })}
            />
            {errors.email && (
              <span className="error-text">{errors.email.message}</span>
            )}
          </div>

          <div className="field">
            <label>Senha</label>
            <div className="password-row">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Crie uma senha"
                {...register('password', {
                  required: 'Senha é obrigatória',
                  minLength: {
                    value: 6,
                    message: 'Mínimo 6 caracteres',
                  },
                })}
              />
              <button
                type="button"
                className="ghost-button"
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>

            {errors.password && (
              <span className="error-text">{errors.password.message}</span>
            )}
          </div>

          {error && (
            <div className="alert error">
              Erro ao cadastrar. Email pode já existir.
            </div>
          )}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Criando...' : 'Cadastrar'}
          </button>

          <p style={{ marginTop: '10px' }}>
            Já tem conta? <Link to="/">Entrar</Link>
          </p>
        </form>
      </div>
    </div>
  );
}