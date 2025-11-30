import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Utility class for safe JSON file operations
 * Handles reading, writing, and creating default files
 */
class JsonManager {
  /**
   * Read a JSON file with fallback to default value
   * @param {string} filePath - Relative path from project root
   * @param {*} defaultValue - Default value if file doesn't exist
   * @returns {Promise<*>} Parsed JSON content or default value
   */
  static async read(filePath, defaultValue = null) {
    try {
      const fullPath = path.join(__dirname, '../../', filePath);
      const content = await fs.readFile(fullPath, 'utf-8');
      return JSON.parse(content);
    } catch (error) {
      if (error.code === 'ENOENT') {
        console.warn(`JSON file not found: ${filePath}. Using default value.`);
        return defaultValue;
      }
      console.error(`Error reading JSON file ${filePath}:`, error.message);
      return defaultValue;
    }
  }

  /**
   * Write data to a JSON file
   * @param {string} filePath - Relative path from project root
   * @param {*} data - Data to write (will be stringified)
   * @returns {Promise<void>}
   */
  static async write(filePath, data) {
    try {
      const fullPath = path.join(__dirname, '../../', filePath);
      
      // Create directory if it doesn't exist
      const dir = path.dirname(fullPath);
      await fs.mkdir(dir, { recursive: true });
      
      await fs.writeFile(fullPath, JSON.stringify(data, null, 2), 'utf-8');
      console.log(`✓ Successfully saved: ${filePath}`);
    } catch (error) {
      console.error(`Error writing JSON file ${filePath}:`, error.message);
      throw error;
    }
  }

  /**
   * Check if a JSON file exists
   * @param {string} filePath - Relative path from project root
   * @returns {Promise<boolean>}
   */
  static async exists(filePath) {
    try {
      const fullPath = path.join(__dirname, '../../', filePath);
      await fs.access(fullPath);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Initialize a JSON file with default data if it doesn't exist
   * @param {string} filePath - Relative path from project root
   * @param {*} defaultData - Default data to write
   * @returns {Promise<*>} The file content (either existing or newly created)
   */
  static async initialize(filePath, defaultData) {
    const exists = await this.exists(filePath);
    if (!exists) {
      await this.write(filePath, defaultData);
      return defaultData;
    }
    return this.read(filePath, defaultData);
  }
}

export default JsonManager;
