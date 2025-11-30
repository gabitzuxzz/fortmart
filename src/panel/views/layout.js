/**
 * Shared HTML layout template
 */

export const getLayout = (title, content) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} - FortMart Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body {
            background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
        }
    </style>
</head>
<body class="text-gray-100">
    ${content}
</body>
</html>
`;

export const getNavbar = (currentPage) => `
<nav class="bg-gray-900 border-b border-gray-700">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
            <div class="flex items-center gap-8">
                <h1 class="text-2xl font-bold text-blue-400">🛒 FortMart</h1>
                <div class="hidden md:flex gap-4">
                    <a href="/dashboard" class="px-3 py-2 rounded ${currentPage === 'dashboard' ? 'bg-blue-600' : 'hover:bg-gray-700'} transition">
                        📊 Dashboard
                    </a>
                    <a href="/products" class="px-3 py-2 rounded ${currentPage === 'products' ? 'bg-blue-600' : 'hover:bg-gray-700'} transition">
                        📦 Products
                    </a>
                    <a href="/servers" class="px-3 py-2 rounded ${currentPage === 'servers' ? 'bg-blue-600' : 'hover:bg-gray-700'} transition">
                        🖥️ Servers
                    </a>
                    <a href="/categories" class="px-3 py-2 rounded ${currentPage === 'categories' ? 'bg-blue-600' : 'hover:bg-gray-700'} transition">
                        🏷️ Categories
                    </a>
                    <a href="/settings" class="px-3 py-2 rounded ${currentPage === 'settings' ? 'bg-blue-600' : 'hover:bg-gray-700'} transition">
                        ⚙️ Settings
                    </a>
                </div>
            </div>
            <a href="/logout" class="px-4 py-2 bg-red-600 hover:bg-red-700 rounded transition">
                Logout
            </a>
        </div>
    </div>
</nav>
`;

export const renderLoginPage = (error = null) => {
  const errorHtml = error ? `
    <div class="mb-6 p-4 bg-red-900 border border-red-700 rounded text-red-100">
        <p>${error}</p>
    </div>
  ` : '';

  return getLayout('Login', `
    <div class="min-h-screen flex items-center justify-center px-4">
        <div class="w-full max-w-md bg-gray-800 rounded-lg shadow-2xl p-8 border border-gray-700">
            <h2 class="text-3xl font-bold text-center mb-8 text-blue-400">FortMart Admin Panel</h2>
            ${errorHtml}
            <form method="POST" action="/login" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium mb-2">Username</label>
                    <input 
                        type="text" 
                        name="user" 
                        required 
                        class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                        placeholder="Enter username"
                    />
                </div>
                <div>
                    <label class="block text-sm font-medium mb-2">Password</label>
                    <input 
                        type="password" 
                        name="pass" 
                        required 
                        class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                        placeholder="Enter password"
                    />
                </div>
                <button 
                    type="submit" 
                    class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition duration-200"
                >
                    Login
                </button>
            </form>
            <p class="text-center text-gray-400 text-sm mt-6">
                Default: admin / password123
            </p>
        </div>
    </div>
  `);
};
