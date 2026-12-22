function Button({ children, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
    >
      {children}
    </button>
  );
}

export default Button;