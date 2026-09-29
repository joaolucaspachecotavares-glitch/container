"use client";

/**
 * Ultimo recurso: substitui o layout inteiro quando o proprio layout falha.
 * Por isso usa estilos inline (o CSS do site pode nao ter carregado).
 */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="pt-BR">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          background: "#f6f2e9",
          color: "#29311f",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 520 }}>
          <h1 style={{ fontSize: 28, margin: "0 0 12px" }}>Algo deu errado</h1>
          <p style={{ color: "#5e6253", lineHeight: 1.6, margin: "0 0 24px" }}>
            Não conseguimos carregar o site agora. Tente novamente em alguns segundos.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              border: 0,
              borderRadius: 999,
              padding: "12px 28px",
              background: "#384a2c",
              color: "#fff",
              fontSize: 16,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Tentar novamente
          </button>
        </div>
      </body>
    </html>
  );
}
