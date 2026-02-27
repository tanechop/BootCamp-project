import { LoginForm } from './Portal';

// In your state/handlers:
const [showLogin, setShowLogin] = useState(false);

const handleLoginSubmit = ({ email, password, portalType, rememberMe }) => {
  // your auth logic here
};

// In your JSX:
{showLogin && (
  <LoginForm
    onSubmit={handleLoginSubmit}
    onBack={handleBackToPortals}
    onForgotPassword={() => console.log('forgot password')}
  />
)}