type LoginPayload = {
  email: string;
  password: string;
};

type LoginResponse = {
  accessToken: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    role: 'OWNER' | 'ADMIN' | 'MANAGER' | 'EMPLOYEE';
    organizationId: string;
  };
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function loginUser(payload: LoginPayload): Promise<LoginResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || 'Invalid email or password.');
  }

  return data as LoginResponse;
}