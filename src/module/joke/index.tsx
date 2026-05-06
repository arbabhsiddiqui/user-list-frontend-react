import UserCard from './user.card';
import type { User } from './types';
import { useUsers } from './useUsers';



function JokesList() {
    const { data: users, isLoading, isError, error } = useUsers();


    // 3. Early Returns (Senior Tip: Keep the main JSX clean)
    if (isLoading) {
        return (
            <div className="flex h-96 items-center justify-center bg-[#030712]">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="bg-[#030712] p-10 text-center text-red-400">
                Error: {error instanceof Error ? error.message : "Failed to load jokes"}
            </div>
        );
    }

    if (!users || users.length === 0) {
        return (
            <p className="text-center text-slate-500 mt-10">
                No users found.
            </p>
        );
    }

    return (
        <main className="min-h-screen bg-[#030712] p-6 lg:p-10">
            {/* 4. Grid Container with better spacing and responsiveness */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 justify-items-center max-w-7xl mx-auto">
                {users.map((item: User) => (
                    <UserCard key={item.id} item={item} />
                ))}
            </div>
        </main>
    );
}

export default JokesList;