const fonts = [
  {
    id: "great-vibes",
    name: "Great Vibes",
    family: "'Great Vibes', cursive",
  },
  {
    id: "pacifico",
    name: "Pacifico",
    family: "'Pacifico', cursive",
  },
  {
    id: "caveat",
    name: "Caveat",
    family: "'Caveat', cursive",
  },
  {
    id: "dancing",
    name: "Dancing Script",
    family: "'Dancing Script', cursive",
  },
];

export default function FontSelector({
  selectedFont,
  setSelectedFont,
}) {
  return (
    <div className="space-y-2">
      {fonts.map((font) => (
        <button
          key={font.id}
          onClick={() => setSelectedFont(font)}
          className={`w-full rounded-lg border p-3 text-left transition ${
            selectedFont.id === font.id
              ? "border-blue-600 bg-blue-50"
              : "hover:border-gray-400"
          }`}
        >
          <span
            style={{
              fontFamily: font.family,
              fontSize: 24,
            }}
          >
            {font.name}
          </span>
        </button>
      ))}
    </div>
  );
}