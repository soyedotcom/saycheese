import { filters } from "../utils/filters";

const Settings = ({ selected, onSelect }) => {
  return (
    <section className="flex flex-col items-center justify-center p-5 gap-5 h-full overflow-y-auto">
      {Object.keys(filters).map((name) => (
        <button
          key={name}
          onClick={() => onSelect(name)}
          className={`w-full px-10 py-2.5 border-2 rounded-xl hover:cursor-pointer ${selected === name ? "bg-violet-400" : ""}`}
        >
          {name}
        </button>
      ))}
    </section>
  );
};

export default Settings;
