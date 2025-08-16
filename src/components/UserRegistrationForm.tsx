import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Card, message, Typography, Space } from 'antd';
import { UserAddOutlined, MailOutlined, LockOutlined } from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { registerUser } from '../store/actions/userActions';
import { clearRegistrationState } from '../store/slices/userSlice';
import { UserRegistration } from '../types/user';
import styles from './UserRegistrationForm.module.scss';

const { Title, Text } = Typography;

interface UserRegistrationFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

const UserRegistrationForm: React.FC<UserRegistrationFormProps> = ({
  onSuccess,
  onCancel
}) => {
  const dispatch = useAppDispatch();
  const { registrationLoading, registrationError, registrationSuccess } = useAppSelector(
    (state) => state.users
  );

  const [form] = Form.useForm();
  const [isWaiting, setIsWaiting] = useState(false);

  // Limpiar el estado de registro cuando se monta el componente
  useEffect(() => {
    dispatch(clearRegistrationState());
  }, [dispatch]);

  // Mostrar mensajes de éxito o error
  useEffect(() => {
    if (registrationSuccess) {
      //message.success('Usuario registrado exitosamente.');
      form.resetFields();
      setIsWaiting(true);
      
      
      const timer = setTimeout(() => {
        setIsWaiting(false);
        // Limpiar el estado de registro antes de cerrar
        dispatch(clearRegistrationState());
        onSuccess?.();
      }, 3000);
      
      // Cleanup del timer
      return () => clearTimeout(timer);
    }
  }, [registrationSuccess, form, onSuccess, dispatch]);

  useEffect(() => {
    if (registrationError) {
      message.error(registrationError);
    }
  }, [registrationError]);

  const handleSubmit = async (values: UserRegistration) => {
    try {
      await dispatch(registerUser(values)).unwrap();
    } catch (error) {
      // El error ya se maneja en el slice
    }
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  return (
    <Card className={styles.registrationCard}>
      <div className={styles.registrationHeader}>
        <UserAddOutlined className={styles.registrationIcon} />
        <Title level={3} className={styles.registrationTitle}>
          Registrar Nuevo Usuario
        </Title>
      </div>

      <Form
        form={form}
        name="userRegistration"
        onFinish={handleSubmit}
        layout="vertical"
        className={styles.registrationForm}
      >
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Por favor ingresa el email' },
            { validator: (_, value) => {
              if (!value || validateEmail(value)) {
                return Promise.resolve();
              }
              return Promise.reject(new Error('Por favor ingresa un email válido'));
            }}
          ]}
        >
          <Input
            prefix={<MailOutlined />}
            placeholder="ejemplo@correo.com"
            size="large"
            className={styles.formInput}
          />
        </Form.Item>

        <Form.Item
          name="password"
          label="Contraseña"
          rules={[
            { required: true, message: 'Por favor ingresa la contraseña' },
            { min: 6, message: 'La contraseña debe tener al menos 6 caracteres' }
          ]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder="Ingresa tu contraseña"
            size="large"
            className={styles.formInput}
          />
        </Form.Item>

        <Form.Item className={styles.formActions}>
          <Space size="middle">
            <Button
              type="primary"
              htmlType="submit"
              loading={registrationLoading}
              size="large"
              className={styles.submitButton}
            >
              {registrationLoading ? 'Registrando...' : 'Registrar Usuario'}
            </Button>
            {onCancel && (
              <Button
                onClick={onCancel}
                size="large"
                className={styles.cancelButton}
              >
                Cancelar
              </Button>
            )}
          </Space>
        </Form.Item>
      </Form>

              {isWaiting && (
          <div className={styles.waitingInfo}>
            <Text type="warning" strong>
              ⏳ Registrando al usuario...
            </Text>
          </div>
        )}
        
        <div className={styles.registrationInfo}>
          <Text type="secondary">
            El usuario será registrado en el sistema y aparecerá en la lista de usuarios.
          </Text>
        </div>
    </Card>
  );
};

export default UserRegistrationForm;
