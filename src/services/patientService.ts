import { api } from './api';
import type { Patient } from '../types';

export const getPatients = async (): Promise<Patient[]> => {
  const response = await api.get('/patient', {
    params: {
      select: '*',
      order: 'id_patient.desc',
    },
  });

  return response.data;
};