import React from 'react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';

const Admin: React.FC = () => {
  const iconStyle: React.CSSProperties = {
    fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
  };

  return (
    <div className="dark">
      <div className="font-display bg-background-light dark:bg-background-dark text-white">
        <div className="relative flex h-auto min-h-screen w-full flex-col">
          <div className="flex h-full min-h-screen">
            <AdminSidebar />
            <main className="flex-1 flex-col p-8 overflow-y-auto">
              <div className="mx-auto max-w-7xl">
                <div className="flex flex-wrap justify-between gap-4 items-center mb-8">
                  <h1 className="text-white text-4xl font-black tracking-tighter">Add New Product</h1>
                  <div className="flex items-center gap-4">
                    <Link className="flex cursor-pointer items-center justify-center rounded-lg h-10 px-4 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-white/10 transition-colors text-slate-300" to="/">
                      <span className="material-symbols-outlined mr-2 text-base" style={iconStyle}>arrow_back</span>
                      <span className="truncate">Back to Website</span>
                    </Link>
                    <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-transparent border border-[#5c9ead] text-[#5c9ead] text-sm font-bold tracking-wide hover:bg-[#5c9ead]/10">
                      <span className="truncate">Preview</span>
                    </button>
                    <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-700 text-white text-sm font-bold tracking-wide">
                      <span className="truncate">Save Draft</span>
                    </button>
                    <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#a7d7c5] text-[#121212] text-sm font-bold tracking-wide">
                      <span className="truncate">Publish Product</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1 flex flex-col gap-6">
                <div className="bg-[#1a1a1a] p-6 rounded-xl">
                  <h3 className="text-white text-lg font-bold tracking-tight mb-2">Product Images</h3>
                  <p className="text-gray-400 text-sm font-normal mb-4">Drag &amp; drop images or click to upload. The first image is the primary.</p>
                  <div className="flex flex-col items-center gap-6 rounded-lg border-2 border-dashed border-gray-600 px-6 py-14 hover:border-[#a7d7c5] transition-colors">
                    <span className="material-symbols-outlined text-gray-400 text-5xl" style={iconStyle}>cloud_upload</span>
                    <div className="flex flex-col items-center gap-1">
                      <p className="text-white text-base font-bold tracking-tight">Upload Images</p>
                      <p className="text-gray-400 text-sm font-normal">Drag and drop your files here</p>
                    </div>
                    <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-700 text-white text-sm font-bold tracking-wide">
                      <span className="truncate">Browse Files</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 flex flex-col gap-6">
                <div className="bg-[#1a1a1a] p-6 rounded-xl">
                  <h3 className="text-white text-lg font-bold tracking-tight mb-4">Basic Details</h3>
                  <div className="flex flex-col gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="product-name">Product Name</label>
                      <input className="w-full rounded-lg border border-gray-600 bg-[#121212] p-2.5 text-white placeholder-gray-500 focus:border-[#a7d7c5] focus:ring-[#a7d7c5]" id="product-name" placeholder="e.g. Diamond Solitaire Ring" type="text" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="sku">SKU</label>
                      <input className="w-full rounded-lg border border-gray-600 bg-[#121212] p-2.5 text-white placeholder-gray-500 focus:border-[#a7d7c5] focus:ring-[#a7d7c5]" id="sku" placeholder="e.g. RNG-SOL-001" type="text" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="description">Product Description</label>
                      <textarea className="w-full rounded-lg border border-gray-600 bg-[#121212] p-2.5 text-white placeholder-gray-500 focus:border-[#a7d7c5] focus:ring-[#a7d7c5]" id="description" placeholder="Provide a detailed description of the product..." rows={6}></textarea>
                    </div>
                  </div>
                </div>

                <div className="bg-[#1a1a1a] p-6 rounded-xl">
                  <h3 className="text-white text-lg font-bold tracking-tight mb-4">Pricing &amp; Inventory</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="price">Price</label>
                      <div className="relative">
                        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">$</span>
                        <input className="w-full rounded-lg border border-gray-600 bg-[#121212] p-2.5 pl-7 text-white placeholder-gray-500 focus:border-[#a7d7c5] focus:ring-[#a7d7c5]" id="price" placeholder="1999.99" type="text" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="stock">Stock Quantity</label>
                      <input className="w-full rounded-lg border border-gray-600 bg-[#121212] p-2.5 text-white placeholder-gray-500 focus:border-[#a7d7c5] focus:ring-[#a7d7c5]" id="stock" placeholder="10" type="number" />
                    </div>
                  </div>
                </div>

                <div className="bg-[#1a1a1a] p-6 rounded-xl">
                  <h3 className="text-white text-lg font-bold tracking-tight mb-4">Categorization</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="category">Category</label>
                      <select className="w-full rounded-lg border border-gray-600 bg-[#121212] p-2.5 text-white focus:border-[#a7d7c5] focus:ring-[#a7d7c5]" id="category">
                        <option>Rings</option>
                        <option>Necklaces</option>
                        <option>Earrings</option>
                        <option>Bracelets</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="materials">Materials</label>
                      <input className="w-full rounded-lg border border-gray-600 bg-[#121212] p-2.5 text-white placeholder-gray-500 focus:border-[#a7d7c5] focus:ring-[#a7d7c5]" id="materials" placeholder="18k Gold, Platinum" type="text" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="gemstones">Gemstones</label>
                      <input className="w-full rounded-lg border border-gray-600 bg-[#121212] p-2.5 text-white placeholder-gray-500 focus:border-[#a7d7c5] focus:ring-[#a7d7c5]" id="gemstones" placeholder="Diamond, Sapphire" type="text" />
                    </div>
                  </div>
                </div>

                <div className="bg-[#1a1a1a] p-6 rounded-xl">
                  <h3 className="text-white text-lg font-bold tracking-tight mb-4">Visibility &amp; Status</h3>
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex items-center gap-3">
                      <label className="relative inline-flex items-center cursor-pointer" htmlFor="in-stock-toggle">
                        <input defaultChecked className="sr-only peer" id="in-stock-toggle" type="checkbox" value="" />
                        <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-focus:ring-2 peer-focus:ring-[#5c9ead] peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#a7d7c5]"></div>
                      </label>
                      <span className="text-sm font-medium text-gray-300">In Stock</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="relative inline-flex items-center cursor-pointer" htmlFor="featured-toggle">
                        <input className="sr-only peer" id="featured-toggle" type="checkbox" value="" />
                        <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-focus:ring-2 peer-focus:ring-[#5c9ead] peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#a7d7c5]"></div>
                      </label>
                      <span className="text-sm font-medium text-gray-300">Featured Product</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;

