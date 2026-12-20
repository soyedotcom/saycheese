import { filters } from "../utils/filters";

const Settings = ({ selected, onSelect }) => {
  return (
    <section className="flex flex-col items-center justify-center text-center p-5 gap-5 h-full overflow-y-auto scrollbar-thin shadow-md rounded-md">
      {Object.keys(filters).map((name) => (
        <button
          key={name}
          onClick={() => onSelect(name)}
          className={`h-[8vh] w-full border rounded-xl font-bold hover:cursor-pointer ${selected === name ? "ring-2 bg-violet-400" : ""}`}
        >
          {name}
        </button>
      ))}
    </section>
  );
};

export default Settings;
