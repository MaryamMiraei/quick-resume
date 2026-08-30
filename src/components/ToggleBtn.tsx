type TToggle = {
  enabled: boolean;
  onClick: () => void;
};

const ToggleBtn = ({ enabled, onClick }: TToggle) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative w-10 h-5 rounded-full cursor-pointer transition-colors duration-300 ${
        enabled ? "bg-teal-600" : "bg-gray-300"
      }`}
    >
      <div
        className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${
          enabled ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
};

export default ToggleBtn;
