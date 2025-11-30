import { getLayout, getNavbar } from './layout.js';

export const renderDashboard = (totalProducts, totalTickets, totalSalesRequests, products) => {
  const productRows = products.slice(0, 10).map(p => `
    <tr class="border-t border-gray-700 hover:bg-gray-700 transition">
        <td class="px-6 py-4">${p.id}</td>
        <td class="px-6 py-4">${p.name}</td>
        <td class="px-6 py-4">
            <span class="px-2 py-1 rounded text-sm ${p.stock > 0 ? 'bg-green-900 text-green-100' : 'bg-red-900 text-red-100'}">
                ${p.stock}
            </span>
        </td>
        <td class="px-6 py-4">
            <span class="px-2 py-1 rounded text-sm ${
              p.status === 'available' ? 'bg-green-900 text-green-100' :
              p.status === 'out_of_stock' ? 'bg-red-900 text-red-100' :
              'bg-yellow-900 text-yellow-100'
            }">
                ${p.status}
            </span>
        </td>
        <td class="px-6 py-4">
            <div class="flex gap-2">
                <a href="/products/edit/${p.id}" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm transition">
                    Edit
                </a>
                <button onclick="if(confirm('Delete product ${p.id}?')) window.location.href='/products/delete/${p.id}'" class="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm transition">
                    Delete
                </button>
            </div>
        </td>
    </tr>
  `).join('');

  const content = `
    ${getNavbar('dashboard')}
    
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 class="text-4xl font-bold mb-8">📊 Dashboard</h1>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div class="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                <p class="text-gray-400 text-sm">Total Products</p>
                <p class="text-4xl font-bold text-blue-400">${totalProducts}</p>
            </div>
            <div class="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                <p class="text-gray-400 text-sm">Total Tickets</p>
                <p class="text-4xl font-bold text-green-400">${totalTickets}</p>
            </div>
            <div class="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                <p class="text-gray-400 text-sm">Sales Requests</p>
                <p class="text-4xl font-bold text-orange-400">${totalSalesRequests}</p>
            </div>
        </div>

        <div class="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
            <div class="px-6 py-4 border-b border-gray-700">
                <h2 class="text-2xl font-bold">Recent Products</h2>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gray-700">
                        <tr>
                            <th class="px-6 py-3 text-left text-sm font-semibold">ID</th>
                            <th class="px-6 py-3 text-left text-sm font-semibold">Name</th>
                            <th class="px-6 py-3 text-left text-sm font-semibold">Stock</th>
                            <th class="px-6 py-3 text-left text-sm font-semibold">Status</th>
                            <th class="px-6 py-3 text-left text-sm font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${productRows || '<tr><td colspan="5" class="px-6 py-4 text-center text-gray-400">No products yet</td></tr>'}
                    </tbody>
                </table>
            </div>
            <div class="px-6 py-4 border-t border-gray-700">
                <a href="/products" class="text-blue-400 hover:text-blue-300">View all products →</a>
            </div>
        </div>
    </div>
  `;

  return getLayout('Dashboard', content);
};
