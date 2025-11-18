 <div id="accountLoadForm">
                {/* Example form content */}
                <form className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-600 block mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="border border-gray-300 rounded-md w-full px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 block mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      className="border border-gray-300 rounded-md w-full px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                      placeholder="Enter your email"
                    />
                  </div>
                  <div className="text-right">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="btn btn-primary px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
                    >
                      Save
                    </button>
                  </div>
                </form>
              </div>