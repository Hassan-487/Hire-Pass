import main from '../mainpic.png';
import './mainpic.css'; // New CSS file for this

const Mainpic = () => {
  return (
    <div className="mainpic-container">
      <img src={main} alt="Logo" />
    </div>
  );
};

export default Mainpic;
