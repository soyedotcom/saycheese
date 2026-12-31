const ColourStrip = () => {
  return (
    <div className="absolute flex flex-col w-screen">
      <div className="bg-red-500 w-full h-[4vh] max-h-12.5"></div>
      <div className="bg-orange-500 w-full h-[4vh] max-h-12.5"></div>
      <div className="bg-yellow-500 w-full h-[4vh] max-h-12.5"></div>
      <div className="bg-green-500 w-full h-[4vh] max-h-12.5"></div>
      <div className="bg-blue-500 w-full h-[4vh] max-h-12.5"></div>
    </div>
  );
};

export default ColourStrip;
