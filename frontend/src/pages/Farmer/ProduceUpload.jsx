import { useState } from 'react'
import { Upload, Image, Package, DollarSign, Weight } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import api from '../../services/api'

const ProduceUpload = () => {
  const [formData, setFormData] = useState({
    name: '',
    variety: '',
    quantity: '',
    pricePerKg: '',
    description: '',
    harvestDate: '',
  })
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [] },
    maxFiles: 5,
    onDrop: (acceptedFiles) => {
      const newImages = acceptedFiles.map((file) =>
        Object.assign(file, {
          preview: URL.createObjectURL(file),
        })
      )
      setImages([...images, ...newImages])
    },
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const submitData = new FormData()
      Object.keys(formData).forEach((key) => {
        submitData.append(key, formData[key])
      })
      images.forEach((image) => {
        submitData.append('images', image)
      })

      await api.post('/produce', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      
      setSuccess(true)
      // Reset form
      setFormData({
        name: '',
        variety: '',
        quantity: '',
        pricePerKg: '',
        description: '',
        harvestDate: '',
      })
      setImages([])
    } catch (error) {
      console.error('Upload failed:', error)
    }
    setLoading(false)
  }

  return (
    <div className="max-w-4xl animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
          Upload Produce
        </h1>
        <p className="text-text-secondary">
          Add your avocados to the marketplace. Our AI will grade them automatically.
        </p>
      </div>

      {success && (
        <div className="card bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 mb-6">
          <p className="text-success font-medium">
            ✓ Produce uploaded successfully! AI grading in progress...
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="card space-y-6">
        {/* Image Upload */}
        <div>
          <label className="label">
            <Image className="w-4 h-4 inline-block mr-1" />
            Product Images
          </label>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
              isDragActive
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'border-border hover:border-primary-400'
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="w-12 h-12 mx-auto mb-4 text-text-tertiary" />
            <p className="text-text-primary font-medium mb-1">
              {isDragActive ? 'Drop images here' : 'Drag & drop images, or click to select'}
            </p>
            <p className="text-sm text-text-tertiary">
              Upload up to 5 images (JPG, PNG)
            </p>
          </div>
          {images.length > 0 && (
            <div className="grid grid-cols-5 gap-4 mt-4">
              {images.map((image, index) => (
                <div key={index} className="relative aspect-square rounded-lg overflow-hidden">
                  <img
                    src={image.preview}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="label">
              <Package className="w-4 h-4 inline-block mr-1" />
              Product Name
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input"
              placeholder="Hass Avocado"
              required
            />
          </div>

          <div>
            <label htmlFor="variety" className="label">
              Variety
            </label>
            <select
              id="variety"
              value={formData.variety}
              onChange={(e) => setFormData({ ...formData, variety: e.target.value })}
              className="input"
              required
            >
              <option value="">Select variety</option>
              <option value="Hass">Hass</option>
              <option value="Fuerte">Fuerte</option>
              <option value="Bacon">Bacon</option>
              <option value="Reed">Reed</option>
              <option value="Pinkerton">Pinkerton</option>
            </select>
          </div>

          <div>
            <label htmlFor="quantity" className="label">
              <Weight className="w-4 h-4 inline-block mr-1" />
              Quantity (kg)
            </label>
            <input
              type="number"
              id="quantity"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              className="input"
              placeholder="100"
              min="1"
              required
            />
          </div>

          <div>
            <label htmlFor="pricePerKg" className="label">
              <DollarSign className="w-4 h-4 inline-block mr-1" />
              Price per kg ($)
            </label>
            <input
              type="number"
              id="pricePerKg"
              value={formData.pricePerKg}
              onChange={(e) => setFormData({ ...formData, pricePerKg: e.target.value })}
              className="input"
              placeholder="2.50"
              step="0.01"
              min="0.01"
              required
            />
          </div>

          <div>
            <label htmlFor="harvestDate" className="label">
              Harvest Date
            </label>
            <input
              type="date"
              id="harvestDate"
              value={formData.harvestDate}
              onChange={(e) => setFormData({ ...formData, harvestDate: e.target.value })}
              className="input"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="description" className="label">
            Description
          </label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="input min-h-[120px]"
            placeholder="Describe your produce quality, growing conditions, etc."
            required
          />
        </div>

        <div className="flex gap-4">
          <button type="submit" disabled={loading || images.length === 0} className="btn-primary flex-1">
            {loading ? 'Uploading...' : 'Upload & Get AI Grading'}
          </button>
          <button type="button" className="btn-secondary">
            Save as Draft
          </button>
        </div>
      </form>
    </div>
  )
}

export default ProduceUpload
