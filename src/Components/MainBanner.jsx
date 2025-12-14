import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MainBanner.css';
import b1 from "/Public/Banner.Webp";

function MainBanner({ pageTitle, breadcrumbs = [], backgroundImage = b1 }) {
  useEffect(() => {
    const img = new Image();
    img.src = backgroundImage;
  }, [backgroundImage]);

  const finalBreadcrumbs = breadcrumbs.length > 0 
    ? breadcrumbs 
    : [
        { label: 'Home', path: '/' },
        { label: pageTitle }
      ];

  return (
    <div className="main-banner">
      <img src={backgroundImage} alt="Banner" className="banner-image" />
      <div className="banner-overlay"></div>
      <div className="banner-text">
        <h2>{pageTitle}</h2>
        <div className="banner-breadcrumbs">
          {finalBreadcrumbs.map((crumb, index) => (
            <span key={index}>
              {crumb.path ? (
                <Link to={crumb.path} className="banner-link">
                  {crumb.label}
                </Link>
              ) : (
                crumb.label
              )}
              {index < finalBreadcrumbs.length - 1 && ' / '}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MainBanner;
