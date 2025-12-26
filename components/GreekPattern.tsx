
import React from 'react';

const GreekPattern: React.FC = () => {
  return (
    <div className="w-full h-4 bg-amber-700 opacity-20 overflow-hidden relative">
      <div 
        className="absolute inset-0 w-[200%] h-full flex"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/1999/xlink' viewBox='0 0 50 50' width='50' height='50' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h50v50H0z' fill='none'/%3E%3Cpath d='M0 10h30v10h-20v10h10v-5h5v10H5V15h25v-5H0z' fill='%23000'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat-x',
          backgroundSize: '20px 20px'
        }}
      ></div>
    </div>
  );
};

export default GreekPattern;
