import { render, screen, fireEvent } from '@testing-library/react';
import Home from '@/app/page';
import { AuthProvider } from '@/lib/AuthContext';

// Mock useRouter
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

// Mock Firebase
jest.mock('firebase/app', () => ({
  initializeApp: jest.fn(),
  getApps: jest.fn(() => []),
}));
jest.mock('firebase/auth', () => ({
  getAuth: jest.fn(),
  onAuthStateChanged: jest.fn((auth: any, cb: any) => {
    cb(null);
    return jest.fn();
  }),
  signInWithPopup: jest.fn(),
  GoogleAuthProvider: jest.fn(),
}));
jest.mock('firebase/firestore', () => ({
  getFirestore: jest.fn(),
}));
jest.mock('firebase/storage', () => ({
  getStorage: jest.fn(),
}));
jest.mock('firebase/analytics', () => ({
  getAnalytics: jest.fn(),
  isSupported: jest.fn(() => Promise.resolve(false)),
}));

describe('Home Page Core Paths', () => {
  it('renders the login page correctly', () => {
    render(
      <AuthProvider>
        <Home />
      </AuthProvider>
    );
    expect(screen.getByRole('heading', { name: /HeartTwin/i })).toBeInTheDocument();
  });

  it('contains the Google login button', () => {
    render(
      <AuthProvider>
        <Home />
      </AuthProvider>
    );
    const button = screen.getByRole('button', { name: /Login securely with Google/i });
    expect(button).toBeInTheDocument();
  });
});
