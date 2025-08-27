


export default async function UserProfile({params}: any){
    const { id } = await params;
    return (
        <div className="flex items-center justify-center min-h-screen bg-white">
            <h1 className="text-2xl font-semibold text-center text-black mb-6">Profile Page {id}</h1>
        </div>
    )
}
