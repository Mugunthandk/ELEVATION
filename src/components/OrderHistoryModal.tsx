import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { MOCK_PRODUCTS } from '../data/mockData';
import { Product } from '../types';
import {
  Package,
  X,
  FileText,
  RotateCcw,
  CheckCircle2,
  Clock,
  Truck,
  Printer,
  ShieldCheck,
  ChevronRight,
  ShoppingBag,
  ExternalLink,
} from 'lucide-react';

interface OrderItem {
  product: Product;
  quantity: number;
  priceAtPurchase: number;
  selectedVariantName?: string;
  selectedSize?: string;
}

interface OrderRecord {
  id: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: 'Delivered' | 'In Transit' | 'Processing';
  paymentMethod: string;
  shippingAddress: string;
  invoiceNumber: string;
  provenanceCertId: string;
}

interface OrderHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderHistoryModal: React.FC<OrderHistoryModalProps> = ({ isOpen, onClose }) => {
  const { addToCart, setIsCartOpen, showToast } = useMarketplace();
  const [activeInvoice, setActiveInvoice] = useState<OrderRecord | null>(null);

  if (!isOpen) return null;

  // Sample order history with real products from MOCK_PRODUCTS
  const pastOrders: OrderRecord[] = [
    {
      id: 'ELV-982314-US',
      date: 'July 24, 2026',
      invoiceNumber: 'INV-2026-0798',
      provenanceCertId: 'CERT-PARIS-882190',
      status: 'In Transit',
      paymentMethod: 'ELEVATION Concierge VIP Black Card (•••• 8890)',
      shippingAddress: '740 Park Avenue, Penthouse B, New York, NY 10021',
      items: [
        {
          product: MOCK_PRODUCTS.find((p) => p.id === 'd1') || MOCK_PRODUCTS[0],
          quantity: 1,
          priceAtPurchase: 3850,
          selectedVariantName: 'Midnight Obsidian',
          selectedSize: 'Medium',
        },
      ],
      subtotal: 3850,
      tax: 308,
      shipping: 0,
      total: 4158,
    },
    {
      id: 'ELV-871029-EU',
      date: 'July 18, 2026',
      invoiceNumber: 'INV-2026-0654',
      provenanceCertId: 'CERT-ZURICH-441209',
      status: 'Delivered',
      paymentMethod: 'Apple Pay (•••• 4102)',
      shippingAddress: '740 Park Avenue, Penthouse B, New York, NY 10021',
      items: [
        {
          product: MOCK_PRODUCTS.find((p) => p.id === 'e1') || MOCK_PRODUCTS[1],
          quantity: 1,
          priceAtPurchase: 1850,
        },
      ],
      subtotal: 1850,
      tax: 148,
      shipping: 0,
      total: 1998,
    },
    {
      id: 'ELV-761920-FR',
      date: 'June 30, 2026',
      invoiceNumber: 'INV-2026-0412',
      provenanceCertId: 'CERT-LEICA-998124',
      status: 'Delivered',
      paymentMethod: 'American Express Centurion (•••• 1004)',
      shippingAddress: '740 Park Avenue, Penthouse B, New York, NY 10021',
      items: [
        {
          product: MOCK_PRODUCTS.find((p) => p.id === 'e2') || MOCK_PRODUCTS[2],
          quantity: 1,
          priceAtPurchase: 6900,
        },
      ],
      subtotal: 6900,
      tax: 552,
      shipping: 0,
      total: 7452,
    },
  ];

  const handleBuyAgain = (item: OrderItem) => {
    addToCart(item.product, item.quantity);
    showToast(`Re-ordered "${item.product.name}" into your bag!`);
    setIsCartOpen(true);
  };

