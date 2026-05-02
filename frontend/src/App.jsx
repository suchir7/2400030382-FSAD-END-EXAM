import { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [deliveries, setDeliveries] = useState([]);
  const [formData, setFormData] = useState({
    deliveryId: '',
    name: '',
    date: '',
    status: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const API_URL = 'http://localhost:8080/api/deliveries';

  useEffect(() => {
    fetchDeliveries();
  }, []);

  const fetchDeliveries = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setDeliveries(data);
    } catch (err) {
      console.error(err);
      setError('Could not fetch deliveries');
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          deliveryId: parseInt(formData.deliveryId, 10)
        })
      });
      
      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || 'Failed to create delivery');
      }
      
      setSuccess('Delivery created successfully!');
      setFormData({ deliveryId: '', name: '', date: '', status: '' });
      fetchDeliveries();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this delivery?')) return;
    
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || 'Failed to delete');
      }
      setSuccess('Delivery deleted successfully!');
      fetchDeliveries();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app-container">
      <div className="glass-panel">
        <h1 className="title">Delivery Management System</h1>
        
        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}

        <div className="content-grid">
          <div className="form-section">
            <h2>Add New Delivery</h2>
            <form onSubmit={handleSubmit} className="delivery-form">
              <div className="form-group">
                <label>Delivery ID</label>
                <input 
                  type="number" 
                  name="deliveryId" 
                  value={formData.deliveryId} 
                  onChange={handleInputChange} 
                  required 
                  placeholder="e.g. 101"
                />
              </div>
              <div className="form-group">
                <label>Customer Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  required 
                  placeholder="e.g. John Doe"
                />
              </div>
              <div className="form-group">
                <label>Delivery Date</label>
                <input 
                  type="date" 
                  name="date" 
                  value={formData.date} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select 
                  name="status" 
                  value={formData.status} 
                  onChange={handleInputChange} 
                  required
                >
                  <option value="" disabled>Select Status</option>
                  <option value="Pending">Pending</option>
                  <option value="In Transit">In Transit</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Adding...' : 'Add Delivery'}
              </button>
            </form>
          </div>

          <div className="list-section">
            <h2>Current Deliveries</h2>
            <div className="deliveries-list">
              {deliveries.length === 0 ? (
                <div className="empty-state">No deliveries found.</div>
              ) : (
                deliveries.map(delivery => (
                  <div className="delivery-card" key={delivery.deliveryId}>
                    <div className="delivery-info">
                      <div className="delivery-header">
                        <h3>{delivery.name}</h3>
                        <span className={`status-badge ${delivery.status.toLowerCase().replace(' ', '-')}`}>
                          {delivery.status}
                        </span>
                      </div>
                      <div className="delivery-details">
                        <span><strong>ID:</strong> {delivery.deliveryId}</span>
                        <span><strong>Date:</strong> {delivery.date}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDelete(delivery.deliveryId)} 
                      className="delete-btn"
                      title="Delete Delivery"
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
