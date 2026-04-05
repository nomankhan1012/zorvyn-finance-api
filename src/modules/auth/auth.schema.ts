import * as yup from 'yup';

export const registerSchema = yup.object().shape({
  name: yup.string().required().max(100),
  email: yup.string().email().required().max(100),
  password: yup.string().required().min(8).max(255),
});

export const loginSchema = yup.object().shape({
  email: yup.string().email().required(),
  password: yup.string().required(),
});
