import Image from "next/image";

export default function Card({ logo, title, text }) {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 text-left">
            <div className="mb-4 w-8 h-8 relative">
                <Image
                    src={logo}         
                    alt={title}
                    fill             
                    className="object-contain"
                />
            </div>

            <h3 className="text-xl font-semibold text-black">{title}</h3>
            <p className="text-gray-600 mt-2">{text}</p>
        </div>
    );
}
