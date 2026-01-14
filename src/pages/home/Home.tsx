function Home() {
  return (
    <>
      <main className="bg-indigo-900 flex justify-center">
        <section className="container grid grid-cols-2 text-white">
          <article className="flex flex-col gap-4 items-center justify-center py-4">
             <h1 className="text-5xl font-bold">Seja Bem Vindo!</h1>
             <p>Expresse aqui seus pensamentos e opiniões</p>
             <button className="rounded text-white border-white border-solid border-2 py-2 px-4  hover:bg-white hover:text-indigo-900 transition-colors">
                Nova Postagem
                </button>
          </article>
          <figure className="flex justify-center">
            <img src="https://i.imgur.com/fyfri1v.png" alt="Imagem pagina home" className="w-2/3
            "/>
          </figure>
        </section>
      </main>
    </>
  );
}
export default Home;
 