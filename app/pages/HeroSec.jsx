export default function HeroSection() {
    return (
        <section
            className="relative w-full h-100 bg-cover bg-center flex flex-col items-center justify-center text-center"
            style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
            }}
        >
            <div className="absolute inset-0 bg-black opacity-50"></div>
            <div className="relative z-10 flex flex-col items-center">
                <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
                    Benvenuto nel nostro sito
                </h1>
                <p className="text-lg md:text-xl text-white mt-4 max-w-xl drop-shadow-lg">
                    Esplora i nostri servizi e scopri come possiamo aiutarti a raggiungere i tuoi obiettivi.
                </p>
                <button className="mt-6 bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg hover:bg-gray-200 transition">
                    Scopri di più
                </button>
            </div>
        </section>
    );
}
