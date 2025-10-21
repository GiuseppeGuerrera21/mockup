export default function TeamCard({ image, text, name, role }) {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden text-left">
            <img
                src={image}
                alt={name}
                className="w-full h-48 object-cover"
            />
            <div className="p-6">
                <p className="text-gray-700 mb-4">{text}</p>
                <p className="font-bold text-black">{name}</p>
                <p className="text-gray-500 text-sm">{role}</p>
            </div>
        </div>
    );
}
