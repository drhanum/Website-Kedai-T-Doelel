import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, CalendarDays, ImagePlus, LogOut, Pencil, Plus, Store, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { formatPriceRange } from '../lib/formatPriceRange'

const emptyForm = {
  name: '',
  category: 'kuliner',
  subcategory: '',
  price_min: '',
  price_max: '',
  is_featured: false,
  description: '',
  image_url: '',
}

const emptyMomentForm = {
  title: '',
  event_date: '',
  location: '',
  description: '',
  image_url: '',
}

function AdminPage({ section = 'home' }) {
  const [session, setSession] = useState(null)
  const [authError, setAuthError] = useState('')
  const [products, setProducts] = useState([])
  const [moments, setMoments] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [momentForm, setMomentForm] = useState(emptyMomentForm)
  const [editingId, setEditingId] = useState(null)
  const [editingMomentId, setEditingMomentId] = useState(null)
  const [message, setMessage] = useState('')
  const [momentMessage, setMomentMessage] = useState('')
  const [uploading, setUploading] = useState(false)
  const [email, setEmail] = useState('')
  const [otpCode, setOtpCode] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otpLoading, setOtpLoading] = useState(false)

  const loadProducts = useCallback(async () => {
    if (!supabase) return
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) setMessage(error.message)
    else setProducts(data ?? [])
  }, [])

  const loadMoments = useCallback(async () => {
    if (!supabase) return
    const { data, error } = await supabase
      .from('special_moments')
      .select('*')
      .order('event_date', { ascending: false })
      .order('created_at', { ascending: false })
    if (error) setMomentMessage(error.message)
    else setMoments(data ?? [])
  }, [])

  useEffect(() => {
    if (!supabase) return

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      if (data.session) {
        loadProducts()
        loadMoments()
      }
    })
    const { data } = supabase.auth.onAuthStateChange((_, nextSession) => {
      setSession(nextSession)
      if (nextSession) {
        loadProducts()
        loadMoments()
      }
    })
    return () => data.subscription.unsubscribe()
  }, [loadMoments, loadProducts])

  const logout = async () => {
    await supabase.auth.signOut()
  }

  const requestEmailOtp = async (address) => {
    if (!supabase) throw new Error('Supabase belum dikonfigurasi.')
    const { data, error } = await supabase.functions.invoke('admin-email-otp', {
      body: { email: address },
    })
    if (error) {
      if (error.context instanceof Response) {
        const responseBody = await error.context.clone().json().catch(() => null)
        if (responseBody?.error) throw new Error(responseBody.error)
      }
      throw error
    }
    if (data?.error) throw new Error(data.error)
    return data
  }

  const sendEmailOtp = async (event) => {
    event?.preventDefault()
    setOtpLoading(true)
    setAuthError('')
    const normalizedEmail = email.trim().toLowerCase()
    try {
      await requestEmailOtp(normalizedEmail)
      setOtpSent(true)
      setMessage(`Jika ${normalizedEmail} terdaftar, kode OTP akan dikirim ke email tersebut.`)
    } catch (error) {
      setAuthError(error.message)
    } finally {
      setOtpLoading(false)
    }
  }

  const verifyEmailOtp = async (event) => {
    event?.preventDefault()
    setOtpLoading(true)
    setAuthError('')
    try {
      const { error } = await supabase.auth.verifyOtp({
        email: email.trim().toLowerCase(),
        token: otpCode.trim(),
        type: 'email',
      })
      if (error) throw error
    } catch (error) {
      setAuthError(error.message)
    } finally {
      setOtpLoading(false)
    }
  }

  const updateForm = (event) => {
    const { name, value, type, checked } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  const uploadImage = async (event) => {
    const file = event.target.files?.[0]
    if (!file || !supabase) return

    setUploading(true)
    setMessage('')
    const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '-')}`
    const { error: uploadError } = await supabase.storage
      .from('product-images')
      .upload(fileName, file, { upsert: false })

    if (uploadError) {
      setMessage(uploadError.message)
    } else {
      const { data } = supabase.storage.from('product-images').getPublicUrl(fileName)
      setForm((current) => ({ ...current, image_url: data.publicUrl }))
    }
    setUploading(false)
  }

  const saveProduct = async (event) => {
    event.preventDefault()
    if (!supabase) return

    const priceMin = form.price_min.trim() === '' ? null : Number(form.price_min)
    const priceMax = form.price_max.trim() === '' ? null : Number(form.price_max)
    if (priceMin !== null && priceMax !== null && priceMin > priceMax) {
      setMessage('Harga minimum tidak boleh melebihi harga maksimum.')
      return
    }

    const payload = {
      name: form.name,
      category: form.category,
      subcategory: form.subcategory,
      price: priceMin ?? priceMax ?? 0,
      price_min: priceMin,
      price_max: priceMax,
      is_featured: form.is_featured,
      description: form.description,
      image_url: form.image_url,
      is_active: editingId
        ? products.find((product) => product.id === editingId)?.is_active ?? true
        : true,
    }

    const operation = editingId
      ? supabase.from('products').update(payload).eq('id', editingId)
      : supabase.from('products').insert(payload)

    const { error } = await operation
    if (error) {
      setMessage(error.message)
      return
    }

    setMessage(editingId ? 'Produk berhasil diperbarui.' : 'Produk berhasil ditambahkan.')
    setForm(emptyForm)
    setEditingId(null)
    loadProducts()
  }

  const editProduct = (product) => {
    setEditingId(product.id)
    setForm({
      name: product.name ?? '',
      category: product.category ?? 'kuliner',
      subcategory: product.subcategory ?? '',
      price_min: String(product.price_min ?? ''),
      price_max: String(product.price_max ?? ''),
      is_featured: product.is_featured ?? false,
      description: product.description ?? '',
      image_url: product.image_url ?? '',
    })
  }

  const deleteProduct = async (product) => {
    if (!window.confirm(`Hapus produk "${product.name}"?`)) return
    const { error } = await supabase.from('products').delete().eq('id', product.id)
    if (error) setMessage(error.message)
    else loadProducts()
  }

  const updateMomentForm = (event) => {
    const { name, value } = event.target
    setMomentForm((current) => ({ ...current, [name]: value }))
  }

  const uploadMomentImage = async (event) => {
    const file = event.target.files?.[0]
    if (!file || !supabase) return

    setUploading(true)
    setMomentMessage('')
    try {
      const fileName = `moments/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '-')}`
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(fileName, file, { upsert: false })

      if (uploadError) throw uploadError

      const { data } = supabase.storage.from('product-images').getPublicUrl(fileName)
      setMomentForm((current) => ({ ...current, image_url: data.publicUrl }))
    } catch (error) {
      setMomentMessage(error.message)
    } finally {
      setUploading(false)
      event.target.value = ''
    }
  }

  const saveMoment = async (event) => {
    event.preventDefault()
    if (!supabase) return
    if (!momentForm.image_url) {
      setMomentMessage('Upload foto event terlebih dahulu.')
      return
    }

    const payload = {
      title: momentForm.title.trim(),
      event_date: momentForm.event_date,
      location: momentForm.location.trim() || null,
      description: momentForm.description.trim() || null,
      image_url: momentForm.image_url,
    }
    const operation = editingMomentId
      ? supabase.from('special_moments').update(payload).eq('id', editingMomentId)
      : supabase.from('special_moments').insert(payload)

    const { error } = await operation
    if (error) {
      setMomentMessage(error.message)
      return
    }

    setMomentMessage(editingMomentId ? 'Momen berhasil diperbarui.' : 'Momen berhasil ditambahkan.')
    setMomentForm(emptyMomentForm)
    setEditingMomentId(null)
    loadMoments()
  }

  const editMoment = (moment) => {
    setEditingMomentId(moment.id)
    setMomentForm({
      title: moment.title ?? '',
      event_date: moment.event_date ?? '',
      location: moment.location ?? '',
      description: moment.description ?? '',
      image_url: moment.image_url ?? '',
    })
    setMomentMessage('')
  }

  const deleteMoment = async (moment) => {
    if (!window.confirm(`Hapus dokumentasi "${moment.title}"?`)) return
    const { error } = await supabase.from('special_moments').delete().eq('id', moment.id)
    if (error) setMomentMessage(error.message)
    else loadMoments()
  }

  if (!supabase) {
    return (
      <div className="admin-page container">
        <div className="admin-empty">Supabase belum dikonfigurasi. Isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY` pada file `.env`.</div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="admin-page">
        <form className="admin-login" onSubmit={otpSent ? verifyEmailOtp : sendEmailOtp}>
          <p className="eyebrow">Area pemilik toko</p>
          <h1>Masuk via Email</h1>
          <label>Email admin<input type="email" autoComplete="email" value={email} onChange={(event) => { setEmail(event.target.value); setOtpSent(false); setOtpCode('') }} placeholder="email@contoh.com" required /></label>
          {otpSent && (
            <label>Kode OTP<input type="text" inputMode="numeric" autoComplete="one-time-code" maxLength="8" value={otpCode} onChange={(event) => setOtpCode(event.target.value.replace(/\D/g, ''))} placeholder="Kode dari email" required /></label>
          )}
          {authError && <p className="admin-error">{authError}</p>}
          {message && !authError && <p className="admin-message">{message}</p>}
          <button type="submit" className="primary-button" disabled={otpLoading}>
            {otpLoading ? 'Memproses...' : otpSent ? 'Verifikasi OTP' : 'Kirim Kode Email'}
          </button>
          {otpSent && <button type="button" className="outline-button" onClick={sendEmailOtp}>Kirim ulang OTP</button>}
        </form>
      </div>
    )
  }

  return (
    <div className="admin-page">
      <div className="admin-header container">
        <div><p className="eyebrow">Dashboard toko</p><h1>Dashboard Toko</h1></div>
        <button type="button" className="outline-button" onClick={logout}><LogOut size={16} /> Keluar</button>
      </div>

      {section === 'home' ? (
        <div className="admin-dashboard-options container">
          <Link to="/admin/kelola-toko" className="admin-dashboard-option">
            <Store size={26} />
            <div>
              <h2>Kelola Toko</h2>
              <p>Atur katalog produk, harga, dan foto produk.</p>
            </div>
          </Link>
          <Link to="/admin/momen-spesial" className="admin-dashboard-option">
            <CalendarDays size={26} />
            <div>
              <h2>Momen Spesial</h2>
              <p>Unggah dokumentasi event dan kelola cerita kegiatan.</p>
            </div>
          </Link>
        </div>
      ) : (
        <>
          <nav className="admin-dashboard-nav container" aria-label="Navigasi dashboard">
            <Link to="/admin" className="admin-back-link"><ArrowLeft size={16} /> Kembali ke Dashboard</Link>
            <Link className={section === 'products' ? 'active' : ''} to="/admin/kelola-toko">Kelola Toko</Link>
            <Link className={section === 'moments' ? 'active' : ''} to="/admin/momen-spesial">Momen Spesial</Link>
          </nav>
        </>
      )}

      {section === 'products' && <div className="admin-layout container">
        <form className="admin-form" onSubmit={saveProduct}>
          <h2>{editingId ? 'Edit Produk' : 'Tambah Produk'}</h2>
          <label>Nama Produk<input name="name" value={form.name} onChange={updateForm} required /></label>
          <label>Kategori<select name="category" value={form.category} onChange={updateForm}><option value="kuliner">Kuliner / Makanan</option><option value="buket">Buket & Hampers</option><option value="mukena">Mukena & Ibadah</option></select></label>
          <label>Sub-kategori<input name="subcategory" value={form.subcategory} onChange={updateForm} placeholder="Contoh: Mie" /></label>
          <label>Harga minimum (Rp, opsional)<input name="price_min" type="number" min="0" value={form.price_min} onChange={updateForm} /></label>
          <label>Harga maksimum (Rp, opsional)<input name="price_max" type="number" min="0" value={form.price_max} onChange={updateForm} /></label>
          <label className="admin-checkbox"><input name="is_featured" type="checkbox" checked={form.is_featured} onChange={updateForm} />Tandai sebagai produk unggulan</label>
          <label>Keterangan<textarea name="description" value={form.description} onChange={updateForm} rows="3" /></label>
          <label className="admin-image-upload">
            <ImagePlus size={20} />
            <span>{uploading ? 'Mengunggah...' : 'Upload foto produk'}</span>
            <input type="file" accept="image/*" onChange={uploadImage} />
          </label>
          {form.image_url && <img className="admin-image-preview" src={form.image_url} alt="Preview produk" />}
          {message && <p className="admin-message">{message}</p>}
          <button type="submit" className="primary-button" disabled={uploading}>{editingId ? <Pencil size={16} /> : <Plus size={16} />} {editingId ? 'Simpan Perubahan' : 'Tambah Produk'}</button>
        </form>

        <div className="admin-products">
          <h2>Daftar Produk</h2>
          {products.map((product) => (
            <article key={product.id} className="admin-product-row">
              {product.image_url ? <img src={product.image_url} alt={product.name} /> : <div className="admin-product-placeholder">NT</div>}
              <div><strong>{product.name}</strong><span>{product.category} • {formatPriceRange(product)}{product.is_featured ? ' • Unggulan' : ''}</span></div>
              <button type="button" className="icon-button" onClick={() => editProduct(product)} aria-label={`Edit ${product.name}`}><Pencil size={16} /></button>
              <button type="button" className="icon-button danger" onClick={() => deleteProduct(product)} aria-label={`Hapus ${product.name}`}><Trash2 size={16} /></button>
            </article>
          ))}
        </div>
      </div>}

      {section === 'moments' && <>
        <div className="admin-section-heading container">
        <p className="eyebrow">Dokumentasi kegiatan</p>
        <h2>Momen Spesial</h2>
        <p>Tambahkan cerita dan foto saat Kedai T&apos;Doelel hadir di sebuah event.</p>
        </div>
        <div className="admin-layout container">
        <form className="admin-form" onSubmit={saveMoment}>
          <h2>{editingMomentId ? 'Edit Momen Spesial' : 'Tambah Momen Spesial'}</h2>
          <label>Nama event<input name="title" value={momentForm.title} onChange={updateMomentForm} required /></label>
          <label>Tanggal event<input name="event_date" type="date" value={momentForm.event_date} onChange={updateMomentForm} required /></label>
          <label>Lokasi<input name="location" value={momentForm.location} onChange={updateMomentForm} placeholder="Contoh: Purwakarta" /></label>
          <label>Cerita event<textarea name="description" value={momentForm.description} onChange={updateMomentForm} rows="3" /></label>
          <label className="admin-image-upload">
            <ImagePlus size={20} />
            <span>{uploading ? 'Mengunggah...' : 'Upload foto event'}</span>
            <input type="file" accept="image/*" onChange={uploadMomentImage} disabled={uploading} />
          </label>
          {momentForm.image_url && <img className="admin-image-preview" src={momentForm.image_url} alt="Preview foto event" />}
          {momentMessage && <p className="admin-message">{momentMessage}</p>}
          <button type="submit" className="primary-button" disabled={uploading}>
            {editingMomentId ? <Pencil size={16} /> : <Plus size={16} />}
            {editingMomentId ? 'Simpan Perubahan' : 'Tambah Momen'}
          </button>
          {editingMomentId && (
            <button type="button" className="outline-button" onClick={() => { setEditingMomentId(null); setMomentForm(emptyMomentForm); setMomentMessage('') }}>
              Batal Edit
            </button>
          )}
        </form>

        <div className="admin-products">
          <h2>Daftar Momen</h2>
          {moments.map((moment) => (
            <article key={moment.id} className="admin-product-row">
              {moment.image_url ? <img src={moment.image_url} alt={moment.title} /> : <div className="admin-product-placeholder">M</div>}
              <div>
                <strong>{moment.title}</strong>
                <span>{moment.event_date}{moment.location ? ` • ${moment.location}` : ''}</span>
              </div>
              <button type="button" className="icon-button" onClick={() => editMoment(moment)} aria-label={`Edit ${moment.title}`}><Pencil size={16} /></button>
              <button type="button" className="icon-button danger" onClick={() => deleteMoment(moment)} aria-label={`Hapus ${moment.title}`}><Trash2 size={16} /></button>
            </article>
          ))}
          {moments.length === 0 && <p className="admin-list-empty">Belum ada dokumentasi event.</p>}
        </div>
        </div>
      </>}
    </div>
  )
}

export default AdminPage
