import * as yup from 'yup';

export const createRecordSchema = yup.object().shape({
  amount: yup.number().positive().required(),
  type: yup.string().oneOf(['income', 'expense']).required(),
  category: yup.string().required().max(50),
  date: yup.date().required(),
  description: yup.string().max(255),
});

export const updateRecordSchema = yup.object().shape({
  amount: yup.number().positive(),
  type: yup.string().oneOf(['income', 'expense']),
  category: yup.string().max(50),
  date: yup.date(),
  description: yup.string().max(255),
});
