import { getLayout, getNavbar } from './layout.js';

export const renderProductsList = (products) => {
  const productRows = products.map(p => `
    <tr class="border-t border-gray-700 hover:bg-gray-700 transition">
        <td class="px-6 py-4 font-mono text-sm">${p.id}</td>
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
              p.status === 'coming_soon' ? 'bg-blue-900 text-blue-100' :
              'bg-gray-700 text-gray-200'
            }">
                ${p.status}
            </span>
        </td>
        <td class="px-6 py-4">
            <div class="flex gap-2">
                <a href="/products/post/${p.id}" class="px-2 py-1 bg-purple-600 hover:bg-purple-700 rounded text-sm transition" title="Send Embed to Discord">
                    📤 Send
                </a>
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
    ${getNavbar('products')}
    
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="flex justify-between items-center mb-8">
            <h1 class="text-4xl font-bold">📦 Products</h1>
            <a href="/products/create" class="px-4 py-2 bg-green-600 hover:bg-green-700 rounded transition">
                ➕ Create New Product
            </a>
        </div>

        <div class="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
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
                        ${productRows || '<tr><td colspan="5" class="px-6 py-4 text-center text-gray-400">No products yet. Create one to get started!</td></tr>'}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  `;

  return getLayout('Products', content);
};

export const renderProductForm = (product = null, error = null, guilds = []) => {
  const isEditing = product !== null;
  const title = isEditing ? 'Edit Product' : 'Create New Product';
  const submitUrl = isEditing ? `/products/edit/${product.id}` : '/products/create';
  const buttonText = isEditing ? 'Update Product' : 'Create Product';

  const errorHtml = error ? `
    <div class="mb-6 p-4 bg-red-900 border border-red-700 rounded text-red-100">
        <p>${error}</p>
    </div>
  ` : '';

  // Build channel options
  let channelOptions = '<option value="">Select a channel...</option>';
  guilds.forEach(guild => {
    guild.channels.forEach(ch => {
      const isSelected = product && product.defaultChannel === ch.id ? 'selected' : '';
      channelOptions += `<option value="${ch.id}" ${isSelected} data-guild="${guild.name}">#${ch.name} (${guild.name})</option>`;
    });
  });

  const content = `
    ${getNavbar('products')}
    
    <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 class="text-4xl font-bold mb-8">${title}</h1>
        
        ${errorHtml}

        <form method="POST" action="${submitUrl}" enctype="multipart/form-data" class="bg-gray-800 rounded-lg border border-gray-700 p-8 space-y-6">
            <div>
                <label class="block text-sm font-medium mb-2">Product ID *</label>
                <input 
                    type="text" 
                    name="id" 
                    required
                    ${isEditing ? 'readonly' : ''}
                    value="${product ? product.id : ''}"
                    class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white ${isEditing ? 'bg-gray-600 cursor-not-allowed' : ''}"
                    placeholder="e.g., OG001"
                />
            </div>

            <div>
                <label class="block text-sm font-medium mb-2">Product Name *</label>
                <input 
                    type="text" 
                    name="name" 
                    required
                    value="${product ? product.name : ''}"
                    class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                    placeholder="e.g., Fortnite OG Account"
                />
            </div>

            <div>
                <label class="block text-sm font-medium mb-2">Description *</label>
                <textarea 
                    name="description" 
                    required
                    rows="4"
                    class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                    placeholder="Product description..."
                >${product ? product.description : ''}</textarea>
            </div>

            <div>
                <label class="block text-sm font-medium mb-2">Image URL sau Upload *</label>
                <div class="space-y-2">
                    <input 
                        type="url" 
                        name="imageUrl" 
                        value="${product ? product.imageUrl : ''}"
                        class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                        placeholder="https://example.com/image.jpg"
                    />
                    <div class="text-gray-400 text-sm text-center">SAU</div>
                    <input 
                        type="file" 
                        name="imageFile" 
                        accept="image/*"
                        class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                    />
                    <p class="text-gray-500 text-xs">Selectează o imagine din calculator. Dacă completezi ambele, URL-ul va fi prioritar.</p>
                </div>
            </div>

            <div>
                <label class="block text-sm font-medium mb-2">Features (one per line)</label>
                <textarea 
                    name="features" 
                    rows="3"
                    class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500 font-mono text-sm"
                    placeholder="Email Changeable&#10;Full Access&#10;All Platforms Linkable"
                >${product ? product.features.join('\n') : 'Email Changeable\nFull Access\nAll Platforms Linkable'}</textarea>
            </div>

            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium mb-2">Stock Quantity *</label>
                    <input 
                        type="number" 
                        name="stock" 
                        required
                        min="0"
                        value="${product ? product.stock : '0'}"
                        class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                    />
                </div>

                <div>
                    <label class="block text-sm font-medium mb-2">Status *</label>
                    <select 
                        name="status" 
                        required
                        class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                    >
                        <option value="available" ${product && product.status === 'available' ? 'selected' : ''}>Available</option>
                        <option value="out_of_stock" ${product && product.status === 'out_of_stock' ? 'selected' : ''}>Out of Stock</option>
                        <option value="coming_soon" ${product && product.status === 'coming_soon' ? 'selected' : ''}>Coming Soon</option>
                        <option value="paused" ${product && product.status === 'paused' ? 'selected' : ''}>Paused</option>
                    </select>
                </div>
            </div>

            <div>
                <label class="block text-sm font-medium mb-2">Default Channel for Posting (Optional)</label>
                <select 
                    name="defaultChannel"
                    class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                >
                    ${channelOptions}
                </select>
                <p class="text-gray-500 text-xs mt-1">Selectează canalul implicit unde să se posteze acest produs</p>
            </div>

            <div class="flex gap-4 pt-6">
                <button 
                    type="submit" 
                    class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition"
                >
                    ${buttonText}
                </button>
                <a 
                    href="/products" 
                    class="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded transition text-center"
                >
                    Cancel
                </a>
            </div>
        </form>
    </div>
  `;

  return getLayout(title, content);
};
