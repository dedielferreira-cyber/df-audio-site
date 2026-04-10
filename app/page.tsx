"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <div style={{ background: "#0A0A0A", color: "#FFF", fontFamily: "Arial" }}>

      {/* HERO COM VÍDEO */}
      <section style={{
        position: "relative",
        height: "100vh",
        overflow: "hidden"
      }}>

        {/* VÍDEO DE FUNDO */}
        <video
  autoPlay
  loop
  muted
  playsInline
  style={{
    position: "absolute",
    width: "100%",
    height: "100%",
    objectFit: "cover",
    opacity: 0.25
  }}
>
  <source src="/video.mp4" type="video/mp4" />
  Seu navegador não suporta vídeo
</video>

        {/* OVERLAY */}
        <div style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: "linear-gradient(to bottom, rgba(0,0,0,0.6), #0A0A0A)"
        }} />

        {/* CONTEÚDO */}
        <div style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "20px"
        }}>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ fontSize: "56px", letterSpacing: "3px" }}
          >
            DF AUDIO
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            style={{ color: "#aaa", marginTop: "20px", maxWidth: "600px" }}
          >
            Inteligibilidade perfeita. Experiência sonora sem falhas.
          </motion.p>

          {/* BOTÃO */}
          <motion.a
            href="https://wa.me/5519992284985"
            target="_blank"
            whileHover={{ scale: 1.1 }}
            style={{
              marginTop: "30px",
              background: "white",
              color: "black",
              padding: "15px 30px",
              borderRadius: "30px",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            Solicitar orçamento
          </motion.a>

        </div>
      </section>

      {/* ONDA SONORA */}
      <section style={{ padding: "80px 20px", textAlign: "center" }}>

        <motion.svg
          width="100%"
          height="120"
          viewBox="0 0 800 120"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.path
            d="M0 60 Q 50 10 100 60 T 200 60 T 300 60 T 400 60 T 500 60 T 600 60 T 700 60 T 800 60"
            stroke="white"
            strokeWidth="2"
            fill="transparent"
            animate={{
              d: [
                "M0 60 Q 50 10 100 60 T 200 60 T 300 60 T 400 60 T 500 60 T 600 60 T 700 60 T 800 60",
                "M0 60 Q 50 100 100 60 T 200 60 T 300 60 T 400 60 T 500 60 T 600 60 T 700 60 T 800 60"
              ]
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut"
            }}
          />
        </motion.svg>

      </section>

      {/* SERVIÇOS */}
      <section style={{ padding: "80px 20px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "25px",
          maxWidth: "1000px",
          margin: "0 auto"
        }}>

          {[
            "Eventos Corporativos",
            "Shows e Eventos ao Vivo",
            "Consultoria Técnica"
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              style={{
                border: "1px solid #222",
                padding: "25px",
                borderRadius: "15px",
                background: "#111"
              }}
            >
              <h3>{item}</h3>
              <p style={{ color: "#aaa" }}>
                Som limpo, inteligível e profissional em qualquer ambiente.
              </p>
            </motion.div>
          ))}

        </div>
      </section>

      {/* PROVA DE VALOR */}
      <section style={{
        padding: "100px 20px",
        textAlign: "center"
      }}>
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          Seu evento sem falhas começa aqui
        </motion.h2>

        <p style={{ color: "#aaa", marginTop: "15px" }}>
          Evite microfonia, som embolado e problemas técnicos.
          Trabalhe com quem entrega controle total do áudio.
        </p>
      </section>

      {/* CTA FINAL */}
      <section style={{
        padding: "100px 20px",
        textAlign: "center"
      }}>
        <motion.a
          href="https://wa.me/5519992284985"
          target="_blank"
          whileHover={{ scale: 1.1 }}
          style={{
            background: "white",
            color: "black",
            padding: "18px 40px",
            borderRadius: "40px",
            textDecoration: "none",
            fontWeight: "bold"
          }}
        >
          Falar agora no WhatsApp
        </motion.a>
      </section>

    </div>
  );
}