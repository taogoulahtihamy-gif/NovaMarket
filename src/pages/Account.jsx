import { useState } from 'react';
import { Icon } from '../components/Icon.jsx';

const emptyRegistration = { firstName: '', lastName: '', email: '', username: '', password: '', confirmation: '', terms: false };

const validateRegistration = (form) => {
  if (form.firstName.trim().length < 2) return 'Le prénom doit contenir au moins 2 caractères.';
  if (form.lastName.trim().length < 2) return 'Le nom doit contenir au moins 2 caractères.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Saisissez une adresse e-mail valide.';
  if (!/^[a-zA-Z0-9._-]{3,}$/.test(form.username)) return 'Le nom d’utilisateur doit contenir au moins 3 caractères, sans espace.';
  if (form.password.length < 8 || !/[a-z]/.test(form.password) || !/[A-Z]/.test(form.password) || !/\d/.test(form.password)) return 'Le mot de passe doit contenir 8 caractères, une majuscule, une minuscule et un chiffre.';
  if (form.password !== form.confirmation) return 'Les deux mots de passe ne correspondent pas.';
  if (!form.terms) return 'Vous devez accepter les conditions pour créer votre compte.';
  return '';
};

function PasswordField({ label, value, onChange, autoComplete, visible, onToggle, name }) {
  return <label><span>{label}</span><span className="password-field"><input required name={name} type={visible ? 'text' : 'password'} autoComplete={autoComplete} value={value} onChange={onChange} placeholder="••••••••"/><button type="button" onClick={onToggle} aria-label={`${visible ? 'Masquer' : 'Afficher'} ${label.toLowerCase()}`}><Icon name={visible ? 'eyeOff' : 'eye'} size={17}/></button></span></label>;
}

export function Account({ auth }) {
  const [mode, setMode] = useState('login');
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [registration, setRegistration] = useState(emptyRegistration);
  const [validationError, setValidationError] = useState('');
  const [success, setSuccess] = useState('');
  const [passwordsVisible, setPasswordsVisible] = useState({ login: false, registration: false, confirmation: false });

  const changeMode = (nextMode) => { setMode(nextMode); setValidationError(''); setSuccess(''); auth.clearError(); };
  const updateRegistration = (field, value) => setRegistration((current) => ({ ...current, [field]: value }));
  const submitRegistration = async (event) => {
    event.preventDefault();
    const error = validateRegistration(registration);
    setValidationError(error);
    if (error) return;
    const result = await auth.register(registration);
    if (result.success) {
      setLoginForm({ username: registration.username, password: '' });
      setRegistration(emptyRegistration);
      setMode('login');
      setSuccess('Votre compte a bien été créé. Vous pouvez maintenant vous connecter.');
    }
  };

  if (auth.token) return <div className="account-page"><div className="account-card signed-in"><span className="account-avatar"><Icon name="user" size={30}/></span><span className="eyebrow">Votre espace</span><h1>Bonjour !</h1><p>Votre session NovaMarket est active. Retrouvez bientôt ici vos commandes et vos favoris.</p><button className="btn secondary" onClick={auth.logout}>Se déconnecter</button></div></div>;

  return <div className={`account-page ${mode === 'register' ? 'registration-page' : ''}`}><div className="account-aside"><span className="eyebrow">{mode === 'login' ? 'Bienvenue' : 'Rejoignez-nous'}</span><h1>{mode === 'login' ? 'Heureux de vous revoir.' : 'Votre univers NovaMarket commence ici.'}</h1><p>{mode === 'login' ? 'Connectez-vous pour suivre vos commandes et retrouver vos favoris.' : 'Créez votre compte pour conserver vos envies, simplifier vos achats et profiter pleinement de nos sélections.'}</p><div><Icon name="shield" size={22}/><span><b>Compte sécurisé</b><small>Vos données restent confidentielles</small></span></div></div>{mode === 'login' ? <form className="login-card" onSubmit={(event) => auth.login(event, loginForm)}><span className="eyebrow">Connexion</span><h2>Accéder à mon compte</h2>{success && <p className="form-success" role="status">{success}</p>}<label>Nom d’utilisateur<input required autoComplete="username" value={loginForm.username} onChange={(event) => setLoginForm({ ...loginForm, username: event.target.value })} placeholder="Identifiant ou adresse e-mail"/></label><PasswordField label="Mot de passe" name="login-password" value={loginForm.password} onChange={(event) => setLoginForm({ ...loginForm, password: event.target.value })} autoComplete="current-password" visible={passwordsVisible.login} onToggle={() => setPasswordsVisible({ ...passwordsVisible, login: !passwordsVisible.login })}/>{auth.error && <p className="form-error" role="alert">{auth.error}</p>}<button className="btn primary" type="submit" disabled={auth.loading}>{auth.loading ? <><span className="button-spinner"/> Connexion…</> : 'Se connecter'}</button><p className="auth-switch">Vous n’avez pas encore de compte ? <button type="button" onClick={() => changeMode('register')}>Créer un compte</button></p><small>Compte de démonstration : johnd / m38rmF$</small></form> : <form className="login-card register-card" onSubmit={submitRegistration} noValidate><span className="eyebrow">Inscription</span><h2>Créer mon compte</h2><div className="form-row"><label>Prénom<input required autoComplete="given-name" value={registration.firstName} onChange={(event) => updateRegistration('firstName', event.target.value)} placeholder="Awa"/></label><label>Nom<input required autoComplete="family-name" value={registration.lastName} onChange={(event) => updateRegistration('lastName', event.target.value)} placeholder="Diop"/></label></div><label>Adresse e-mail<input required type="email" autoComplete="email" value={registration.email} onChange={(event) => updateRegistration('email', event.target.value)} placeholder="awa@exemple.com"/></label><label>Nom d’utilisateur<input required autoComplete="username" value={registration.username} onChange={(event) => updateRegistration('username', event.target.value)} placeholder="awadiop"/></label><div className="form-row"><PasswordField label="Mot de passe" name="registration-password" value={registration.password} onChange={(event) => updateRegistration('password', event.target.value)} autoComplete="new-password" visible={passwordsVisible.registration} onToggle={() => setPasswordsVisible({ ...passwordsVisible, registration: !passwordsVisible.registration })}/><PasswordField label="Confirmation du mot de passe" name="password-confirmation" value={registration.confirmation} onChange={(event) => updateRegistration('confirmation', event.target.value)} autoComplete="new-password" visible={passwordsVisible.confirmation} onToggle={() => setPasswordsVisible({ ...passwordsVisible, confirmation: !passwordsVisible.confirmation })}/></div><small className="password-hint">8 caractères minimum, avec une majuscule, une minuscule et un chiffre.</small><label className="terms-field"><input type="checkbox" checked={registration.terms} onChange={(event) => updateRegistration('terms', event.target.checked)}/><span>J’accepte les conditions générales et la politique de confidentialité.</span></label>{(validationError || auth.error) && <p className="form-error" role="alert">{validationError || auth.error}</p>}<button className="btn primary" type="submit" disabled={auth.loading}>{auth.loading ? <><span className="button-spinner"/> Création…</> : 'Créer mon compte'}</button><p className="auth-switch">Vous avez déjà un compte ? <button type="button" onClick={() => changeMode('login')}>Se connecter</button></p></form>}</div>;
}
