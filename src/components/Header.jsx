function Header({ compact = false, onHome, onAdmin }) {
  return (
    <header className={`site-header ${compact ? "site-header--compact" : ""}`}>
      <button className="brand" type="button" onClick={onHome} aria-label="Ir para o início">
        <span className="brand__mark">?</span>
        <span>DUVIDO!</span>
      </button>
      {compact && (
        <nav className="header-nav" aria-label="Navegação principal">
          <button className="text-button" type="button" onClick={onHome}>
            Início
          </button>
          <button className="text-button" type="button" onClick={onAdmin}>
            Desafios
          </button>
        </nav>
      )}
    </header>
  );
}

export default Header;
