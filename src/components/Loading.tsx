// wirte code Loading 
export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[20vh] gap-4">
  <div className="animate-spin rounded-full h-16 w-16 border-4 border-t-4 border-blue-500 border-t-transparent"></div>
  <p className="text-gray-500 text-lg font-medium">Loading...</p>
</div>

  );
}