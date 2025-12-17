import React, { useMemo, useState } from 'react';
import styles from './Card.module.css';

import {
  Box,
  Flex,
  Stack,
  Field,
  Input,
  Button,
} from '@chakra-ui/react';

import { type Options, passwordStrength } from 'check-password-strength';
import {
  PasswordInput,
  PasswordStrengthMeter,
} from '../ui/password-input';

import type { CardProps } from './types.ts';

// Regras de força da senha usadas pelo passwordStrength
const strengthOptions: Options<string> = [
  { id: 1, value: 'weak',        minDiversity: 0, minLength: 0 },
  { id: 2, value: 'medium',      minDiversity: 2, minLength: 6 },
  { id: 3, value: 'strong',      minDiversity: 3, minLength: 8 },
  { id: 4, value: 'very-strong', minDiversity: 4, minLength: 10 },
];

export const Card: React.FC<CardProps> = ({ onEnter }) => {
  // Estado do password (digitado)
  const [password, setPassword] = useState('');
  // Verifica se password já foi tocado
  const [pwdTouched, setPwdTouched] = useState(false);
  // Mesma lógica para email
  const [email, setEmail] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [emailInvalid, setEmailInvalid] = useState(false); // controla erro de formato

  const strength = useMemo(() => {
    if (!password) return 0;
    const result = passwordStrength(password, strengthOptions);
    return result.id;
  }, [password]);

  // Regra de invalidez
  const isEmailEmpty    = email.trim() === '';
  const isEmailInvalid  = emailTouched && (isEmailEmpty || emailInvalid);
  const isPasswordEmpty = password.trim() === '';
  const isPasswordInvalid = pwdTouched && isPasswordEmpty;

  const isSubmitDisabled = isEmailEmpty || isPasswordEmpty;

  return (
    <Box className={styles.container}>
      <Flex gap="4" direction="column">
        <Box className={styles.login}>
          <Box className={styles.title}>
            <h1>Login</h1>
          </Box>

          {/* === Campo Email === */}
          <Box height="90px" marginTop="25px">
            <Field.Root required invalid={isEmailInvalid}>
              <Field.Label>
                Email <Field.RequiredIndicator />
              </Field.Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailInvalid(e.target.validity.typeMismatch);
                }}
                onBlur={(e) => {
                  setEmailTouched(true);
                  setEmailInvalid(e.target.validity.typeMismatch);
                }}
                placeholder="Enter your email"
              />
              <Field.HelperText color="black">
                We'll never share your email.
              </Field.HelperText>
              {isEmailInvalid && (
                <Field.ErrorText>This field is required</Field.ErrorText>
              )}
            </Field.Root>
          </Box>

          {/* === Campo password === */}
          <Box height="90px" marginTop="25px">
            <Field.Root required invalid={isPasswordInvalid}>
              <Field.Label>
                Password
                <Field.RequiredIndicator />
              </Field.Label>

              {/* Agrupa senha e medidor de stack */}
              <Stack gap="3">
                <PasswordInput
                  value={password}
                  onChange={(e) => setPassword(e.currentTarget.value)}
                  onBlur={() => setPwdTouched(true)}
                  placeholder="Enter your password"
                />
                <PasswordStrengthMeter value={strength} />
              </Stack>

              {isPasswordInvalid && (
                <Field.ErrorText>Password is required</Field.ErrorText>
              )}
            </Field.Root>
          </Box>

          {/* === Entrar === */}
          <Box className={styles.buttonEnter}>
            <Button
              variant="outline"
              disabled={isSubmitDisabled}
              onClick={() => {
                if (email.trim() === '') setEmailTouched(true);
                if (password.trim() === '') setPwdTouched(true);
                // Delega a ação para o App
                onEnter();
              }}
            >
              Enter
            </Button>
            <p>Forgot password?</p>
          </Box>
        </Box>
      </Flex>
    </Box>
  );
};
