function App() {
  return (
    <div
      style={{
        backgroundColor: "#ffe6f2",
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "Arial",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: "#cc0066" }}>Minha Loja</h1>
      <p>Bem-vindo à minha loja online</p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "40px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "180px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Produto 1</h3>
          <p>R$ 25</p>
          <button>Comprar</button>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "180px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Produto 2</h3>
          <p>R$ 40</p>
          <button>Comprar</button>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "180px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Produto 3</h3>
          <p>R$ 60</p>
          <button>Comprar</button>
        </div>
      </div>
    </div>
  )
}

export default App
