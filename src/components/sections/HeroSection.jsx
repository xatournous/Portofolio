function HeroSection(){
    return(
        <section className="min-h-screen relative overflow-x-hidden">
        <div className="max-w-6xl min-h-screen mx-auto px-6 flex flex-col md:flex-row
        items-center justify-center space-y-6">
        
        <div>
        <h1 className="text-5xl font-bold text-rose-500 mt-6">
        Hi I'm Vina Azahra
        </h1>
        <p className="mt-4 max-w-96 text-gray-600 leading-6">
        I'm Member From Creative Desain GDGoC Universitas Sriwijaya
        </p>

        <button className=" hover:bg-pink-300 rounded-full px-3 py-1 mt-3 bg-pink-200 
        transition-all border ">
        My Project
        </button>
        </div>

        <div className="relative max-w-sm">
        <img src="" alt=""/>
        </div>

        </div>
        </section>
    )
}
export default HeroSection