import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Card, message, Typography } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loginUser } from '../store/actions/authActions';
import authService from '../services/authService';
import { LoginCredentials } from '../types/auth';
import styles from './Login.module.scss';

const { Title, Text } = Typography;

const Login: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);
  
  const [emailValid, setEmailValid] = useState(false);
  const [email, setEmail] = useState('');

  // Validar email en tiempo real
  useEffect(() => {
    const isValid = authService.validateEmail(email);
    setEmailValid(isValid);
  }, [email]);

  // Mostrar mensaje de error si existe
  useEffect(() => {
    if (error) {
      message.error(error);
    }
  }, [error]);

  const onFinish = async (values: LoginCredentials) => {
    try {
      await dispatch(loginUser(values)).unwrap();
      //message.success('¡Inicio de sesión exitoso!');
      // La redirección se maneja automáticamente en el componente Navigation
    } catch (error) {
      // El error ya se maneja en el slice
      console.error('Error en login:', error);
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  return (
    <div className={styles.loginContainer}>
      <Card className={styles.loginCard}>
        <div className={styles.loginHeader}>
          <Title level={2} className={styles.loginTitle}>
            Bienvenido
          </Title>
          <Text type="secondary">
            Inicia sesión en tu cuenta
          </Text>
        </div>

        <Form
          form={form}
          name="login"
          onFinish={onFinish}
          layout="vertical"
          size="large"
        >
          <Form.Item
            name="email"
            label="Correo electrónico"
            rules={[
              { required: true, message: 'Por favor ingresa tu correo electrónico' },
              { type: 'email', message: 'Por favor ingresa un correo válido' }
            ]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="correo@ejemplo.com"
              onChange={handleEmailChange}
              status={email && !emailValid ? 'error' : ''}
            />
          </Form.Item>

          <Form.Item
            name="password"
            label="Contraseña"
            rules={[
              { required: true, message: 'Por favor ingresa tu contraseña' },
              { min: 6, message: 'La contraseña debe tener al menos 6 caracteres' }
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Tu contraseña"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              disabled={!emailValid || !email}
              className={styles.loginButton}
            >
              {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
            </Button>
          </Form.Item>
        </Form>

        {email && !emailValid && (
          <div className={styles.errorMessage}>
            <Text type="danger">
              Por favor ingresa un formato de correo válido
            </Text>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Login;
