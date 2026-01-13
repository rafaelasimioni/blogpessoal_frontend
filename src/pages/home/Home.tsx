function Home() {
  return (
    <>
      <main>
        <section style={{
            display:"grid",
            gridTemplateColumns:"1fr 1fr",
            backgroundColor:"#5a5472"
 
        }}>
          <article style={{
            display:"flex",
            flexDirection:"column",
            alignItems:"center",
            justifyContent:"center",
            color:"white"
          }}>
             <h1>Seja Bem Vindo!</h1>
             <p>Expresse aqui seus pensamentos e opiniões</p>
             <button style={{
                border:"1rem",
                padding:"0.5rem",
                borderRadius:"3px",
                cursor:"pointer"
             }}>
                Nova Postagem
                </button>
          </article>
          <figure>
            <img src="https://i.imgur.com/fyfri1v.png" alt="" width={"100%"}/>
          </figure>
        </section>
      </main>
    </>
  );
}
export default Home;
 