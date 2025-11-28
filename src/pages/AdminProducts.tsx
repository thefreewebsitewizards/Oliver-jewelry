import React from 'react';

const AdminProducts: React.FC = () => {
  const iconStyle: React.CSSProperties = {
    fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
  };

  return (
    <div className="dark">
      <div className="font-display bg-background-light dark:bg-background-dark text-white">
        <div className="relative flex h-auto min-h-screen w-full flex-col">
          <div className="flex h-full min-h-screen">
            <aside className="flex w-64 flex-col border-r border-white/10 bg-[#111814] p-4">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                    data-alt="Admin user avatar"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAbLX00pcPAtgxm3iZHdY0k6M_TjbJkeQARpp0J6QlZdejcGyEOaILbAF-9DCKEgpxgVLfsfCl1R5GHRVh1lAg2yqwR9re4q9fgthruS4SN0WTScPHN9dTT-d8cDJ_Ueal_zKiGs4BO-l6OEc37R8PYMdrpAI7U502g5pY4jJru0W1KRM_lxyz2X069P1y6_C0Ea_evP527bPD-I-x8npH96W1QUBw-bEhpYc9U2YAhn1zrx6gv9Qs6SikvGeq7MxMih8zR9ThKD9c")',
                    }}
                  ></div>
                  <div className="flex flex-col">
                    <h1 className="text-base font-medium leading-normal text-slate-200">admin@jewelry.com</h1>
                    <p className="text-sm font-normal leading-normal text-slate-400">Admin</p>
                  </div>
                </div>
                <nav className="flex flex-col gap-2 mt-4">
                  <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors" href="#">
                    <span className="material-symbols-outlined text-slate-300" style={iconStyle}>dashboard</span>
                    <p className="text-sm font-medium leading-normal text-slate-300">Dashboard</p>
                  </a>
                  <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors" href="#">
                    <span className="material-symbols-outlined text-slate-300" style={iconStyle}>receipt_long</span>
                    <p className="text-sm font-medium leading-normal text-slate-300">Orders</p>
                  </a>
                  <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#28392f]" href="#">
                    <span className="material-symbols-outlined text-white" style={iconStyle}>diamond</span>
                    <p className="text-sm font-medium leading-normal text-white">Products</p>
                  </a>
                  <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors" href="#">
                    <span className="material-symbols-outlined text-slate-300" style={iconStyle}>group</span>
                    <p className="text-sm font-medium leading-normal text-slate-300">Customers</p>
                  </a>
                </nav>
              </div>
              <div className="mt-auto flex flex-col gap-1">
                <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors" href="#">
                  <span className="material-symbols-outlined text-slate-300" style={iconStyle}>logout</span>
                  <p className="text-sm font-medium leading-normal text-slate-300">Sign Out</p>
                </a>
              </div>
            </aside>
            <main className="flex-1 flex-col p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <p className="text-4xl font-black leading-tight tracking-[-0.033em] text-slate-100">All Products</p>
                  <p className="text-base font-normal leading-normal text-slate-400">Manage, edit, and view all jewelry products.</p>
                </div>
                <div className="flex items-center gap-4">
                  <a className="flex cursor-pointer items-center justify-center rounded-lg h-10 px-4 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-white/10 transition-colors text-slate-300" href="#">
                    <span className="material-symbols-outlined mr-2 text-base" style={iconStyle}>arrow_back</span>
                    <span className="truncate">Back to Website</span>
                  </a>
                  <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#28392f] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-green-800 transition-colors">
                    <span className="material-symbols-outlined mr-2 text-base" style={iconStyle}>add</span>
                    <span className="truncate">Add New Product</span>
                  </button>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="flex-grow">
                  <label className="flex flex-col h-12 w-full">
                    <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                      <div className="text-[#9cbaa8] flex border-none bg-[#1b2720] items-center justify-center pl-4 rounded-l-lg border-r-0">
                        <span className="material-symbols-outlined" style={iconStyle}>search</span>
                      </div>
                      <input
                        className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-white focus:outline-0 focus:ring-2 focus:ring-green-500 border-none bg-[#1b2720] h-full placeholder:text-[#9cbaa8] px-4 pl-2 text-base font-normal leading-normal"
                        placeholder="Search by product name or SKU..."
                        defaultValue=""
                      />
                    </div>
                  </label>
                </div>
                <div className="flex gap-3">
                  <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#1b2720] px-4 hover:bg-[#28392f] transition-colors">
                    <p className="text-sm font-medium leading-normal text-slate-300">All Status</p>
                    <span className="material-symbols-outlined text-slate-300" style={iconStyle}>expand_more</span>
                  </button>
                  <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#1b2720] px-4 hover:bg-[#28392f] transition-colors">
                    <p className="text-sm font-medium leading-normal text-slate-300">All Categories</p>
                    <span className="material-symbols-outlined text-slate-300" style={iconStyle}>expand_more</span>
                  </button>
                </div>
              </div>

              <div className="mt-6 @container">
                <div className="flex overflow-hidden rounded-xl border border-[#3b5445] bg-[#111814]">
                  <table className="w-full">
                    <thead className="border-b border-[#3b5445]">
                      <tr className="bg-[#1b2720]">
                        <th className="px-4 py-3 text-left w-16 text-sm font-medium text-slate-400">Image</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Product Title</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">SKU</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Category</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Price</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-t-[#3b5445] hover:bg-white/5 transition-colors">
                        <td className="h-[72px] px-4 py-2 w-16">
                          <div
                            className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg w-10 h-10"
                            data-alt="Solitaire Engagement Ring"
                            style={{
                              backgroundImage:
                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAmDTestOP_PNRfq8uxvY4-VTkUrfHJfy-8mO06wKYETu4IHipiC1gQ9UHdbaKVk-PLPwN6tK1ig4eEVzxWsjXS3lULDIJY4hCFbAyzAQcrEE1coABvbuudmL34D8Alp_fyb0mdXp2kNEuJg2bx4g63HVZ-V8B18Iuwpz7Fj4yO7ZBwl_C6ANWVCE65LJg9Y_E8-tgz6XZWLC6ra6WS0kuc8Nygq-6EBZ60UIHFrWZ-UY49_4rwAU8ELtdsiTNcCfgoXmrTREuA_UA")',
                            }}
                          ></div>
                        </td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-200">Solitaire Engagement Ring</td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-400">RNG-SOL-001</td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-400">Rings</td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-400">$2,450.00</td>
                        <td className="px-4 py-2">
                          <span className="inline-flex items-center rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">Published</span>
                        </td>
                        <td className="px-4 py-2">
                          <div className="flex items-center gap-2">
                            <button className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-white/10 hover:text-white transition-colors"><span className="material-symbols-outlined text-lg" style={iconStyle}>edit</span></button>
                            <button className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"><span className="material-symbols-outlined text-lg" style={iconStyle}>delete</span></button>
                          </div>
                        </td>
                      </tr>
                      <tr className="border-t border-t-[#3b5445] hover:bg-white/5 transition-colors">
                        <td className="h-[72px] px-4 py-2 w-16">
                          <div
                            className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg w-10 h-10"
                            data-alt="Sapphire Teardrop Pendant"
                            style={{
                              backgroundImage:
                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA563bfHqwR0Sn3H_Cf3ydqFV61jYFAX_qTQ7tpyc5j8tHJgzT087VriAEThOZXHjTZSkBs2dlgto9s87mMk9mIOzvegsvjKahV5vN-5Ohlxn892PQI12VxfCielKZfuAsaAtb-PGi3-yBaQu-h4Yc_qp7rhoTosXl3wajaCEd-NcHmeN99SYuoqTYe0v0l2Zd8CGgF4q4FmEU0avaYVwpAJYbEqXF-x98RCylQREh6bATTj2ezVFEc4g69v9EYf2H-YK36tSNOoFg")',
                            }}
                          ></div>
                        </td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-200">Sapphire Teardrop Pendant</td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-400">NEC-SAP-003</td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-400">Necklaces</td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-400">$1,800.00</td>
                        <td className="px-4 py-2">
                          <span className="inline-flex items-center rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">Published</span>
                        </td>
                        <td className="px-4 py-2">
                          <div className="flex items-center gap-2">
                            <button className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-white/10 hover:text-white transition-colors"><span className="material-symbols-outlined text-lg" style={iconStyle}>edit</span></button>
                            <button className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"><span className="material-symbols-outlined text-lg" style={iconStyle}>delete</span></button>
                          </div>
                        </td>
                      </tr>
                      <tr className="border-t border-t-[#3b5445] hover:bg-white/5 transition-colors">
                        <td className="h-[72px] px-4 py-2 w-16">
                          <div
                            className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg w-10 h-10"
                            data-alt="Classic Gold Hoops"
                            style={{
                              backgroundImage:
                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCP88dsT4o4S70AIKsReo02rxmQ6cWFoIjJaiOt06AGHU3xNpHX51zbgrDFqnUW_SGNtyYddyVfx3ccvbw06OY7JLGMQlWJzQSmByXGp76cU7TSD-yoyR3PN61WdFcOIvdDkgRVARoHU7IPv4QfX1twzttp56wisciI3RDTdOFRT394zffZ3vxeUMHAcbPd54dCUPg7WIUv8NTUbUGMN9VTn7wkXO59Ii8GqV6jFoTOdyzBV_0lAHQicQukAHdNNFehmv6rPpctspM")',
                            }}
                          ></div>
                        </td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-200">Classic Gold Hoops</td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-400">ERN-GLD-002</td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-400">Earrings</td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-400">$850.00</td>
                        <td className="px-4 py-2">
                          <span className="inline-flex items-center rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-medium text-yellow-400">Draft</span>
                        </td>
                        <td className="px-4 py-2">
                          <div className="flex items-center gap-2">
                            <button className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-white/10 hover:text-white transition-colors"><span className="material-symbols-outlined text-lg" style={iconStyle}>edit</span></button>
                            <button className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"><span className="material-symbols-outlined text-lg" style={iconStyle}>delete</span></button>
                          </div>
                        </td>
                      </tr>
                      <tr className="border-t border-t-[#3b5445] hover:bg-white/5 transition-colors">
                        <td className="h-[72px] px-4 py-2 w-16">
                          <div
                            className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg w-10 h-10"
                            data-alt="Emerald Tennis Bracelet"
                            style={{
                              backgroundImage:
                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB1IvxooiC5_uHnBDEQI7Iuyf97Ii8e4kHgnMJVb2cDyq3O8kPcwc-gc7gw_n0J9G3myLuUU1EIltKBmErB4nMVvV43PCTQCA47b-kJwK_nJvkzD7TANZL2GVfzJ3akU0yBBxQCnwFDDeMkZmRbH1WEJDhkRsGq5MF6b_0yX7Hxm6FFXEoHH6WQw4HxpHOeiRPRpmPI3maknkG11H52l_cldPWlrSPgeiNYCJETfvNTHHAxyTAW0q_61gakKa6g3i9VOEiPzpSuJO8")',
                            }}
                          ></div>
                        </td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-200">Emerald Tennis Bracelet</td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-400">BRC-EMD-005</td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-400">Bracelets</td>
                        <td className="px-4 py-2 text-sm font-normal leading-normal text-slate-400">$4,200.00</td>
                        <td className="px-4 py-2">
                          <span className="inline-flex items-center rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400">Out of Stock</span>
                        </td>
                        <td className="px-4 py-2">
                          <div className="flex items-center gap-2">
                            <button className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-white/10 hover:text-white transition-colors"><span className="material-symbols-outlined text-lg" style={iconStyle}>edit</span></button>
                            <button className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"><span className="material-symbols-outlined text-lg" style={iconStyle}>delete</span></button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <p className="text-sm text-slate-400">
                  Showing <span className="font-medium text-slate-200">1</span> to <span className="font-medium text-slate-200">4</span> of <span className="font-medium text-slate-200">15</span> results
                </p>
                <div className="flex items-center gap-2">
                  <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3b5445] bg-[#1b2720] text-slate-300 hover:bg-[#28392f] transition-colors disabled:opacity-50" disabled>
                    <span className="material-symbols-outlined text-xl" style={iconStyle}>chevron_left</span>
                  </button>
                  <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3b5445] bg-[#1b2720] text-slate-300 hover:bg-[#28392f] transition-colors">
                    <span className="material-symbols-outlined text-xl" style={iconStyle}>chevron_right</span>
                  </button>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;

