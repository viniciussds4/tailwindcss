function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-700 p-6">
      
      <h1 className="text-4xl font-bold text-blue-600 mb-2">
        Saudades do Backend :´(
      </h1>

      
      <h2 className="text-lg text-yellow-400 mb-6">
        Não curti o Frontend, foi mal.
      </h2>

      
      <div className="bg-white p-6 rounded-2xl shadow-md text-center max-w-sm mb-6">
        <p className="text-2xl text-purple-400 mb-4">
          Terei que estudar muito pra entender melhor tudo isso.
        </p>

        <img
          src="./src/assets/choro.jpg"
          alt="meme"
          className="rounded-lg mb-4 mx-auto"
          />
       
      </div>

      
      
    </div>
  )
}

export default Home

