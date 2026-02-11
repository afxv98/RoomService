'use client';

import { useState } from 'react';
import KPICard from '@/components/shared/KPICard';
import Table from '@/components/shared/Table';
import Button from '@/components/shared/Button';
import { mockSalesReps } from '@/lib/mockData';
import { TrendingUp, DollarSign, Award, Plus, Edit, Trash2, X } from 'lucide-react';
import { useNotification } from '@/contexts/NotificationContext';

export default function SalesPage() {
  const { toast, confirm } = useNotification();
  const [salesReps, setSalesReps] = useState(mockSalesReps);
  const [selectedRep, setSelectedRep] = useState(mockSalesReps[0]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingRep, setEditingRep] = useState(null);
  const [newRep, setNewRep] = useState({
    name: '',
    email: '',
    region: '',
    dealsWon: 0,
    setupFees: 0,
    monthlyResiduals: 0,
  });

  const headers = ['Month', 'Deals', 'Setup Fees', 'MRR Added', 'Commission'];

  const commissionData = [
    { month: 'January 2026', deals: 3, setupFees: 12000, mrrAdded: 4500, commission: 2800 },
    { month: 'December 2025', deals: 2, setupFees: 8000, mrrAdded: 3200, commission: 1900 },
    { month: 'November 2025', deals: 4, setupFees: 18000, mrrAdded: 6800, commission: 4200 },
  ];

  const renderRow = (row, index) => (
    <tr key={index} className="hover:bg-gray-50">
      <td className="px-6 py-4 whitespace-nowrap">{row.month}</td>
      <td className="px-6 py-4 whitespace-nowrap">{row.deals}</td>
      <td className="px-6 py-4 whitespace-nowrap font-bold">£{row.setupFees.toLocaleString()}</td>
      <td className="px-6 py-4 whitespace-nowrap">£{row.mrrAdded.toLocaleString()}</td>
      <td className="px-6 py-4 whitespace-nowrap font-bold text-green-600">
        £{row.commission.toLocaleString()}
      </td>
    </tr>
  );

  const handleAddRep = () => {
    if (!newRep.name || !newRep.email || !newRep.region) {
      toast.error('Please fill in all required fields');
      return;
    }

    const rep = {
      id: Math.max(...salesReps.map(r => r.id)) + 1,
      name: newRep.name,
      email: newRep.email,
      region: newRep.region,
      dealsWon: 0,
      setupFees: 0,
      monthlyResiduals: 0,
    };

    setSalesReps([...salesReps, rep]);
    setShowAddModal(false);
    setNewRep({ name: '', email: '', region: '', dealsWon: 0, setupFees: 0, monthlyResiduals: 0 });
    toast.success(`${rep.name} has been added as a sales agent`);
  };

  const handleEditRep = (rep) => {
    setEditingRep(rep);
    setNewRep({
      name: rep.name,
      email: rep.email,
      region: rep.region,
      dealsWon: rep.dealsWon,
      setupFees: rep.setupFees,
      monthlyResiduals: rep.monthlyResiduals,
    });
    setShowAddModal(true);
  };

  const handleUpdateRep = () => {
    if (!newRep.name || !newRep.email || !newRep.region) {
      toast.error('Please fill in all required fields');
      return;
    }

    const updatedReps = salesReps.map(r =>
      r.id === editingRep.id
        ? {
            ...r,
            name: newRep.name,
            email: newRep.email,
            region: newRep.region,
            dealsWon: newRep.dealsWon,
            setupFees: newRep.setupFees,
            monthlyResiduals: newRep.monthlyResiduals,
          }
        : r
    );

    setSalesReps(updatedReps);
    if (selectedRep.id === editingRep.id) {
      setSelectedRep({
        ...editingRep,
        name: newRep.name,
        email: newRep.email,
        region: newRep.region,
        dealsWon: newRep.dealsWon,
        setupFees: newRep.setupFees,
        monthlyResiduals: newRep.monthlyResiduals,
      });
    }
    setShowAddModal(false);
    setEditingRep(null);
    setNewRep({ name: '', email: '', region: '', dealsWon: 0, setupFees: 0, monthlyResiduals: 0 });
    toast.success(`${newRep.name} has been updated successfully`);
  };

  const handleDeleteRep = async (rep) => {
    const confirmed = await confirm({
      title: 'Delete Sales Agent',
      message: `Are you sure you want to delete ${rep.name}? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel',
      variant: 'danger'
    });

    if (confirmed) {
      setSalesReps(salesReps.filter(r => r.id !== rep.id));
      if (selectedRep.id === rep.id && salesReps.length > 1) {
        setSelectedRep(salesReps.find(r => r.id !== rep.id));
      }
      toast.success(`${rep.name} has been removed`);
    }
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-charcoal font-playfair mb-2">
            Sales & Commissions
          </h1>
          <p className="text-gray-600">Track sales performance and commission payouts</p>
        </div>
        <Button onClick={() => {
          setEditingRep(null);
          setNewRep({ name: '', email: '', region: '', dealsWon: 0, setupFees: 0, monthlyResiduals: 0 });
          setShowAddModal(true);
        }}>
          <Plus className="w-4 h-4 mr-2" /> Add Sales Agent
        </Button>
      </div>

      {/* Sales Reps Management */}
      <div className="bg-white p-6 rounded-sm shadow-md border border-gray-200 mb-6">
        <h2 className="text-lg font-bold mb-4">Sales Team</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {salesReps.map((rep) => (
            <div key={rep.id} className="border border-gray-200 rounded-sm p-4 hover:border-copper transition-colors">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-bold">{rep.name}</h3>
                  <p className="text-sm text-gray-600">{rep.email}</p>
                  <p className="text-xs text-gray-500">{rep.region}</p>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleEditRep(rep)}
                    className="text-blue-600 hover:text-blue-800 p-1"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteRep(rep)}
                    className="text-red-600 hover:text-red-800 p-1"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-600">
                  <strong>{rep.dealsWon}</strong> deals | <strong>£{rep.setupFees.toLocaleString()}</strong> setup fees
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sales Rep Selector */}
      <div className="bg-white p-6 rounded-sm shadow-md border border-gray-200 mb-6">
        <label className="block text-sm font-bold mb-2">Select Sales Representative</label>
        <select
          className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
          value={selectedRep.id}
          onChange={(e) =>
            setSelectedRep(salesReps.find((rep) => rep.id === parseInt(e.target.value)))
          }
        >
          {salesReps.map((rep) => (
            <option key={rep.id} value={rep.id}>
              {rep.name}
            </option>
          ))}
        </select>
      </div>

      {/* Sales Rep KPIs */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <KPICard
          title="Deals Won"
          value={selectedRep.dealsWon}
          icon="Award"
          trend="+2 this month"
        />
        <KPICard
          title="Setup Fees Generated"
          value={`£${selectedRep.setupFees.toLocaleString()}`}
          icon="DollarSign"
        />
        <KPICard
          title="Monthly Residuals"
          value={`£${selectedRep.monthlyResiduals.toLocaleString()}`}
          icon="TrendingUp"
        />
      </div>

      {/* Commission Ledger */}
      <div className="bg-white rounded-sm shadow-md border border-gray-200 mb-6">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold">Commission Ledger - {selectedRep.name}</h2>
        </div>
        <Table headers={headers} data={commissionData} renderRow={renderRow} />
      </div>

      {/* Commission Summary */}
      <div className="bg-white p-6 rounded-sm shadow-md border border-gray-200">
        <h2 className="text-xl font-bold mb-4">Commission Structure</h2>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between p-3 bg-gray-50 rounded">
            <span className="font-medium">Setup Fee Commission:</span>
            <span className="font-bold">15%</span>
          </div>
          <div className="flex justify-between p-3 bg-gray-50 rounded">
            <span className="font-medium">First Year MRR Commission:</span>
            <span className="font-bold">10%</span>
          </div>
          <div className="flex justify-between p-3 bg-gray-50 rounded">
            <span className="font-medium">Recurring MRR Commission:</span>
            <span className="font-bold">5% (years 2+)</span>
          </div>
        </div>
      </div>

      {/* Add/Edit Sales Agent Modal */}
      {showAddModal && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40" onClick={() => {
            setShowAddModal(false);
            setEditingRep(null);
          }} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">
                  {editingRep ? 'Edit Sales Agent' : 'Add New Sales Agent'}
                </h3>
                <button onClick={() => {
                  setShowAddModal(false);
                  setEditingRep(null);
                }}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={newRep.name}
                    onChange={(e) => setNewRep({ ...newRep, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email *</label>
                  <input
                    type="email"
                    value={newRep.email}
                    onChange={(e) => setNewRep({ ...newRep, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Region *</label>
                  <input
                    type="text"
                    value={newRep.region}
                    onChange={(e) => setNewRep({ ...newRep, region: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                    placeholder="e.g., UK & Ireland"
                  />
                </div>
                {editingRep && (
                  <>
                    <div>
                      <label className="block text-sm font-medium mb-1">Deals Won</label>
                      <input
                        type="number"
                        value={newRep.dealsWon}
                        onChange={(e) => setNewRep({ ...newRep, dealsWon: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Setup Fees (£)</label>
                      <input
                        type="number"
                        value={newRep.setupFees}
                        onChange={(e) => setNewRep({ ...newRep, setupFees: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Monthly Residuals (£)</label>
                      <input
                        type="number"
                        value={newRep.monthlyResiduals}
                        onChange={(e) => setNewRep({ ...newRep, monthlyResiduals: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                      />
                    </div>
                  </>
                )}
              </div>
              <div className="flex gap-3 mt-6">
                <Button onClick={editingRep ? handleUpdateRep : handleAddRep}>
                  {editingRep ? 'Update Agent' : 'Add Agent'}
                </Button>
                <Button variant="secondary" onClick={() => {
                  setShowAddModal(false);
                  setEditingRep(null);
                }}>
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
