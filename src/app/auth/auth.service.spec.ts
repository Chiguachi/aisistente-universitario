import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    service = new AuthService();
  });

  it('starts a session only with the configured demo account and exact password', () => {
    expect(service.login('chigua@gmail.com', 'chigua23')).toBeTrue();
    expect(sessionStorage.getItem('login')).toBe('true');

    sessionStorage.clear();
    expect(service.login('chigua@gmail.com', 'chigua 23')).toBeFalse();
    expect(service.login('other@example.com', 'chigua23')).toBeFalse();
    expect(sessionStorage.getItem('login')).toBeNull();
  });

  it('does not allow registered accounts to log in', () => {
    expect(service.register({
      nombre: 'Usuario de prueba',
      email: 'usuario@example.com',
      password: 'clave123'
    })).toBeTrue();

    expect(service.login('USUARIO@example.com', 'clave123')).toBeFalse();
  });
});
