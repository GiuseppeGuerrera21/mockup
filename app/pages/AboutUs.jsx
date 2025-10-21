import Card from "../components/Card";
import first from "../assets/pin.png";
import second from "../assets/search.png";
import third from "../assets/user.png";
export default function AboutUs() {
    const cardsData = [
        {
            logo: first,
            title: "La Nostra Visione",
            text: "Crediamo nell’innovazione come motore di crescita e successo.",
        },
        {
            logo: second,
            title: "I Nostri Valori",
            text: "Trasparenza, qualità e dedizione sono alla base del nostro lavoro.",
        },
        {
            logo: third,
            title: "Il Nostro Team",
            text: "Un gruppo di professionisti uniti da passione e competenza.",
        },
    ];

    return (
        <section className="w-full py-16 bg-gray-100 text-center px-6">

            <h2 className="text-4xl font-bold text-black">About Us</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Siamo un team dedicato a fornire soluzioni innovative e professionali.
                La nostra missione è aiutare i clienti a raggiungere i loro obiettivi
                attraverso creatività, tecnologia e passione.
            </p>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {cardsData.map((card, index) => (
                    <Card
                        key={index}
                        logo={card.logo}
                        title={card.title}
                        text={card.text}
                    />
                ))}
            </div>
        </section>
    );
}
