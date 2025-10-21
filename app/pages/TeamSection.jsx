import TeamCard from "../components/TeamCard";

export default function TeamSection() {
    const teamData = [
        {
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut orci vel nulla cursus pharetra.",
            name: "Mario Rossi",
            role: "Project Manager",
        },
        {
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut orci vel nulla cursus pharetra.",
            name: "Luca Bianchi",
            role: "Frontend Developer",
        },
        {
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut orci vel nulla cursus pharetra.",
            name: "Giulia Verdi",
            role: "UI/UX Designer",
        },
    ];

    return (
        <section className="w-full py-16 bg-gray-100 text-center px-6">
            <h2 className="text-4xl font-bold text-black">Il Nostro Team</h2>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {teamData.map((member, index) => (
                    <TeamCard
                        key={index}
                        image={member.image}
                        text={member.text}
                        name={member.name}
                        role={member.role}
                    />
                ))}
            </div>
        </section>
    );
}