  const handlePrintInvoice = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/60 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="bg-[#F5F2ED] border border-[#1A1A1A]/20 p-6 sm:p-8 max-w-3xl w-full text-[#1A1A1A] space-y-6 text-left shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-4">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-[#1A1A1A]" />
            <div>
              <h3 className="font-serif text-xl font-light italic">Order History & Invoices</h3>
              <p className="text-[10px] text-[#1A1A1A]/60 uppercase tracking-widest font-sans">
                Atelier Client Account • Verified Purchases
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 border border-[#1A1A1A]/10 hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of Orders */}
        <div className="space-y-6">
          {pastOrders.map((order) => (
            <div
              key={order.id}
              className="p-5 bg-[#E8E4DE] border border-[#1A1A1A]/15 space-y-4 shadow-sm"
            >
              {/* Top Order Metadata */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1A1A1A]/10 pb-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-sm font-medium text-[#1A1A1A]">
                      Order #{order.id}
                    </span>
                    <span
                      className={`text-[9px] uppercase tracking-widest px-2 py-0.5 border border-[#1A1A1A]/20 font-sans font-semibold ${
                        order.status === 'Delivered'
                          ? 'bg-[#1A1A1A] text-[#F5F2ED]'
                          : 'bg-[#F5F2ED] text-[#1A1A1A]'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#1A1A1A]/60 font-sans">
                    Placed on {order.date} • Invoice {order.invoiceNumber}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-center">
                  <button
                    onClick={() => setActiveInvoice(order)}
                    className="px-3 py-1.5 border border-[#1A1A1A]/30 bg-[#F5F2ED] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] text-[9px] uppercase tracking-widest flex items-center gap-1 transition-colors"
                  >
                    <FileText className="w-3 h-3" />
                    <span>View Invoice</span>
                  </button>
                </div>
              </div>

              {/* Order Items */}
              <div className="space-y-3">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-3 bg-[#F5F2ED] border border-[#1A1A1A]/10"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.featuredImage}
                        alt={item.product.name}
                        className="w-16 h-20 object-cover border border-[#1A1A1A]/10"
                      />
                      <div className="space-y-1">
                        <span className="text-[9px] text-[#1A1A1A]/50 uppercase tracking-widest block font-sans">
                          {item.product.brand}
                        </span>
                        <h4 className="font-serif text-sm text-[#1A1A1A] font-light">
                          {item.product.name}
                        </h4>
                        <div className="text-[10px] text-[#1A1A1A]/60 space-x-2 font-sans">
                          {item.selectedVariantName && (
                            <span>Finish: {item.selectedVariantName}</span>
                          )}
                          {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                          <span>Qty: {item.quantity}</span>
                        </div>
                        <span className="font-serif text-xs text-[#1A1A1A] block font-medium">
                          ${(item.priceAtPurchase * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        onClick={() => handleBuyAgain(item)}
                        className="px-3.5 py-2 bg-[#1A1A1A] text-[#F5F2ED] hover:bg-black text-[9px] uppercase tracking-[0.15em] flex items-center gap-1.5 font-sans transition-colors"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Buy Again</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Shipping & Payment Info */}
              <div className="flex flex-col sm:flex-row justify-between text-[10px] text-[#1A1A1A]/70 pt-2 border-t border-[#1A1A1A]/10 gap-2 font-sans">
                <div>
                  <span className="font-semibold text-[#1A1A1A]">Payment:</span>{' '}
                  {order.paymentMethod}
                </div>
                <div>
                  <span className="font-semibold text-[#1A1A1A]">Total Paid:</span>{' '}
                  <span className="font-serif text-xs font-bold text-[#1A1A1A]">
                    ${order.total.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[#1A1A1A]/10 flex justify-between items-center text-[10px] text-[#1A1A1A]/60">
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-[#1A1A1A]" />
            <span>Digital Certificate of Provenance Attached to All Orders</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] uppercase tracking-widest text-[10px]"
          >
            Close
          </button>
        </div>
      </div>

      {/* INVOICE DETAIL MODAL OVERLAY */}
      {activeInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#F5F2ED] border border-[#1A1A1A]/20 p-8 max-w-xl w-full text-[#1A1A1A] space-y-6 text-left shadow-2xl relative font-sans max-h-[90vh] overflow-y-auto">
            {/* Action Toolbar */}
            <div className="flex items-center justify-between border-b border-[#1A1A1A]/15 pb-4 print:hidden">
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#1A1A1A]/50">
                OFFICIAL ATELIER INVOICE
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrintInvoice}
                  className="px-3 py-1.5 border border-[#1A1A1A] bg-[#1A1A1A] text-[#F5F2ED] hover:bg-transparent hover:text-[#1A1A1A] text-[9px] uppercase tracking-widest flex items-center gap-1 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  onClick={() => setActiveInvoice(null)}
                  className="p-1.5 border border-[#1A1A1A]/20 hover:bg-[#1A1A1A] hover:text-[#F5F2ED]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Invoice Printable Document */}
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="font-serif text-2xl font-light tracking-[0.2em] text-[#1A1A1A]">
                    ELEVATION
                  </h2>
                  <p className="text-[9px] text-[#1A1A1A]/60 uppercase tracking-widest">
                    Haute Luxury Marketplace & Atelier
                  </p>
                </div>
                <div className="text-right">
                  <h3 className="font-serif text-lg italic text-[#1A1A1A]">INVOICE</h3>
                  <p className="text-[10px] font-mono text-[#1A1A1A]/70">{activeInvoice.invoiceNumber}</p>
                  <p className="text-[10px] text-[#1A1A1A]/60">{activeInvoice.date}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs border-y border-[#1A1A1A]/10 py-3">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/50 block">
                    Billed & Shipped To:
                  </span>
                  <p className="font-medium text-[#1A1A1A] mt-1">{activeInvoice.shippingAddress}</p>
                </div>
                <div className="text-right">
                  <span className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/50 block">
                    Provenance Certificate #:
                  </span>
                  <p className="font-mono text-xs font-semibold text-[#1A1A1A] mt-1">
                    {activeInvoice.provenanceCertId}
                  </p>
                </div>
              </div>

              {/* Items Table */}
              <div className="space-y-2">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#1A1A1A]/20 text-[9px] uppercase tracking-widest text-[#1A1A1A]/60">
                      <th className="py-2">Item Description</th>
                      <th className="py-2 text-center">Qty</th>
                      <th className="py-2 text-right">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeInvoice.items.map((it, idx) => (
                      <tr key={idx} className="border-b border-[#1A1A1A]/10 font-sans">
                        <td className="py-3">
                          <p className="font-serif font-medium text-[#1A1A1A]">{it.product.name}</p>
                          <p className="text-[9px] text-[#1A1A1A]/50 uppercase">{it.product.brand}</p>
                        </td>
                        <td className="py-3 text-center">{it.quantity}</td>
                        <td className="py-3 text-right font-serif">
                          ${(it.priceAtPurchase * it.quantity).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Calculations */}
              <div className="space-y-1.5 text-xs text-right border-t border-[#1A1A1A]/10 pt-3">
                <div className="flex justify-between">
                  <span className="text-[#1A1A1A]/60">Subtotal:</span>
                  <span>${activeInvoice.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1A1A1A]/60">Estimated Tax (8%):</span>
                  <span>${activeInvoice.tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1A1A1A]/60">White-Glove Courier:</span>
                  <span>Free / Complimentary</span>
                </div>
                <div className="flex justify-between font-serif text-base font-light text-[#1A1A1A] pt-2 border-t border-[#1A1A1A]/20">
                  <span>Total Paid:</span>
                  <span>${activeInvoice.total.toLocaleString()}</span>
                </div>
              </div>

              <div className="p-3 bg-[#E8E4DE] border border-[#1A1A1A]/10 text-[9px] text-[#1A1A1A]/70 space-y-1">
                <span className="font-bold uppercase tracking-widest block text-[#1A1A1A]">
                  Payment Confirmation
                </span>
                <p>Paid via {activeInvoice.paymentMethod}. All taxes & provenance duties remitted.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
