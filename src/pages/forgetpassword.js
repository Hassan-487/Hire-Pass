import AuthLayout from '../components/authcomponent';
import { Link } from 'react-router-dom';
import { MdEmail } from "react-icons/md";
import { useState } from 'react';

const ForgetPassword = () => {
  const [step, setStep] = useState(1); // Step 1 = email form, Step 2 = verification form
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');

  const handleEmailSubmit = (e) => {
    e.preventDefault();

    // TODO: API call to send verification code to `email`
    // Example: await axios.post('/api/send-code', { email });

    setStep(2); // Go to verification step
  };

  const handleCodeSubmit = (e) => {
    e.preventDefault();

    // TODO: API call to verify code
    // Example: await axios.post('/api/verify-code', { email, code });

    alert('Code Verified!');
  };

  return (
    <>
      {step === 1 && (
        <AuthLayout
          title="Forgot Password"
          description="Please enter your email to get a verification code"
          marginTop="40px"
        >
          <form onSubmit={handleEmailSubmit}>
            <div className="tag">Email</div>
            <div className="input-wrapper">
              <MdEmail className="input-icon" />
              <input
                type="email"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button type="submit" style={{ marginTop: '20px' }}>Submit</button>
          </form>

          <p>
            Don’t have an account? <Link to="/signup">Create an account</Link>
          </p>
        </AuthLayout>
      )}

      {step === 2 && (
        <AuthLayout
          title="Verification"
          description={`We sent a verification code to ${email}`}
          marginTop="40px"
        >
          <form onSubmit={handleCodeSubmit}>
            <div className="tag">Verification Code</div>
            <div className="input-wrapper">
              <input
                type="text"
                placeholder="Enter verification code"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>

            <button type="submit" style={{ marginTop: '20px' }}>Verify</button>
          </form>
        </AuthLayout>
      )}
    </>
  );
};

export default ForgetPassword;
