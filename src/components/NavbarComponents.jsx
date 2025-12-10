// NavbarComponents.jsx
import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../style/NavbarComponents.css';
import logoImage from '../assets/LogoG20.png';

function ContainerInsideExample() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="navbar-wrapper">
      <div className="navbar-container">
        <Link to="/" className="logo-link">
          <img src={logoImage} alt="Christyzer Logo" className="logo-image" />
        </Link>
      </div>
    </div>
  );
}

export default ContainerInsideExample;
