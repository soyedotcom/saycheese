import { Link } from "react-router";

const PolaroidCam = () => {
  return (
    <div className="z-5">
      <Link to="/photobooth">
        <img
          src="camera.png"
          alt="hero_camera_image"
          className="w-[30vw] max-w-60 object-contain hover:rotate-8 hover:cursor-pointer transition duration-250"
        />
      </Link>
    </div>
  );
};

export default PolaroidCam;
