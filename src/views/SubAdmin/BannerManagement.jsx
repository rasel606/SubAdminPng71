import React, { useState, useEffect } from 'react';
import { CCard, CCardBody, CCardHeader, CCol, CRow, CTable, CTableHead, CTableRow, CTableHeaderCell, CTableDataCell, CButton, CModal, CModalHeader, CModalBody, CModalFooter, CForm, CFormLabel, CFormInput, CFormSelect, CFormSwitch } from '@coreui/react';
import { cilTrash, cilPencil, cilPlus } from '@coreui/icons';
import CIcon from '@coreui/icons-react';
import { SubAdminServices } from '../../service/SubAdminServices';
import { apiService } from '../../service/api';

const BannerManagement = () => {
  const [banners, setBanners] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    link: '',
    messageId: '',
    isActive: true,
    startDate: '',
    endDate: '',
    priority: 0,
    targetPlatform: 'both',
    promotionId: ''
  });

  const loadBanners = async () => {
    try {
      const response = await SubAdminServices.GetBanners();
      setBanners(response.data || []);
    } catch (error) {
      console.error('Error loading banners:', error);
    }
  };

  const loadPromotions = async () => {
    try {
      const response = await SubAdminServices.GetPromotionsForBanner();
      setPromotions(response.data || []);
    } catch (error) {
      console.error('Error loading promotions:', error);
    }
  };

  useEffect(() => {
    loadBanners();
    loadPromotions();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingBanner) {
        await apiService.put(`/subadmin/banners/${editingBanner._id}`, formData);
      } else {
        await apiService.post('/subadmin/banners', formData);
      }
      setShowModal(false);
      setEditingBanner(null);
      setFormData({ title: '', description: '', image: '', link: '', messageId: '', isActive: true, startDate: '', endDate: '', priority: 0, targetPlatform: 'both', promotionId: '' });
      loadBanners();
    } catch (error) {
      console.error('Error saving banner:', error);
    }
  };

  const handleEdit = (banner) => {
    setEditingBanner(banner);
    setFormData(banner);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await apiService.delete(`/subadmin/banners/${id}`);
        loadBanners();
      } catch (error) {
        console.error('Error deleting banner:', error);
      }
    }
  };

  const handleToggle = async (banner) => {
    try {
      await apiService.put(`/subadmin/banners/${banner._id}/toggle`, { isActive: banner.isActive });
      loadBanners();
    } catch (error) {
      console.error('Error toggling banner:', error);
    }
  };

  return (
    <>
      <CRow>
        <CCol xs={12}>
          <CCard className="mb-4">
            <CCardHeader>
              <strong>Banner Management</strong>
              <div className="float-end">
                <CButton color="success" onClick={() => { setEditingBanner(null); setShowModal(true); }}>
                  <CIcon icon={cilPlus} /> Add Banner
                </CButton>
              </div>
            </CCardHeader>
            <CCardBody>
              <CTable>
                <CTableHead>
                  <CTableRow>
                    <CTableHeaderCell>Title</CTableHeaderCell>
                    <CTableHeaderCell>Image</CTableHeaderCell>
                    <CTableHeaderCell>Promotion</CTableHeaderCell>
                    <CTableHeaderCell>Active</CTableHeaderCell>
                    <CTableHeaderCell>Actions</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <tbody>
                  {banners.map((banner) => (
                    <CTableRow key={banner._id}>
                      <CTableDataCell>{banner.title}</CTableDataCell>
                      <CTableDataCell>
                        <img src={banner.image} alt={banner.title} style={{width: '50px', height: '30px', objectFit: 'cover'}} />
                      </CTableDataCell>
                      <CTableDataCell>{banner.promotionId ? banner.promotionId.name : 'Manual'}</CTableDataCell>
                      <CTableDataCell>
                        <CFormSwitch checked={banner.isActive} onChange={() => handleToggle(banner)} />
                      </CTableDataCell>
                      <CTableDataCell>
                        <CButton size="sm" color="info" onClick={() => handleEdit(banner)}>
                          <CIcon icon={cilPencil} />
                        </CButton>
                        <CButton size="sm" color="danger" className="ms-1" onClick={() => handleDelete(banner._id)}>
                          <CIcon icon={cilTrash} />
                        </CButton>
                      </CTableDataCell>
                    </CTableRow>
                  ))}
                </tbody>
              </CTable>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      <CModal visible={showModal} onClose={() => setShowModal(false)}>
        <CModalHeader closeButton>{editingBanner ? 'Edit Banner' : 'Add Banner'}</CModalHeader>
        <CForm onSubmit={handleSubmit}>
          <CModalBody>
            <CFormLabel>Title</CFormLabel>
            <CFormInput name="title" value={formData.title} onChange={handleInputChange} required />
            <CFormLabel className="mt-2">Description</CFormLabel>
            <CFormInput name="description" value={formData.description} onChange={handleInputChange} />
            <CFormLabel className="mt-2">Image URL</CFormLabel>
            <CFormInput name="image" value={formData.image} onChange={handleInputChange} required />
            <CFormLabel className="mt-2">Link</CFormLabel>
            <CFormInput name="link" value={formData.link} onChange={handleInputChange} />
            <CFormLabel className="mt-2">Message ID</CFormLabel>
            <CFormInput name="messageId" value={formData.messageId} onChange={handleInputChange} />
            <CFormLabel className="mt-2">Promotion</CFormLabel>
            <CFormSelect name="promotionId" value={formData.promotionId} onChange={handleInputChange}>
              <option value="">Manual</option>
              {promotions.map(p => (
                <option key={p._id} value={p._id}>{p.name} ({p.bonusAmount})</option>
              ))}
            </CFormSelect>
            <CFormLabel className="mt-2">Target Platform</CFormLabel>
            <CFormSelect name="targetPlatform" value={formData.targetPlatform} onChange={handleInputChange}>
              <option value="web">Web</option>
              <option value="mobile">Mobile</option>
              <option value="both">Both</option>
            </CFormSelect>
            <CFormLabel className="mt-2">Priority</CFormLabel>
            <CFormInput type="number" name="priority" value={formData.priority} onChange={handleInputChange} />
            <CFormLabel className="mt-2">Start Date</CFormLabel>
            <CFormInput type="datetime-local" name="startDate" value={formData.startDate} onChange={handleInputChange} />
            <CFormLabel className="mt-2">End Date</CFormLabel>
            <CFormInput type="datetime-local"
