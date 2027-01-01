import { filters } from "../utils/filters";

const Settings = ({ selected, onSelect }) => {
  return (
    <section className="flex flex-row gap-3 p-3 lg:flex-col items-center lg:justify-center lg:p-5 lg:gap-5 lg:h-full overflow-auto">
      {Object.keys(filters).map((name) => (
        <button
          key={name}
          onClick={() => onSelect(name)}
          className={`lg:w-full lg:px-10 lg:py-2.5 border-2 rounded-md shrink-0 whitespace-nowrap px-5 py-2 hover:cursor-pointer 
            ${
              selected === name
                ? "bg-violet-400 text-white lg:text-inherit"
                : "bg-black/50 text-white backdrop-blur-sm lg:bg-transparent lg:text-inherit lg:backdrop-blur-none"
            }
          `}
        >
          {name}
        </button>
      ))}
    </section>
  );
};

export default Settings;
