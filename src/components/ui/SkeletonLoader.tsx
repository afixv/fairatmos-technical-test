export function SkeletonLoader() {
  return (
    <div className="animate-pulse">
      <div className="hidden md:block">
        <div className="overflow-x-auto shadow-md rounded-lg">
          <table className="min-w-full bg-white">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-6 py-3 text-left">
                  <div className="h-4 bg-slate-300 rounded w-16"></div>
                </th>
                <th className="px-6 py-3 text-left">
                  <div className="h-4 bg-slate-300 rounded w-20"></div>
                </th>
                <th className="px-6 py-3 text-left">
                  <div className="h-4 bg-slate-300 rounded w-12"></div>
                </th>
                <th className="px-6 py-3 text-left">
                  <div className="h-4 bg-slate-300 rounded w-16"></div>
                </th>
                <th className="px-6 py-3 text-left">
                  <div className="h-4 bg-slate-300 rounded w-24"></div>
                </th>
              </tr>
            </thead>
            <tbody>
              {[...Array(5)].map((_, index) => (
                <tr key={index} className="border-b border-slate-200">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-slate-300 rounded-full"></div>
                      <div className="h-4 bg-slate-300 rounded w-32"></div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-4 bg-slate-300 rounded w-16"></div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-4 bg-slate-300 rounded w-8"></div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <div className="h-6 bg-slate-300 rounded w-16"></div>
                      <div className="h-6 bg-slate-300 rounded w-20"></div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-4 bg-slate-300 rounded w-24"></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="md:hidden space-y-4">
        {[...Array(3)].map((_, index) => (
          <div key={index} className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-slate-300 rounded-full"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-slate-300 rounded w-3/4"></div>
                <div className="h-3 bg-slate-300 rounded w-1/2"></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-3 bg-slate-300 rounded w-full"></div>
              <div className="h-3 bg-slate-300 rounded w-5/6"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
