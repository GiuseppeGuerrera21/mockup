export default function ContactForm() {
    return (
        <section className="py-20 px-6">
            <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-10 border border-gray-100">
                <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                    Contattaci
                </h2>
                <p className="text-center text-gray-600 mb-10">
                    Compila il modulo qui sotto e ti risponderemo il prima possibile.
                </p>

                <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                Nome
                            </label>
                            <input
                                type="text"
                                placeholder="Inserisci il tuo nome"
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white hover:bg-blue-50"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                Cognome
                            </label>
                            <input
                                type="text"
                                placeholder="Inserisci il tuo cognome"
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white hover:bg-blue-50"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                Email
                            </label>
                            <input
                                type="email"
                                placeholder="Inserisci la tua email"
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white hover:bg-blue-50"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                Numero di telefono
                            </label>
                            <input
                                type="tel"
                                placeholder="Inserisci il tuo numero"
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white hover:bg-blue-50"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-700">
                            Messaggio
                        </label>
                        <textarea
                            rows="5"
                            placeholder="Scrivi il tuo messaggio..."
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white hover:bg-blue-50 resize-none"
                        ></textarea>
                    </div>

                    <button
                        type="button"
                        className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg transition-all"
                    >
                        Invia messaggio
                    </button>
                </form>
            </div>
        </section>
    );
}
