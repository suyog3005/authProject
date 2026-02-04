export default async function UserProfile({ params }: any) {
  const resolvedParams = await params;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-3xl font-bold">Profile</h1>
      <hr className="w-1/3 my-4" />
      <p className="text-4xl font-semibold">
        Profile Page {resolvedParams.id}
      </p>
    </div>
  );
}
