import Form from "../components/Form";

export default function CallToAction() {
  return (
    <section className="w-full py-16 bg-white text-center px-6">
      <h2 className="text-4xl font-bold text-black">Pronto a iniziare?</h2>
      <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
        Contattaci oggi stesso e scopri come possiamo aiutarti a far crescere il tuo progetto
        con soluzioni innovative, professionali e su misura per te.
      </p>
      <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
        Contattaci
      </button>
      <Form />
    </section>
  );
}
