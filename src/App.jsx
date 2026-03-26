// npm install axios
// Update the TOKEN in src/api/axios.js with a valid JWT
// npm run dev
// Requires Spring backend running on http://localhost:8080

import { useState, useEffect } from 'react'
import { getProducts, createProduct, updateProduct, deleteProduct } from './api/products'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'

export default function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  // The product being edited — null means we're in "create" mode
  const [editingProduct, setEditingProduct] = useState(null)

  // Initial load
  useEffect(() => {
    loadProducts()
  }, [])

  async function loadProducts() {
    setLoading(true)
    setError(null)
    try {
      const data = await getProducts()
      setProducts(data)
    } catch (err) {
      setError(err.response?.status === 401
        ? 'Unauthorized — update the TOKEN in src/api/axios.js'
        : 'Failed to load products'
      )
    } finally {
      setLoading(false)
    }
  }

  async function handleCreate(data) {
    const created = await createProduct(data)
    // Add to local state — no re-fetch needed
    setProducts(prev => [...prev, created])
  }

  async function handleUpdate(id, data) {
    const updated = await updateProduct(id, data)
    // Replace the old product in local state
    setProducts(prev => prev.map(p => p.id === id ? updated : p))
    setEditingProduct(null)
  }

  async function handleDelete(id) {
    await deleteProduct(id)
    // Remove from local state
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  function handleEdit(product) {
    setEditingProduct(product)
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleCancelEdit() {
    setEditingProduct(null)
  }

  // Route the form submission to create or update
  async function handleFormSubmit(data) {
    if (editingProduct) {
      await handleUpdate(editingProduct.id, data)
    } else {
      await handleCreate(data)
    }
  }

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '24px', fontFamily: 'sans-serif' }}>
      <h1>Axios CRUD</h1>

      {/* Form — create or edit mode */}
      <ProductForm
        product={editingProduct}
        onSubmit={handleFormSubmit}
        onCancel={editingProduct ? handleCancelEdit : null}
      />

      {/* Product list */}
      {loading && <p>Loading...</p>}
      {error && (
        <div style={{ padding: '12px', background: '#fee2e2', color: '#dc2626', borderRadius: '6px', marginBottom: '16px' }}>
          {error}
        </div>
      )}
      {!loading && !error && (
        <ProductList
          products={products}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  )
}
