import type { User } from "./types";

type UserCardProps = {
    item: User;
};

const UserCard = ({ item }: UserCardProps) => {
    return (
        <div
            className="group relative flex flex-col min-w-[300px] max-w-[350px] p-5 rounded-[24px] 
      bg-[#07102D] bg-gradient-to-tr from-[#07102D] to-[#3A3C54] 
      border border-[#545A6A] shadow-2xl cursor-pointer 
      transition-all duration-500 ease-out
      hover:scale-[1.03] hover:border-blue-400/50 
      hover:shadow-[0_20px_50px_rgba(8,112,184,0.25)]
      "
        >
            {/* Profile Image */}
            <div className="flex justify-center mb-4">
                <img
                    src={item.picture.large}
                    alt={`${item.name.first} ${item.name.last}`}
                    className="w-24 h-24 rounded-full object-cover border-2 border-blue-400"
                />
            </div>

            {/* Name */}
            <h3 className="text-lg font-semibold text-white text-center group-hover:text-blue-300 transition-colors">
                {item.name.title} {item.name.first} {item.name.last}
            </h3>

            {/* Email */}
            <p className="text-xs text-slate-400 text-center mt-1">
                {item.email}
            </p>

            {/* Info */}
            <div className="flex flex-col gap-2 mt-4 text-sm text-slate-300">
                <p>📍 {item.location.city}, {item.location.country}</p>
                <p>📞 {item.phone}</p>
                <p>🎂 Age: {item.dob.age}</p>
                <p>🌐 Nationality: {item.nat}</p>
            </div>

            {/* Action Button */}
            <button
                className="mt-6 w-full py-3 rounded-xl bg-white text-[#07102D] font-bold text-sm 
        transition-all duration-300 opacity-90 hover:cursor-pointer hover:opacity-100 active:scale-95
        shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
                View Profile
            </button>

            {/* Bottom Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-1/2 
      bg-gradient-to-r from-transparent via-blue-500 to-transparent transition-all duration-700 opacity-50" />
        </div>
    );
};

export default UserCard;