function Input({ id, label, value, onChange, error }) {
  return (
    <>
      <div className="field">
        <label htmlFor={id}>{label}</label>
        <div className="row">
          <input
            type="number"
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
        {error && (
          <p className="error">
            {error}
          </p>
        )}
      </div>
    </>
  );
}

export default Input;
