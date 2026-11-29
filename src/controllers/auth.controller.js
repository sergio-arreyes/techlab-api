import { generateToken } from '../utils/token-generator.js';

const defaultUser = {
  id: 1,
  email: 'user@email.com',
  password: 'strongPass123'
};

export async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Debe ingresar email y password' });
  }

  if (email === defaultUser.email && password === defaultUser.password) {
    const token = generateToken({ id: defaultUser.id, email });
    return res.status(200).json({ token });
  }

  return res.status(401).json({ error: 'Credenciales inválidas' });
}