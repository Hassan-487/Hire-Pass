import './authcomponet.css';
import Main from '../components/mainpic';

const AuthLayout = ({ title, description, children, marginTop = '0px' }) => {
  return (
    <div className="login-container">
      <div style={{ marginTop }}>
        <div className="login-box">
          <h1>{title}</h1>
          <p>{description}</p>
          {children}
        </div>
      </div>

      <div className="mainpic-wrapper">
        <Main />
      </div>
    </div>
  );
};

export default AuthLayout;
