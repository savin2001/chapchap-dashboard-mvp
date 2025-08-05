export default function Dashboard() {
    return (
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4">ChapChapSMS Dashboard</h1>
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <div className="card bg-base-100 shadow-md">
            <div className="card-body">
              <h2 className="card-title">Total Messages</h2>
              <p>1,245</p>
            </div>
          </div>
          <div className="card bg-base-100 shadow-md">
            <div className="card-body">
              <h2 className="card-title">Pending</h2>
              <p>38</p>
            </div>
          </div>
          <div className="card bg-base-100 shadow-md">
            <div className="card-body">
              <h2 className="card-title">Failed</h2>
              <p>5</p>
            </div>
          </div>
        </div>
      </div>
    )
  }
  