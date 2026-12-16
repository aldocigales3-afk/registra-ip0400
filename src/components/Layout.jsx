function Layout({ children }) {
  return (
    <>
      <header className="encabezado">
        <h1>REGISTRA-IP</h1>
      </header>

      <main>
        {children}
      </main>
    </>
  );
}

export default Layout;