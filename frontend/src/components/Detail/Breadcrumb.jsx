import React from 'react';
import './index.css'
const Breadcrumb = ({ items }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      <nav className="text-gray-400 text-sm" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1">
          {items.map((item, index) => (
            <React.Fragment key={index}>
              <li>
                {item.href ? (
                  <a href={item.href} className="hover:text-white">{item.label}</a>
                ) : (
                  <span className="text-white">{item.label}</span>
                )}
              </li>
              {index < items.length - 1 && <li><span>/</span></li>}
            </React.Fragment>
          ))}
        </ol>
      </nav>
    </div>
  );
};

export default Breadcrumb;