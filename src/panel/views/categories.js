import { getLayout, getNavbar } from './layout.js';

export const renderCategoriesPage = (categories) => {
  const categoryRows = categories.map(cat => `
    <div class="bg-gray-700 rounded-lg p-6 border border-gray-600 hover:border-blue-500 transition">
        <div class="flex justify-between items-start mb-4">
            <div>
                <h3 class="text-xl font-bold flex items-center gap-2">
                    <span>${cat.emoji}</span> ${cat.name}
                </h3>
                <p class="text-gray-400 text-sm mt-1">${cat.description}</p>
                <p class="text-gray-500 text-xs font-mono mt-2">ID: ${cat.id}</p>
            </div>
            <form method="POST" action="/categories/delete/${cat.id}" style="display: inline;">
                <button type="submit" onclick="return confirm('Delete this category?')" class="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm transition">
                    🗑️ Delete
                </button>
            </form>
        </div>
        
        <button onclick="document.getElementById('edit-modal-${cat.id}').style.display='block'" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm transition">
            ✏️ Edit
        </button>

        <!-- Edit Modal -->
        <div id="edit-modal-${cat.id}" style="display: none;" class="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50">
            <div class="bg-gray-800 rounded-lg border border-gray-700 p-8 max-w-md w-full">
                <h2 class="text-2xl font-bold mb-6">Edit Category</h2>
                
                <form method="POST" action="/categories/update/${cat.id}" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium mb-2">Name *</label>
                        <input 
                            type="text" 
                            name="name" 
                            required
                            value="${cat.name}"
                            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label class="block text-sm font-medium mb-2">Description *</label>
                        <textarea 
                            name="description" 
                            required
                            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                            rows="3"
                        >${cat.description}</textarea>
                    </div>

                    <div>
                        <label class="block text-sm font-medium mb-2">Emoji</label>
                        <input 
                            type="text" 
                            name="emoji" 
                            value="${cat.emoji}"
                            maxlength="2"
                            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    <div class="flex gap-2">
                        <button type="submit" class="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition">
                            Save
                        </button>
                        <button type="button" onclick="document.getElementById('edit-modal-${cat.id}').style.display='none'" class="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded transition">
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
  `).join('');

  const successMsg = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '').get('success')
    ? '<div class="mb-6 p-4 bg-green-900 border border-green-700 rounded text-green-100">✅ Success!</div>'
    : '';

  const errorMsg = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '').get('error')
    ? `<div class="mb-6 p-4 bg-red-900 border border-red-700 rounded text-red-100">❌ Error: ${new URLSearchParams(window.location.search).get('error')}</div>`
    : '';

  const content = `
    ${getNavbar('categories')}
    
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="flex justify-between items-center mb-8">
            <div>
                <h1 class="text-4xl font-bold">🏷️ Ticket Categories</h1>
                <p class="text-gray-400 mt-2">Manage "Buy Now" ticket categories</p>
            </div>
            <button onclick="document.getElementById('create-modal').style.display='block'" class="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-bold transition">
                ➕ Add Category
            </button>
        </div>

        ${successMsg}
        ${errorMsg}

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${categoryRows || '<div class="col-span-full text-center py-12"><p class="text-gray-400">No categories yet. Create one to get started!</p></div>'}
        </div>

        <!-- Create Modal -->
        <div id="create-modal" style="display: none;" class="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50">
            <div class="bg-gray-800 rounded-lg border border-gray-700 p-8 max-w-md w-full">
                <h2 class="text-2xl font-bold mb-6">Create New Category</h2>
                
                <form method="POST" action="/categories/create" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium mb-2">Name *</label>
                        <input 
                            type="text" 
                            name="name" 
                            required
                            placeholder="e.g., Premium Purchase"
                            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label class="block text-sm font-medium mb-2">Description *</label>
                        <textarea 
                            name="description" 
                            required
                            placeholder="e.g., For premium account purchases"
                            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                            rows="3"
                        ></textarea>
                    </div>

                    <div>
                        <label class="block text-sm font-medium mb-2">Emoji</label>
                        <input 
                            type="text" 
                            name="emoji" 
                            value="🛒"
                            maxlength="2"
                            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    <div class="flex gap-2">
                        <button type="submit" class="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition">
                            Create
                        </button>
                        <button type="button" onclick="document.getElementById('create-modal').style.display='none'" class="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded transition">
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>

        <script>
            // Close modal when clicking outside
            window.onclick = function(event) {
                const modals = document.querySelectorAll('[id*="modal"]');
                modals.forEach(modal => {
                    if (event.target === modal) {
                        modal.style.display = 'none';
                    }
                });
            }
        </script>
    </div>
  `;

  return getLayout('Ticket Categories', content);
};
