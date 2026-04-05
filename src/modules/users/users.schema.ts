import * as yup from 'yup';

export const updateUserSchema = yup.object().shape({
  name: yup.string().max(100),
  role_id: yup.number().integer(),
  status: yup.string().oneOf(['active', 'inactive']),
});
