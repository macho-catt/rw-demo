'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Plus, Trash2, Save } from 'lucide-react';
import type { RepairOrder, Service, Labor } from '@/types';

export default function Home() {
  const [repairOrder, setRepairOrder] = useState<RepairOrder>({
    id: '1',
    name: '',
    description: '',
    services: [],
  });

  const [savedOrders, setSavedOrders] = useState<RepairOrder[]>([]);

  // Generate unique IDs
  const generateId = () => Math.random().toString(36).substr(2, 9);

  // Calculate labor total
  const calculateLaborTotal = (labor: Labor): number => {
    return labor.rate * labor.hours;
  };

  // Calculate service total
  const calculateServiceTotal = (service: Service): number => {
    return service.labors.reduce((sum, labor) => sum + calculateLaborTotal(labor), 0);
  };

  // Calculate order total
  const calculateOrderTotal = (order: RepairOrder): number => {
    return order.services.reduce((sum, service) => sum + calculateServiceTotal(service), 0);
  };

  // Add new service
  const addService = () => {
    const newService: Service = {
      id: generateId(),
      name: '',
      concern: '',
      cause: '',
      correction: '',
      labors: [],
    };
    setRepairOrder({
      ...repairOrder,
      services: [...repairOrder.services, newService],
    });
  };

  // Remove service
  const removeService = (serviceId: string) => {
    setRepairOrder({
      ...repairOrder,
      services: repairOrder.services.filter((s) => s.id !== serviceId),
    });
  };

  // Update service
  const updateService = (serviceId: string, field: keyof Service, value: string) => {
    setRepairOrder({
      ...repairOrder,
      services: repairOrder.services.map((s) =>
        s.id === serviceId ? { ...s, [field]: value } : s
      ),
    });
  };

  // Add labor to service
  const addLabor = (serviceId: string) => {
    const newLabor: Labor = {
      id: generateId(),
      name: '',
      rate: 0,
      hours: 0,
    };
    setRepairOrder({
      ...repairOrder,
      services: repairOrder.services.map((s) =>
        s.id === serviceId ? { ...s, labors: [...s.labors, newLabor] } : s
      ),
    });
  };

  // Remove labor
  const removeLabor = (serviceId: string, laborId: string) => {
    setRepairOrder({
      ...repairOrder,
      services: repairOrder.services.map((s) =>
        s.id === serviceId
          ? { ...s, labors: s.labors.filter((l) => l.id !== laborId) }
          : s
      ),
    });
  };

  // Update labor
  const updateLabor = (
    serviceId: string,
    laborId: string,
    field: keyof Labor,
    value: string | number
  ) => {
    setRepairOrder({
      ...repairOrder,
      services: repairOrder.services.map((s) =>
        s.id === serviceId
          ? {
              ...s,
              labors: s.labors.map((l) =>
                l.id === laborId ? { ...l, [field]: value } : l
              ),
            }
          : s
      ),
    });
  };

  // Save repair order
  const saveRepairOrder = () => {
    if (!repairOrder.name.trim()) {
      alert('Please enter a repair order name');
      return;
    }
    setSavedOrders([...savedOrders, { ...repairOrder, id: generateId() }]);
    // Reset form
    setRepairOrder({
      id: generateId(),
      name: '',
      description: '',
      services: [],
    });
    alert('Repair order saved successfully!');
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-slate-900">Repair Order Manager</h1>
          <p className="text-slate-600">Create and manage car repair orders</p>
        </div>

        {/* Main Form */}
        <Card className="shadow-lg">
          <CardHeader className="bg-slate-900 text-white rounded-t-lg">
            <CardTitle>New Repair Order</CardTitle>
            <CardDescription className="text-slate-300">
              Fill in the details below to create a new repair order
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            {/* Order Details */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="orderName">Order Name *</Label>
                <Input
                  id="orderName"
                  placeholder="e.g., Oil Change & Brake Service"
                  value={repairOrder.name}
                  onChange={(e) =>
                    setRepairOrder({ ...repairOrder, name: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="orderDescription">Description</Label>
                <Textarea
                  id="orderDescription"
                  placeholder="Enter order description..."
                  value={repairOrder.description}
                  onChange={(e) =>
                    setRepairOrder({ ...repairOrder, description: e.target.value })
                  }
                  rows={3}
                />
              </div>
            </div>

            {/* Services Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">Services</h3>
                <Button onClick={addService} size="sm" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Service
                </Button>
              </div>

              {repairOrder.services.length === 0 ? (
                <Card className="bg-slate-50 border-dashed">
                  <CardContent className="pt-6 text-center text-slate-500">
                    No services added yet. Click "Add Service" to get started.
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {repairOrder.services.map((service, serviceIndex) => (
                    <Card key={service.id} className="border-slate-300">
                      <CardHeader className="bg-slate-100">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">
                            Service #{serviceIndex + 1}
                          </CardTitle>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => removeService(service.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-6 space-y-4">
                        {/* Service Details */}
                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label>Service Name</Label>
                            <Input
                              placeholder="e.g., Brake Pad Replacement"
                              value={service.name}
                              onChange={(e) =>
                                updateService(service.id, 'name', e.target.value)
                              }
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Concern</Label>
                            <Input
                              placeholder="e.g., Squeaking noise when braking"
                              value={service.concern}
                              onChange={(e) =>
                                updateService(service.id, 'concern', e.target.value)
                              }
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Cause</Label>
                            <Input
                              placeholder="e.g., Worn brake pads"
                              value={service.cause}
                              onChange={(e) =>
                                updateService(service.id, 'cause', e.target.value)
                              }
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Correction</Label>
                            <Input
                              placeholder="e.g., Replace front brake pads"
                              value={service.correction}
                              onChange={(e) =>
                                updateService(service.id, 'correction', e.target.value)
                              }
                            />
                          </div>
                        </div>

                        {/* Labors Section */}
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <Label className="text-base">Labor Items</Label>
                            <Button
                              onClick={() => addLabor(service.id)}
                              size="sm"
                              variant="outline"
                              className="gap-2"
                            >
                              <Plus className="h-3 w-3" />
                              Add Labor
                            </Button>
                          </div>

                          {service.labors.length === 0 ? (
                            <div className="text-sm text-slate-500 italic p-4 bg-slate-50 rounded-md border border-dashed">
                              No labor items added
                            </div>
                          ) : (
                            <div className="space-y-2">
                              {service.labors.map((labor) => (
                                <Card key={labor.id} className="bg-white">
                                  <CardContent className="pt-4 pb-4">
                                    <div className="grid gap-3 md:grid-cols-5 items-end">
                                      <div className="space-y-1">
                                        <Label className="text-xs">Labor Name</Label>
                                        <Input
                                          placeholder="e.g., Brake Service"
                                          value={labor.name}
                                          onChange={(e) =>
                                            updateLabor(
                                              service.id,
                                              labor.id,
                                              'name',
                                              e.target.value
                                            )
                                          }
                                          className="h-9"
                                        />
                                      </div>
                                      <div className="space-y-1">
                                        <Label className="text-xs">Rate ($/hr)</Label>
                                        <Input
                                          type="number"
                                          placeholder="0.00"
                                          value={labor.rate || ''}
                                          onChange={(e) =>
                                            updateLabor(
                                              service.id,
                                              labor.id,
                                              'rate',
                                              parseFloat(e.target.value) || 0
                                            )
                                          }
                                          className="h-9"
                                        />
                                      </div>
                                      <div className="space-y-1">
                                        <Label className="text-xs">Hours</Label>
                                        <Input
                                          type="number"
                                          placeholder="0.0"
                                          value={labor.hours || ''}
                                          onChange={(e) =>
                                            updateLabor(
                                              service.id,
                                              labor.id,
                                              'hours',
                                              parseFloat(e.target.value) || 0
                                            )
                                          }
                                          className="h-9"
                                        />
                                      </div>
                                      <div className="space-y-1">
                                        <Label className="text-xs">Total</Label>
                                        <div className="h-9 px-3 py-2 bg-slate-100 rounded-md flex items-center font-semibold text-sm">
                                          ${calculateLaborTotal(labor).toFixed(2)}
                                        </div>
                                      </div>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() =>
                                          removeLabor(service.id, labor.id)
                                        }
                                        className="h-9"
                                      >
                                        <Trash2 className="h-4 w-4 text-red-500" />
                                      </Button>
                                    </div>
                                  </CardContent>
                                </Card>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Service Total */}
                        <div className="flex justify-end pt-2 border-t">
                          <div className="text-right">
                            <div className="text-sm text-slate-600">Service Total</div>
                            <div className="text-xl font-bold text-slate-900">
                              ${calculateServiceTotal(service).toFixed(2)}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* Order Total */}
            <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <CardContent className="pt-6">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-sm opacity-90">Order Total</div>
                    <div className="text-3xl font-bold">
                      ${calculateOrderTotal(repairOrder).toFixed(2)}
                    </div>
                  </div>
                  <Button
                    onClick={saveRepairOrder}
                    size="lg"
                    className="bg-white text-blue-600 hover:bg-slate-100 gap-2"
                  >
                    <Save className="h-5 w-5" />
                    Save Order
                  </Button>
                </div>
              </CardContent>
            </Card>
          </CardContent>
        </Card>

        {/* Saved Orders */}
        {savedOrders.length > 0 && (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Saved Orders</CardTitle>
              <CardDescription>Previously saved repair orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {savedOrders.map((order) => (
                  <Card key={order.id} className="bg-slate-50">
                    <CardContent className="pt-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-semibold text-lg">{order.name}</div>
                          <div className="text-sm text-slate-600">
                            {order.description}
                          </div>
                          <div className="text-xs text-slate-500 mt-1">
                            {order.services.length} service(s)
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-slate-600">Total</div>
                          <div className="text-xl font-bold text-blue-600">
                            ${calculateOrderTotal(order).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  );
}
