import logo from "../assets/icons/logo.svg";

export default function LogoButton({ onClick }) {
  return (
    <button className="logo-btn" onClick={onClick} aria-label="Abrir Biblioteca" title="Abrir Biblioteca">
      <img src={logo} alt="" aria-hidden="true" />
    </button>
  );
}
