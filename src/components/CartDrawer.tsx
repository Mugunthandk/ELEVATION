import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ShieldCheck, ArrowRight, Tag, CheckCircle2, QrCode, Banknote, CreditCard, Copy, Check, Sparkles } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateCartQuantity, clearCart, showToast } = useMarketplace();

  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isOrderComplete, setIsOrderComplete] = useState(false);

  // Payment method selection state: 'card' | 'qr' | 'cod'
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'qr' | 'cod'>('qr');
  const [isQrScanned, setIsQrScanned] = useState(false);
  const [copiedQrLink, setCopiedQrLink] = useState(false);

  if (!isCartOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const shippingCost = subtotal > 1000 || subtotal === 0 ? 0 : 50;
  const estimatedTax = Math.round((subtotal - discountAmount) * 0.08);
  const total = Math.max(0, subtotal - discountAmount + shippingCost + estimatedTax);

  const qrPayUrl = `https://pay.elevation-atelier.com/qr?amount=${total}&ref=VIP-${Math.floor(100000 + Math.random() * 900000)}`;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'ELEVATION10') {
      setDiscountPercent(10);
      showToast('10% VIP Seasonal Discount Applied!');
    } else if (promoCode.trim().toUpperCase() === 'SEASON20') {
      setDiscountPercent(20);
      showToast('20% Seasonal Dynamic Theme Promo Applied!');
    } else {
      showToast('Invalid promo code. Try ELEVATION10 or SEASON20');
    }
  };

  const handleSimulateCheckout = () => {
    setIsOrderComplete(true);
    setTimeout(() => {
      clearCart();
      setIsOrderComplete(false);
      setIsCheckoutModalOpen(false);
      setIsCartOpen(false);
      showToast(`Order confirmed via ${paymentMethod === 'qr' ? 'Instant QR Pay' : paymentMethod === 'cod' ? 'Cash on Delivery' : 'VIP Card'}!`);
    }, 2500);
  };

  const handleCopyQrLink = () => {
    navigator.clipboard.writeText(qrPayUrl);
    setCopiedQrLink(true);
    showToast('Payment QR Link copied to clipboard!');
    setTimeout(() => setCopiedQrLink(false), 2000);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex justify-end bg-[#1A1A1A]/60 backdrop-blur-sm animate-fadeIn font-sans">
        <div className="w-full max-w-md bg-[#F5F2ED] border-l border-[#1A1A1A]/10 text-[#1A1A1A] h-full flex flex-col justify-between overflow-y-auto p-6 space-y-6 shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#1A1A1A]/10">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#1A1A1A]" />
              <h2 className="font-serif text-xl font-light italic text-[#1A1A1A]">Shopping Bag</h2>
              <span className="text-xs font-sans text-[#1A1A1A]/60">({cart.length} items)</span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 border border-[#1A1A1A]/10 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          {cart.length > 0 ? (
            <div className="flex-1 overflow-y-auto space-y-4 pr-1 text-left">
              {cart.map((item, index) => (
                <div
                  key={`${item.product.id}-${index}`}
                  className="flex items-center gap-3 p-3 bg-[#E8E4DE] border border-[#1A1A1A]/10"
                >
                  <img
                    src={item.product.featuredImage}
                    alt={item.product.name}
                    className="w-16 h-20 object-cover border border-[#1A1A1A]/10"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <span className="text-[9px] font-sans text-[#1A1A1A]/50 uppercase tracking-widest">{item.product.brand}</span>
                    <h4 className="font-serif text-xs text-[#1A1A1A] truncate">
                      {item.product.name}
                    </h4>
                    {item.selectedVariant && (
                      <span className="text-[9px] text-[#1A1A1A]/70 font-sans uppercase tracking-widest block">
                        Finish: {item.selectedVariant.name}
                      </span>
                    )}
                    {item.selectedSize && (
                      <span className="text-[9px] text-[#1A1A1A]/70 font-sans uppercase tracking-widest block">
                        Size: {item.selectedSize}
                      </span>
                    )}
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-serif font-light text-xs text-[#1A1A1A]">
                        ${(item.product.price * item.quantity).toLocaleString()}
                      </span>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 bg-[#F5F2ED] px-2 py-0.5 border border-[#1A1A1A]/15">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedVariant?.id)}
                          className="text-[#1A1A1A]/60 hover:text-[#1A1A1A]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-sans text-xs text-[#1A1A1A]">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.selectedVariant?.id)}
                          className="text-[#1A1A1A]/60 hover:text-[#1A1A1A]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.product.id, item.selectedVariant?.id)}
                    className="p-1.5 text-[#1A1A1A]/40 hover:text-[#1A1A1A]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center space-y-3 text-center">
              <ShoppingBag className="w-12 h-12 text-[#1A1A1A]/30" />
              <p className="font-serif text-[#1A1A1A]">Your shopping bag is empty.</p>
              <p className="text-xs text-[#1A1A1A]/60 max-w-xs font-sans">
                Explore curated luxury collections across fashion, beauty, tech, and living.
              </p>
            </div>
          )}

          {/* Footer Order Summary */}
          {cart.length > 0 && (
            <div className="pt-4 border-t border-[#1A1A1A]/10 space-y-4 text-left">
              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40" />
                  <input
                    type="text"
                    placeholder="Promo (e.g. ELEVATION10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full bg-[#E8E4DE] border border-[#1A1A1A]/10 pl-9 pr-3 py-1.5 text-xs text-[#1A1A1A] placeholder-[#1A1A1A]/40 uppercase font-sans focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3 py-1.5 border border-[#1A1A1A] bg-[#1A1A1A] text-[#F5F2ED] text-[10px] font-sans uppercase tracking-widest hover:bg-transparent hover:text-[#1A1A1A] transition-colors"
                >
                  Apply
                </button>
              </form>

              {/* Order Calculations */}
              <div className="space-y-1.5 text-xs font-sans text-[#1A1A1A]/80">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between font-serif text-[#1A1A1A]">
                    <span>Discount ({discountPercent}%):</span>
                    <span>-${discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Complimentary Shipping:</span>
                  <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (8%):</span>
                  <span>${estimatedTax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-serif text-base text-[#1A1A1A] pt-2 border-t border-[#1A1A1A]/10">
                  <span>Total Amount:</span>
                  <span className="font-light">${total.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => setIsCheckoutModalOpen(true)}
                className="w-full py-3.5 bg-[#1A1A1A] text-[#F5F2ED] hover:bg-black font-sans text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-colors"
              >
                <span>Proceed To Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Checkout Simulation Modal */}
      {isCheckoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#F5F2ED] border border-[#1A1A1A]/15 p-6 sm:p-8 max-w-lg w-full text-[#1A1A1A] space-y-6 text-left shadow-2xl font-sans">
            <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3">
              <h3 className="font-serif text-lg font-light italic">Luxury Concierge Checkout</h3>
              <button
                onClick={() => setIsCheckoutModalOpen(false)}
                className="text-[#1A1A1A]/60 hover:text-[#1A1A1A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isOrderComplete ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#1A1A1A] mx-auto animate-bounce" />
                <h4 className="font-serif text-xl font-light text-[#1A1A1A]">Order Confirmed!</h4>
                <p className="text-xs text-[#1A1A1A]/70 font-sans">
                  Your luxury items are being prepared at our atelier.
                </p>
              </div>
            ) : (
              <div className="space-y-4 text-xs font-sans">
                <div className="p-3 bg-[#E8E4DE] border border-[#1A1A1A]/10 space-y-2">
                  <div className="flex justify-between text-[#1A1A1A]">
                    <span>Order Items Count:</span>
                    <span>{cart.length}</span>
                  </div>
                  <div className="flex justify-between font-serif text-base text-[#1A1A1A]">
                    <span>Total Due:</span>
                    <span>${total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[#1A1A1A]/70 uppercase tracking-widest text-[9px]">Shipping Destination:</label>
                  <input
                    type="text"
                    defaultValue="740 Park Avenue, Penthouse B, New York, NY"
                    className="w-full bg-[#E8E4DE] border border-[#1A1A1A]/10 p-2 text-[#1A1A1A] focus:outline-none"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-[#1A1A1A]/70 uppercase tracking-widest text-[9px] font-semibold">Select Payment Option:</label>
                  
                  {/* Payment Method Tabs */}
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('qr')}
                      className={`p-2.5 border text-[9px] uppercase tracking-wider font-sans flex flex-col items-center gap-1.5 transition-all ${
                        paymentMethod === 'qr'
                          ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                          : 'bg-[#E8E4DE] text-[#1A1A1A]/70 border-[#1A1A1A]/15 hover:border-[#1A1A1A]'
                      }`}
                    >
                      <QrCode className="w-4 h-4 text-[#D4AF37]" />
                      <span>Instant QR Pay</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-2.5 border text-[9px] uppercase tracking-wider font-sans flex flex-col items-center gap-1.5 transition-all ${
                        paymentMethod === 'cod'
                          ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                          : 'bg-[#E8E4DE] text-[#1A1A1A]/70 border-[#1A1A1A]/15 hover:border-[#1A1A1A]'
                      }`}
                    >
                      <Banknote className="w-4 h-4 text-[#D4AF37]" />
                      <span>Cash On Delivery</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-2.5 border text-[9px] uppercase tracking-wider font-sans flex flex-col items-center gap-1.5 transition-all ${
                        paymentMethod === 'card'
                          ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                          : 'bg-[#E8E4DE] text-[#1A1A1A]/70 border-[#1A1A1A]/15 hover:border-[#1A1A1A]'
                      }`}
                    >
                      <CreditCard className="w-4 h-4 text-[#D4AF37]" />
                      <span>VIP Card</span>
                    </button>
                  </div>

                  {/* Payment Content Panels */}
                  {paymentMethod === 'qr' && (
                    <div className="p-4 bg-[#E8E4DE] border border-[#1A1A1A]/15 space-y-3 text-center animate-fadeIn">
                      <div className="flex items-center justify-between text-[9px] uppercase tracking-widest text-[#1A1A1A]/70">
                        <span>Scan with Apple Pay / UPI / Banking App</span>
                        <span className="text-[#D4AF37] font-semibold flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> Live QR
                        </span>
                      </div>

                      {/* SVG Stylized QR Code Frame */}
                      <div className="relative mx-auto w-36 h-36 p-2 bg-white border-2 border-[#1A1A1A] flex items-center justify-center shadow-md">
                        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                          {/* QR Corner Markers */}
                          <rect x="5" y="5" width="25" height="25" fill="#1A1A1A" />
                          <rect x="9" y="9" width="17" height="17" fill="white" />
                          <rect x="13" y="13" width="9" height="9" fill="#1A1A1A" />

                          <rect x="70" y="5" width="25" height="25" fill="#1A1A1A" />
                          <rect x="74" y="9" width="17" height="17" fill="white" />
                          <rect x="78" y="13" width="9" height="9" fill="#1A1A1A" />

                          <rect x="5" y="70" width="25" height="25" fill="#1A1A1A" />
                          <rect x="9" y="74" width="17" height="17" fill="white" />
                          <rect x="13" y="78" width="9" height="9" fill="#1A1A1A" />

                          {/* Data Pattern Modules */}
                          <rect x="35" y="10" width="6" height="6" fill="#1A1A1A" />
                          <rect x="45" y="10" width="6" height="6" fill="#1A1A1A" />
                          <rect x="55" y="15" width="6" height="6" fill="#1A1A1A" />

                          <rect x="10" y="35" width="6" height="6" fill="#1A1A1A" />
                          <rect x="20" y="45" width="6" height="6" fill="#1A1A1A" />
                          <rect x="35" y="35" width="12" height="12" fill="#D4AF37" />

                          <rect x="55" y="35" width="6" height="6" fill="#1A1A1A" />
                          <rect x="65" y="45" width="6" height="6" fill="#1A1A1A" />
                          <rect x="80" y="35" width="6" height="6" fill="#1A1A1A" />

                          <rect x="35" y="55" width="6" height="6" fill="#1A1A1A" />
                          <rect x="45" y="65" width="6" height="6" fill="#1A1A1A" />
                          <rect x="55" y="55" width="12" height="12" fill="#1A1A1A" />

                          <rect x="70" y="70" width="6" height="6" fill="#1A1A1A" />
                          <rect x="80" y="80" width="6" height="6" fill="#1A1A1A" />
                          <rect x="85" y="70" width="6" height="6" fill="#1A1A1A" />
                        </svg>

                        {/* Center Logo Badge */}
                        <div className="absolute inset-0 m-auto w-8 h-8 bg-[#1A1A1A] border border-white flex items-center justify-center text-[8px] font-serif font-bold text-[#D4AF37]">
                          EA
                        </div>
                      </div>

                      <div className="flex items-center justify-center gap-2 pt-1">
                        <span className="text-[10px] font-mono text-[#1A1A1A]/80 truncate max-w-[200px]">
                          {qrPayUrl}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyQrLink}
                          className="p-1 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] border border-[#1A1A1A]/20 transition-colors"
                          title="Copy QR Link"
                        >
                          {copiedQrLink ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>

                      <p className="text-[9px] text-[#1A1A1A]/60 font-sans">
                        Instant payment verification automatically locks your atelier order upon scan.
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'cod' && (
                    <div className="p-4 bg-[#E8E4DE] border border-[#1A1A1A]/15 space-y-2.5 animate-fadeIn">
                      <div className="flex items-center gap-2 text-[#1A1A1A]">
                        <Banknote className="w-4 h-4 text-[#D4AF37]" />
                        <span className="font-serif text-sm font-light">White-Glove Cash on Delivery (COD)</span>
                      </div>
                      <p className="text-[10px] text-[#1A1A1A]/80 leading-relaxed font-sans">
                        Pay total amount <strong className="font-bold text-[#1A1A1A]">${total.toLocaleString()}</strong> in cash upon delivery directly to our uniformed atelier courier.
                      </p>
                      <div className="p-2 bg-[#F5F2ED] border border-[#1A1A1A]/10 text-[9px] text-[#1A1A1A]/70 uppercase tracking-wider flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1A1A1A]" />
                        <span>Exact cash or envelope settlement accepted upon arrival</span>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'card' && (
                    <div className="p-3 bg-[#E8E4DE] border border-[#1A1A1A]/20 flex items-center justify-between animate-fadeIn">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-[#1A1A1A]" />
                        <span className="text-[#1A1A1A]">ELEVATION Concierge VIP Black Card</span>
                      </div>
                      <span className="text-[#1A1A1A] font-serif">•••• 8890</span>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleSimulateCheckout}
                  className="w-full py-3.5 bg-[#1A1A1A] text-[#F5F2ED] hover:bg-black font-sans uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-2 transition-colors"
                >
                  <span>
                    {paymentMethod === 'qr'
                      ? 'Simulate QR Scan & Authorize'
                      : paymentMethod === 'cod'
                      ? 'Confirm Cash On Delivery Order'
                      : 'Authorize & Complete Purchase'}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
