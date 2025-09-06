import PropTypes from "prop-types";
const LaptopFrame = ({ children }) => {
  return (
    <div className="bg-gray-800 p-4 pt-3 rounded-lg shadow-2xl w-[860px] h-[594px] mx-auto">
      {/* Camera & Sensors Area */}
      <div className="flex justify-center items-center mb-2 relative">
        {/* Microphone Dots */}
        <div className="absolute left-16 w-1 h-1 bg-gray-500 rounded-full"></div>
        <div className="absolute right-16 w-1 h-1 bg-gray-500 rounded-full"></div>

        {/* Camera */}
        <div className="relative w-6 h-6">
          <div className="absolute inset-0 bg-black rounded-full"></div>
          <div className="absolute inset-[3px] bg-gray-700 rounded-full"></div>
          <div className="absolute inset-1 bg-black rounded-full"></div>
          <div className="absolute w-1 h-1 bg-blue-300 rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>

        {/* LED Indicator */}
        <div className="absolute right-4 w-1.5 h-1.5 bg-green-500 rounded-full"></div>
      </div>

      {/* Laptop top bar */}
      <div className="flex justify-between items-center bg-gray-700 px-4 py-4 rounded-t-lg">
        <div className="flex space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>

        <div className="w-12"></div>
      </div>

      {/* Screen content area with grid */}
      
      <div className="bg-gradient-to-b from-grey-300 to-[#227d8d] p-4 h-[490px] overflow-auto rounded-b-lg">
        <div className="flex flex-row-reverse justify-end gap-6">
       
          {children}
         
        </div>
        
      </div>
    </div>
  );
};

LaptopFrame.propTypes = {
  children: PropTypes.node,
};

export default LaptopFrame;
