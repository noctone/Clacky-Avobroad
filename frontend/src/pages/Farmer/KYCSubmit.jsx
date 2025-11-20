import { useState } from 'react'
import { FileCheck, Upload, User, MapPin, Phone } from 'lucide-react'

const KYCSubmit = () => {
  const [formData, setFormData] = useState({
    businessName: '',
    farmLocation: '',
    farmSize: '',
    phoneNumber: '',
    idType: 'national_id',
    idNumber: '',
  })
  const [documents, setDocuments] = useState([])

  return (
    <div className="max-w-4xl animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
          KYC Verification
        </h1>
        <p className="text-text-secondary">
          Complete your identity verification to start selling
        </p>
      </div>

      <div className="card space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="label">
              <User className="w-4 h-4 inline-block mr-1" />
              Business/Farm Name
            </label>
            <input type="text" className="input" placeholder="Green Valley Farms" required />
          </div>
          <div>
            <label className="label">
              <Phone className="w-4 h-4 inline-block mr-1" />
              Phone Number
            </label>
            <input type="tel" className="input" placeholder="+1 234 567 8900" required />
          </div>
          <div className="md:col-span-2">
            <label className="label">
              <MapPin className="w-4 h-4 inline-block mr-1" />
              Farm Location
            </label>
            <input type="text" className="input" placeholder="123 Farm Road, County, State" required />
          </div>
          <div>
            <label className="label">Farm Size (acres)</label>
            <input type="number" className="input" placeholder="50" required />
          </div>
          <div>
            <label className="label">ID Type</label>
            <select className="input" required>
              <option value="national_id">National ID</option>
              <option value="passport">Passport</option>
              <option value="drivers_license">Driver's License</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="label">ID Number</label>
            <input type="text" className="input" placeholder="ABC123456" required />
          </div>
        </div>

        <div>
          <label className="label">
            <FileCheck className="w-4 h-4 inline-block mr-1" />
            Upload Documents
          </label>
          <div className="border-2 border-dashed border-border rounded-xl p-8 text-center">
            <Upload className="w-12 h-12 mx-auto mb-4 text-text-tertiary" />
            <p className="text-text-primary font-medium mb-1">
              Upload ID and farm documents
            </p>
            <p className="text-sm text-text-tertiary">PDF, JPG, PNG up to 10MB each</p>
          </div>
        </div>

        <button className="btn-primary w-full">
          Submit for Verification
        </button>
      </div>
    </div>
  )
}

export default KYCSubmit
