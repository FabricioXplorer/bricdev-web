import { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import {
  BedDouble,
  KeyRound,
  ShoppingBag,
  Globe,
  ShieldCheck,
  UserCheck,
  Plus,
  Minus,
  Trash2,
  Send,
  Search,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Calendar,
  Users,
  Wallet,
  MessageSquare,
  ArrowUpRight,
  SlidersHorizontal,
  PhoneCall,
  Monitor,
  Smartphone,
} from 'lucide-react';
import {
  INITIAL_ROOMS,
  INITIAL_GUESTS,
  CATALOG_CATEGORIES,
  CATALOG_PRODUCTS,
  LANDING_SERVICES,
  LANDING_FAQS,
} from '../data/demosData';
import '../styles/BricDevDemos.css';

const DEMO_TABS = [
  {
    id: 'hotel',
    shortLabel: '1. Gestión Hotelera',
    icon: BedDouble,
  },
  {
    id: 'catalog',
    shortLabel: '2. Catálogo WhatsApp',
    icon: ShoppingBag,
  },
  {
    id: 'landing',
    shortLabel: '3. Web Corporativa',
    icon: Globe,
  },
];

const VALID_DEMOS = ['hotel', 'catalog', 'landing'];

function getRoomBadgeClass(status) {
  if (status === 'Disponible') return 'st-disponible';
  if (status === 'Ocupada') return 'st-ocupada';
  if (status === 'Reservada') return 'st-reservada';
  return 'st-mantenimiento';
}

export function BricDevMultiDemoShowcase() {
  const location = useLocation();
  const initialDemo = VALID_DEMOS.includes(location.state?.demoInicial)
    ? location.state.demoInicial
    : 'hotel';

  const [activeDemo, setActiveDemo] = useState(initialDemo);
  const [viewportMode, setViewportMode] = useState('desktop');

  // Demo 1 state
  const [role, setRole] = useState('Administrador');
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [guests, setGuests] = useState(INITIAL_GUESTS);
  const [statusFilter, setStatusFilter] = useState('Todas');
  const [selectedRoomId, setSelectedRoomId] = useState('101');
  const [bookingMode, setBookingMode] = useState('checkin');
  const [guestName, setGuestName] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('17/12/2026');
  const [paymentMethod, setPaymentMethod] = useState('Efectivo');
  const [hotelFeedback, setHotelFeedback] = useState('');

  // Demo 2 state
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([
    { productId: 'P-1', qty: 2 },
    { productId: 'P-3', qty: 1 },
  ]);
  const [customerName, setCustomerName] = useState('Cliente 1');
  const [deliveryMode, setDeliveryMode] = useState('Retiro en local');
  const [orderSentNotice, setOrderSentNotice] = useState('');

  // Demo 3 state
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [leadForm, setLeadForm] = useState({
    business: '',
    emailOrPhone: '',
    goal: 'Landing Comercial para captar clientes',
  });
  const [pageType, setPageType] = useState('landing'); // 'landing' | 'corporativa'
const [structMode, setStructMode] = useState('visual'); // 'visual' | 'wireframe'
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  // Demo 1 computations
  const roomMetrics = useMemo(() => {
    const total = rooms.length;
    const available = rooms.filter((r) => r.status === 'Disponible').length;
    const occupied = rooms.filter((r) => r.status === 'Ocupada').length;
    const reserved = rooms.filter((r) => r.status === 'Reservada').length;
    const maintenance = rooms.filter((r) => r.status === 'Mantenimiento').length;
    const cashToday = guests
      .filter((g) => g.status === 'Hospedado' || g.status === 'Reserva Futura')
      .reduce((acc, item) => acc + item.amount, 0);
    return { total, available, occupied, reserved, maintenance, cashToday };
  }, [rooms, guests]);

  const filteredRooms = useMemo(() => {
    if (statusFilter === 'Todas') return rooms;
    return rooms.filter((r) => r.status === statusFilter);
  }, [rooms, statusFilter]);

  const selectedRoom = useMemo(
    () => rooms.find((r) => r.id === selectedRoomId) || rooms[0],
    [rooms, selectedRoomId]
  );

  const handleRoomOperation = (e) => {
    e.preventDefault();
    const finalGuestName =
      guestName.trim() || `Usuario ${guests.length + 1}`;

    const nextStatus = bookingMode === 'checkin' ? 'Ocupada' : 'Reservada';
    const guestStatus = bookingMode === 'checkin' ? 'Hospedado' : 'Reserva Futura';
    const estimatedTotal = selectedRoom.rate * 2;

    setRooms((prev) =>
      prev.map((room) =>
        room.id === selectedRoom.id
          ? {
              ...room,
              status: nextStatus,
              guest: finalGuestName,
              checkOut: checkOutDate || '17/12/2026',
              paymentMethod,
              cleaning: nextStatus === 'Ocupada' ? 'Ocupada' : 'Limpia',
            }
          : room
      )
    );

    setGuests((prev) => [
      {
        id: `G-${Date.now()}`,
        name: finalGuestName,
        room: selectedRoom.id,
        status: guestStatus,
        checkIn: '14/12/2026',
        checkOut: checkOutDate || '17/12/2026',
        amount: estimatedTotal,
        payment: paymentMethod,
      },
      ...prev,
    ]);

    setHotelFeedback(
      `${bookingMode === 'checkin' ? 'Check-in registrado' : 'Reserva futura guardada'} para ${finalGuestName} en ${selectedRoom.name}.`
    );
    setGuestName('');
  };

  const handleReleaseRoom = (roomId) => {
    setRooms((prev) =>
      prev.map((room) =>
        room.id === roomId
          ? {
              ...room,
              status: 'Disponible',
              guest: null,
              checkOut: null,
              paymentMethod: null,
              cleaning: 'Limpia',
            }
          : room
      )
    );
    setHotelFeedback(`Habitación ${roomId} liberada y marcada como Disponible.`);
  };

  // Demo 2 computations
  const filteredProducts = useMemo(() => {
    return CATALOG_PRODUCTS.filter((p) => {
      const matchesCat =
        selectedCategory === 'Todos' || p.category === selectedCategory;
      const matchesQuery =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const cartDetails = useMemo(() => {
    return cart
      .map((item) => {
        const product = CATALOG_PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          ...product,
          qty: item.qty,
          subtotal: product.price * item.qty,
        };
      })
      .filter(Boolean);
  }, [cart]);

  const cartTotalBob = useMemo(
    () => cartDetails.reduce((sum, entry) => sum + entry.subtotal, 0),
    [cartDetails]
  );

  const updateCartQty = (productId, delta) => {
    setOrderSentNotice('');
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (!existing && delta > 0) {
        return [...prev, { productId, qty: 1 }];
      }
      if (!existing) return prev;
      const updatedQty = existing.qty + delta;
      if (updatedQty <= 0) {
        return prev.filter((i) => i.productId !== productId);
      }
      return prev.map((i) =>
        i.productId === productId ? { ...i, qty: updatedQty } : i
      );
    });
  };

  const removeFromCart = (productId) => {
    setOrderSentNotice('');
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  };

  const formattedWhatsAppMessage = useMemo(() => {
    const lines = [
      'Hola! Quiero realizar el siguiente pedido:',
      `Cliente: ${customerName.trim() || 'Cliente 1'}`,
      `Modalidad: ${deliveryMode}`,
      '',
      'Detalle del pedido:',
    ];

    if (cartDetails.length === 0) {
      lines.push('- (Carrito vacío)');
    } else {
      cartDetails.forEach((item) => {
        lines.push(
          `• ${item.qty}x ${item.name} — ${item.subtotal} BOB (${item.price} BOB c/u)`
        );
      });
    }

    lines.push('');
    lines.push(`Total a pagar: ${cartTotalBob} BOB`);
    return lines.join('\n');
  }, [cartDetails, cartTotalBob, customerName, deliveryMode]);

  const handleSimulateWhatsAppOrder = () => {
    if (cartDetails.length === 0) {
      setOrderSentNotice('Agrega al menos un producto para armar el pedido.');
      return;
    }
    setOrderSentNotice(
      `Pedido estructurado por ${cartTotalBob} BOB listo para enviar por WhatsApp (${deliveryMode}).`
    );
  };

  const handleLandingLeadSubmit = (e) => {
    e.preventDefault();
    if (!leadForm.business.trim() || !leadForm.emailOrPhone.trim()) return;
    setLeadSubmitted(true);
  };

  return (
    <div className="bricdev-demos-root">
      <header className="bricdev-demos-header">
        <div className="bricdev-demos-header-inner">
          <div className="bricdev-brand-box">
            <div className="bricdev-brand-icon">
              <Sparkles size={20} />
            </div>
            <div>
              <div className="bricdev-brand-title-row">
                <span className="bricdev-font-display bricdev-brand-name">
                  BricDev
                </span>
                <span className="bricdev-brand-pill">Demos Interactivos</span>
              </div>
              <p className="bricdev-brand-subtitle">
                Explora los tres formatos clave antes de solicitar tu proyecto
              </p>
            </div>
          </div>

          <div className="bricdev-header-controls">
            <nav
              aria-label="Selector de demos interactivos"
              className="bricdev-demo-nav"
            >
              {DEMO_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeDemo === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveDemo(tab.id)}
                    className={`bricdev-demo-tab ${isActive ? 'is-active' : ''}`}
                  >
                    <Icon className="bricdev-demo-tab-icon" />
                    <span>{tab.shortLabel}</span>
                  </button>
                );
              })}
            </nav>

            <div
              aria-label="Selector de vista Escritorio o Móvil"
              className="bricdev-viewport-switch"
            >
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                className={`bricdev-viewport-btn ${
                  viewportMode === 'desktop' ? 'is-active' : ''
                }`}
              >
                <Monitor size={14} />
                <span>Escritorio</span>
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                className={`bricdev-viewport-btn ${
                  viewportMode === 'mobile' ? 'is-active' : ''
                }`}
              >
                <Smartphone size={14} />
                <span>Móvil</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="bricdev-demos-main">
        <div
          className={`bricdev-device-frame ${
            viewportMode === 'mobile' ? 'is-mobile' : 'is-desktop'
          }`}
        >
          {activeDemo === 'hotel' && (
            <section className="bricdev-demo-section">
              <div className="bricdev-card">
                <div className="bricdev-banner-top">
                  <div>
                    <span className="bricdev-tag-cyan">
                      <KeyRound size={14} />
                      <span>DEMO 1 · MY LODGING CONTROL</span>
                    </span>
                    <h1 className="bricdev-font-display bricdev-h1">
                      Plataforma de Reservas y Gestión Hotelera
                    </h1>
                    <p className="bricdev-lead">
                      Controla disponibilidad de habitaciones, registra check-ins o
                      reservas futuras, consulta huéspedes y cambia entre roles de{' '}
                      <strong>Administrador</strong> y <strong>Recepción</strong>.
                    </p>
                  </div>

                  <div className="bricdev-role-box">
                    <span className="bricdev-role-label">Rol activo en la demo</span>
                    <div className="bricdev-segmented">
                      <button
                        type="button"
                        onClick={() => setRole('Administrador')}
                        className={`bricdev-segmented-btn ${
                          role === 'Administrador' ? 'active-navy' : ''
                        }`}
                      >
                        <ShieldCheck size={14} />
                        Administrador
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole('Recepción')}
                        className={`bricdev-segmented-btn ${
                          role === 'Recepción' ? 'active-cyan' : ''
                        }`}
                      >
                        <UserCheck size={14} />
                        Recepción
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bricdev-kpi-grid">
                  <div className="bricdev-kpi-item">
                    <p className="bricdev-kpi-label">Disponibles</p>
                    <p className="bricdev-font-display bricdev-kpi-value is-green">
                      {roomMetrics.available}{' '}
                      <span className="bricdev-kpi-sub">
                        / {roomMetrics.total} hab.
                      </span>
                    </p>
                  </div>
                  <div className="bricdev-kpi-item">
                    <p className="bricdev-kpi-label">Ocupadas / Reservadas</p>
                    <p className="bricdev-font-display bricdev-kpi-value">
                      {roomMetrics.occupied + roomMetrics.reserved}
                    </p>
                  </div>
                  <div className="bricdev-kpi-item">
                    <p className="bricdev-kpi-label">Mantenimiento</p>
                    <p className="bricdev-font-display bricdev-kpi-value is-amber">
                      {roomMetrics.maintenance}
                    </p>
                  </div>
                  <div className="bricdev-kpi-item is-highlight">
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <p className="bricdev-kpi-label">
                        {role === 'Administrador'
                          ? 'Proyección Caja (BOB)'
                          : 'Turno Recepción'}
                      </p>
                      <Wallet size={16} />
                    </div>
                    <p className="bricdev-font-display bricdev-kpi-value">
                      {role === 'Administrador'
                        ? `${roomMetrics.cashToday} BOB`
                        : 'Activo'}
                    </p>
                  </div>
                </div>

                {hotelFeedback && (
                  <div className="bricdev-feedback-bar">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <CheckCircle2 size={16} />
                      <span>{hotelFeedback}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setHotelFeedback('')}
                      className="bricdev-link-btn"
                    >
                      Cerrar
                    </button>
                  </div>
                )}
              </div>

              <div className="bricdev-split-grid">
                <div className="bricdev-card bricdev-col-7">
                  <div className="bricdev-panel-header">
                    <h2 className="bricdev-font-display bricdev-h2">
                      Disponibilidad de Habitaciones
                    </h2>
                    <div className="bricdev-filter-row">
                      {[
                        'Todas',
                        'Disponible',
                        'Ocupada',
                        'Reservada',
                        'Mantenimiento',
                      ].map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setStatusFilter(st)}
                          className={`bricdev-filter-chip ${
                            statusFilter === st ? 'is-active' : ''
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bricdev-rooms-grid">
                    {filteredRooms.map((room) => {
                      const isSelected = room.id === selectedRoom.id;
                      return (
                        <div
                          key={room.id}
                          onClick={() => setSelectedRoomId(room.id)}
                          className={`bricdev-room-card ${
                            isSelected ? 'is-selected' : ''
                          }`}
                        >
                          <div className="bricdev-room-top">
                            <div>
                              <span className="bricdev-font-display bricdev-room-name">
                                {room.name}
                              </span>
                              <p className="bricdev-room-meta">
                                {room.type} ·{' '}
                                <strong>{room.rate} BOB/noche</strong>
                              </p>
                            </div>
                            <span
                              className={`bricdev-status-badge ${getRoomBadgeClass(
                                room.status
                              )}`}
                            >
                              {room.status}
                            </span>
                          </div>

                          <div className="bricdev-room-foot">
                            {room.guest ? (
                              <>
                                <span>{room.guest}</span>
                                <span>Salida: {room.checkOut}</span>
                              </>
                            ) : (
                              <span>
                                Sin huésped asignado · {room.cleaning}
                              </span>
                            )}
                          </div>

                          {(room.status === 'Ocupada' ||
                            room.status === 'Reservada') && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleReleaseRoom(room.id);
                              }}
                              className="bricdev-release-btn"
                            >
                              Check-out / Liberar
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bricdev-card bricdev-col-5">
                  <h2 className="bricdev-font-display bricdev-h2">
                    Registro Rápido — {selectedRoom.name}
                  </h2>
                  <p className="bricdev-lead">
                    Alterna entre ingreso inmediato o reserva anticipada.
                  </p>

                  <div className="bricdev-mode-toggle">
                    <button
                      type="button"
                      onClick={() => setBookingMode('checkin')}
                      className={`bricdev-mode-btn ${
                        bookingMode === 'checkin' ? 'active-navy' : ''
                      }`}
                    >
                      Check-in Inmediato
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookingMode('reservation')}
                      className={`bricdev-mode-btn ${
                        bookingMode === 'reservation' ? 'active-cyan' : ''
                      }`}
                    >
                      Reserva Futura
                    </button>
                  </div>

                  <form
                    onSubmit={handleRoomOperation}
                    className="bricdev-form-stack"
                  >
                    <div>
                      <label className="bricdev-label">
                        Habitación seleccionada
                      </label>
                      <select
                        value={selectedRoomId}
                        onChange={(e) => setSelectedRoomId(e.target.value)}
                        className="bricdev-select"
                      >
                        {rooms.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.name} ({r.type} — {r.rate} BOB/noche)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="bricdev-label">Nombre del huésped</label>
                      <input
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Ej. Usuario 5"
                        className="bricdev-input"
                      />
                    </div>

                    <div className="bricdev-form-row-2">
                      <div>
                        <label className="bricdev-label">Fecha salida</label>
                        <input
                          type="text"
                          value={checkOutDate}
                          onChange={(e) => setCheckOutDate(e.target.value)}
                          className="bricdev-input"
                        />
                      </div>
                      <div>
                        <label className="bricdev-label">Método de pago</label>
                        <select
                          value={paymentMethod}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="bricdev-select"
                        >
                          <option value="Efectivo">Efectivo</option>
                          <option value="QR / Transferencia">
                            QR / Transferencia
                          </option>
                          <option value="Tarjeta">Tarjeta</option>
                        </select>
                      </div>
                    </div>

                    <button type="submit" className="bricdev-btn-amber">
                      <Calendar size={16} />
                      <span>
                        {bookingMode === 'checkin'
                          ? 'Confirmar Check-in'
                          : 'Guardar Reserva Futura'}
                      </span>
                    </button>
                  </form>

                  <div
                    style={{
                      marginTop: 20,
                      paddingTop: 16,
                      borderTop: '1px solid #f1f5f9',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 10,
                      }}
                    >
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          fontSize: 12,
                          fontWeight: 700,
                          color: '#64748b',
                        }}
                      >
                        <Users size={14} />
                        Huéspedes recientes ({guests.length})
                      </span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8,
                        maxHeight: 190,
                        overflowY: 'auto',
                      }}
                    >
                      {guests.map((g) => (
                        <div
                          key={g.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            backgroundColor: '#f8fafc',
                            border: '1px solid #f1f5f9',
                            borderRadius: 10,
                            padding: '8px 12px',
                            fontSize: 12,
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: 700 }}>{g.name}</div>
                            <div style={{ color: '#64748b' }}>
                              Hab. {g.room} · {g.status} · {g.payment}
                            </div>
                          </div>
                          {role === 'Administrador' ? (
                            <strong style={{ color: '#0082a8' }}>
                              {g.amount} BOB
                            </strong>
                          ) : (
                            <span style={{ color: '#64748b' }}>{g.checkOut}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {activeDemo === 'catalog' && (
            <section className="bricdev-demo-section">
              <div className="bricdev-card">
                <div className="bricdev-banner-top">
                  <div>
                    <span className="bricdev-tag-amber">
                      <ShoppingBag size={14} />
                      <span>DEMO 2 · CATÁLOGO DIGITAL SIN COMISIONES</span>
                    </span>
                    <h1 className="bricdev-font-display bricdev-h1">
                      Catálogo Digital con Carrito a WhatsApp
                    </h1>
                    <p className="bricdev-lead">
                      Filtra productos por categoría, ajusta cantidades en el
                      carrito y observa en vivo cómo se arma el mensaje de pedido
                      en <strong>BOB</strong> listo para WhatsApp.
                    </p>
                  </div>

                  <div className="bricdev-cat-pills">
                    {CATALOG_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`bricdev-cat-pill ${
                          selectedCategory === cat ? 'is-active' : ''
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bricdev-search-wrap">
                  <Search className="bricdev-search-icon" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar producto en el catálogo..."
                    className="bricdev-search-input"
                  />
                </div>
              </div>

              <div className="bricdev-split-grid">
                <div className="bricdev-col-7">
                  <div className="bricdev-products-grid">
                    {filteredProducts.map((product) => {
                      const inCart = cart.find(
                        (c) => c.productId === product.id
                      );
                      return (
                        <div key={product.id} className="bricdev-product-card">
                          <div>
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                gap: 8,
                              }}
                            >
                              <span
                                style={{
                                  fontSize: 11,
                                  fontWeight: 700,
                                  color: '#0082a8',
                                  textTransform: 'uppercase',
                                }}
                              >
                                {product.category}
                              </span>
                              {product.badge && (
                                <span className="bricdev-tag-amber">
                                  {product.badge}
                                </span>
                              )}
                            </div>
                            <h3
                              className="bricdev-font-display"
                              style={{ margin: '6px 0 4px', fontSize: 16 }}
                            >
                              {product.name}
                            </h3>
                            <p
                              style={{
                                margin: 0,
                                fontSize: 12,
                                color: '#475569',
                              }}
                            >
                              {product.description}
                            </p>
                          </div>

                          <div className="bricdev-product-foot">
                            <div>
                              <strong
                                className="bricdev-font-display"
                                style={{ fontSize: 18 }}
                              >
                                {product.price} BOB
                              </strong>{' '}
                              <span style={{ fontSize: 11, color: '#94a3b8' }}>
                                Stock: {product.stock}
                              </span>
                            </div>

                            {inCart ? (
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 6,
                                  backgroundColor: 'rgba(0,168,214,0.1)',
                                  border: '1px solid #00a8d6',
                                  borderRadius: 10,
                                  padding: '4px 8px',
                                }}
                              >
                                <button
                                  type="button"
                                  onClick={() => updateCartQty(product.id, -1)}
                                  style={{
                                    border: 'none',
                                    background: '#fff',
                                    borderRadius: 6,
                                    padding: 4,
                                    cursor: 'pointer',
                                  }}
                                >
                                  <Minus size={12} />
                                </button>
                                <span style={{ fontSize: 12, fontWeight: 700 }}>
                                  {inCart.qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateCartQty(product.id, 1)}
                                  style={{
                                    border: 'none',
                                    background: '#142654',
                                    color: '#fff',
                                    borderRadius: 6,
                                    padding: 4,
                                    cursor: 'pointer',
                                  }}
                                >
                                  <Plus size={12} />
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => updateCartQty(product.id, 1)}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: 4,
                                  backgroundColor: '#142654',
                                  color: '#fff',
                                  border: 'none',
                                  borderRadius: 10,
                                  padding: '8px 12px',
                                  fontSize: 12,
                                  fontWeight: 700,
                                  cursor: 'pointer',
                                }}
                              >
                                <Plus size={14} />
                                Agregar
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div
                  className="bricdev-card bricdev-col-5"
                  style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <h2 className="bricdev-font-display bricdev-h2">
                      Tu Carrito y Pedido
                    </h2>
                    <span
                      style={{
                        backgroundColor: '#142654',
                        color: '#fff',
                        fontSize: 12,
                        fontWeight: 700,
                        padding: '4px 12px',
                        borderRadius: 999,
                      }}
                    >
                      Total: {cartTotalBob} BOB
                    </span>
                  </div>

                  <div className="bricdev-form-row-2">
                    <div>
                      <label className="bricdev-label">Nombre del cliente</label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="bricdev-input"
                      />
                    </div>
                    <div>
                      <label className="bricdev-label">Modalidad</label>
                      <select
                        value={deliveryMode}
                        onChange={(e) => setDeliveryMode(e.target.value)}
                        className="bricdev-select"
                      >
                        <option value="Retiro en local">Retiro en local</option>
                        <option value="Envío a domicilio">
                          Envío a domicilio
                        </option>
                      </select>
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #f1f5f9',
                      borderRadius: 12,
                      padding: 10,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                      maxHeight: 180,
                      overflowY: 'auto',
                    }}
                  >
                    {cartDetails.length === 0 ? (
                      <p
                        style={{
                          textAlign: 'center',
                          fontSize: 12,
                          color: '#64748b',
                          margin: '12px 0',
                        }}
                      >
                        Tu carrito está vacío. Agrega productos desde la lista.
                      </p>
                    ) : (
                      cartDetails.map((item) => (
                        <div
                          key={item.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            backgroundColor: '#fff',
                            borderRadius: 8,
                            padding: '8px 10px',
                            fontSize: 12,
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: 700 }}>{item.name}</div>
                            <div style={{ color: '#64748b' }}>
                              {item.price} BOB × {item.qty} ={' '}
                              <strong>{item.subtotal} BOB</strong>
                            </div>
                          </div>
                          <div style={{ display: 'flex', gap: 4 }}>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.id, -1)}
                              style={{
                                border: '1px solid #e2e8f0',
                                background: '#fff',
                                borderRadius: 6,
                                padding: 4,
                                cursor: 'pointer',
                              }}
                            >
                              <Minus size={12} />
                            </button>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.id, 1)}
                              style={{
                                border: '1px solid #e2e8f0',
                                background: '#fff',
                                borderRadius: 6,
                                padding: 4,
                                cursor: 'pointer',
                              }}
                            >
                              <Plus size={12} />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              style={{
                                border: 'none',
                                background: 'transparent',
                                color: '#e11d48',
                                padding: 4,
                                cursor: 'pointer',
                              }}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 12,
                        fontWeight: 700,
                        marginBottom: 6,
                      }}
                    >
                      <MessageSquare size={14} />
                      <span>Vista previa del mensaje WhatsApp</span>
                    </div>
                    <pre className="bricdev-whatsapp-preview">
                      {formattedWhatsAppMessage}
                    </pre>
                  </div>

                  {orderSentNotice && (
                    <div className="bricdev-feedback-bar">{orderSentNotice}</div>
                  )}

                  <button
                    type="button"
                    onClick={handleSimulateWhatsAppOrder}
                    className="bricdev-btn-navy"
                  >
                    <Send size={16} />
                    <span>Generar Pedido a WhatsApp ({cartTotalBob} BOB)</span>
                  </button>
                </div>
              </div>
            </section>
          )}
{activeDemo === 'landing' && (
          <section className="bricdev-demo-section">
            <div className="bricdev-card">
              <div className="web-struct-toolbar">
                <div>
                  <span className="bricdev-tag-cyan">
                    <Globe size={14} />
                    <span>DEMO 3 · ESTRUCTURA DE WEB CORPORATIVA Y LANDING</span>
                  </span>
                  <h1 className="bricdev-font-display bricdev-h1">
                    {pageType === 'landing'
                      ? 'Estructura de Landing Page Comercial'
                      : 'Estructura de Sitio Web Corporativo'}
                  </h1>
                  <p className="bricdev-lead">
                    Así se distribuyen las secciones de la página para guiar al
                    visitante desde la primera impresión hasta el contacto.
                  </p>
                </div>

                <div className="web-struct-controls">
                  <div className="bricdev-segmented">
                    <button
                      type="button"
                      onClick={() => setPageType('landing')}
                      className={`bricdev-segmented-btn ${
                        pageType === 'landing' ? 'active-navy' : ''
                      }`}
                    >
                      Landing Page
                    </button>
                    <button
                      type="button"
                      onClick={() => setPageType('corporativa')}
                      className={`bricdev-segmented-btn ${
                        pageType === 'corporativa' ? 'active-cyan' : ''
                      }`}
                    >
                      Web Corporativa
                    </button>
                  </div>

                  <div className="bricdev-segmented">
                    <button
                      type="button"
                      onClick={() => setStructMode('visual')}
                      className={`bricdev-segmented-btn ${
                        structMode === 'visual' ? 'active-navy' : ''
                      }`}
                    >
                      Vista Visual
                    </button>
                    <button
                      type="button"
                      onClick={() => setStructMode('wireframe')}
                      className={`bricdev-segmented-btn ${
                        structMode === 'wireframe' ? 'active-cyan' : ''
                      }`}
                    >
                      Mapa / Wireframe
                    </button>
                  </div>
                </div>
              </div>

              {/* MAQUETA ESTRUCTURADA DE LA PÁGINA */}
              <div
                className={`web-mockup-shell ${
                  structMode === 'wireframe' ? 'is-wireframe' : ''
                }`}
              >
                {/* 1. Barra de navegación */}
                <div className="web-zone">
                  <span className="web-zone-tag">
                    Sección 1 · Header y Navegación
                  </span>
                  <div className="web-mock-nav">
                    <strong
                      className="bricdev-font-display"
                      style={{ fontSize: 15 }}
                    >
                      {pageType === 'landing'
                        ? 'MARCA / OFERTA PRINCIPAL'
                        : 'EMPRESA CORPORATIVA S.R.L.'}
                    </strong>
                    <div className="web-mock-menu">
                      {pageType === 'landing' ? (
                        <>
                          <span>Beneficios</span>
                          <span>Cómo funciona</span>
                          <span>FAQ</span>
                          <span>Cotizar</span>
                        </>
                      ) : (
                        <>
                          <span>Inicio</span>
                          <span>Nosotros</span>
                          <span>Áreas</span>
                          <span>Clientes</span>
                          <span>Contacto</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* 2. Hero principal */}
                <div className="web-mock-hero-grid">
                  <div>
                    <span className="web-zone-tag">
                      Sección 2 · Hero (Propuesta de valor + CTA)
                    </span>
                    <h2
                      className="bricdev-font-display"
                      style={{ margin: '6px 0 8px', fontSize: 21 }}
                    >
                      {pageType === 'landing'
                        ? 'Una sola página enfocada en lograr que te escriban'
                        : 'Identidad institucional, respaldo y claridad de servicios'}
                    </h2>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 13,
                        lineHeight: 1.5,
                        opacity: 0.92,
                      }}
                    >
                      {pageType === 'landing'
                        ? 'Titular directo al problema del cliente, beneficio principal y botón visible a WhatsApp o formulario sin distracciones.'
                        : 'Presenta la misión, trayectoria, líneas de servicio o unidades de negocio y canales oficiales de atención.'}
                    </p>
                    <div style={{ marginTop: 14 }}>
                      <a
                        href="#demo-cta-form"
                        className="bricdev-btn-amber"
                        style={{ width: 'auto', textDecoration: 'none' }}
                      >
                        <span>
                          {pageType === 'landing'
                            ? 'Quiero mi Landing'
                            : 'Solicitar Propuesta'}
                        </span>
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>

                  <div className="web-wire-box" style={{ textAlign: 'left' }}>
                    <span className="web-zone-tag">
                      Bloque Destacado / Resumen
                    </span>
                    <div style={{ fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                      {pageType === 'landing'
                        ? '• Entrega rápida y enfocada\n• Adaptada a celular\n• Botón directo a WhatsApp'
                        : '• Múltiples secciones ordenadas\n• Credibilidad y trayectoria\n• Formulario de contacto'}
                    </div>
                  </div>
                </div>

                {/* 3. Bloques de contenido / servicios */}
                <div className="web-zone">
                  <span className="web-zone-tag">
                    Sección 3 ·{' '}
                    {pageType === 'landing'
                      ? 'Pilares de la Oferta (3 columnas)'
                      : 'Líneas de Servicio / Áreas (3 columnas)'}
                  </span>
                  <div className="web-mock-3col" style={{ marginTop: 6 }}>
                    {(pageType === 'landing'
                      ? [
                          {
                            title: 'Bloque A · Qué resuelves',
                            desc: 'Explica en lenguaje simple qué problema de tu cliente solucionas.',
                          },
                          {
                            title: 'Bloque B · Por qué elegirte',
                            desc: 'Muestra ventajas concretas, proceso simple o garantía.',
                          },
                          {
                            title: 'Bloque C · Llamado a la acción',
                            desc: 'Invita a pedir cotización, agendar o escribir por WhatsApp.',
                          },
                        ]
                      : [
                          {
                            title: 'Sección Institucional',
                            desc: 'Quiénes somos, valores, alcance geográfico y respaldo.',
                          },
                          {
                            title: 'Catálogo de Servicios',
                            desc: 'Detalle organizado de cada servicio o solución empresarial.',
                          },
                          {
                            title: 'Confianza y Contacto',
                            desc: 'Casos, alianzas o formulario para empresas y clientes.',
                          },
                        ]
                    ).map((card) => (
                      <div key={card.title} className="web-wire-box">
                        <div style={{ fontWeight: 700, fontSize: 13 }}>
                          {card.title}
                        </div>
                        <p
                          style={{
                            margin: '6px 0 0',
                            fontSize: 12,
                            color: '#475569',
                            lineHeight: 1.45,
                          }}
                        >
                          {card.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Cierre / CTA */}
                <div className="web-mock-cta-strip">
                  <div>
                    <span className="web-zone-tag">
                      Sección 4 · Cierre y Conversión
                    </span>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>
                      {pageType === 'landing'
                        ? 'Cierre directo para no perder visitas que llegaron hasta el final'
                        : 'Pie de página con datos clave, navegación y acceso rápido a contacto'}
                    </div>
                  </div>
                  <a
                    href="#demo-cta-form"
                    className="bricdev-btn-amber"
                    style={{ width: 'auto', textDecoration: 'none' }}
                  >
                    Ir al Formulario
                  </a>
                </div>
              </div>
            </div>

            <div className="bricdev-services-3">
              {LANDING_SERVICES.map((srv) => (
                <div key={srv.title} className="bricdev-card">
                  <span className="bricdev-tag-amber">{srv.tag}</span>
                  <h3
                    className="bricdev-font-display"
                    style={{ margin: '10px 0 6px', fontSize: 17 }}
                  >
                    {srv.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 13,
                      color: '#475569',
                      lineHeight: 1.5,
                    }}
                  >
                    {srv.summary}
                  </p>
                </div>
              ))}
            </div>

            <div className="bricdev-split-grid">
              <div className="bricdev-card bricdev-col-7">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 12,
                  }}
                >
                  <SlidersHorizontal size={16} />
                  <h2 className="bricdev-font-display bricdev-h2">
                    Preguntas Frecuentes
                  </h2>
                </div>
                {LANDING_FAQS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={item.q}
                      style={{
                        borderBottom: '1px solid #f1f5f9',
                        padding: '10px 0',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 12,
                          background: 'none',
                          border: 'none',
                          textAlign: 'left',
                          fontWeight: 700,
                          fontSize: 13,
                          color: '#142654',
                          cursor: 'pointer',
                        }}
                      >
                        <span>{item.q}</span>
                        {isOpen ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </button>
                      {isOpen && (
                        <p
                          style={{
                            margin: '8px 0 0',
                            fontSize: 13,
                            color: '#475569',
                            lineHeight: 1.5,
                          }}
                        >
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div id="demo-cta-form" className="bricdev-card bricdev-col-5">
                <span className="bricdev-tag-amber">
                  <PhoneCall size={14} />
                  Contacto Directo
                </span>
                <h2
                  className="bricdev-font-display bricdev-h2"
                  style={{ marginTop: 10 }}
                >
                  ¿Quieres una landing o web corporativa?
                </h2>

                {leadSubmitted ? (
                  <div
                    className="bricdev-feedback-bar"
                    style={{
                      marginTop: 14,
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                    }}
                  >
                    <strong>¡Solicitud registrada en la demo!</strong>
                    <span>
                      Negocio: {leadForm.business} · Objetivo: {leadForm.goal}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setLeadSubmitted(false);
                        setLeadForm({
                          business: '',
                          emailOrPhone: '',
                          goal: 'Landing Comercial para captar clientes',
                        });
                      }}
                      className="bricdev-link-btn"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleLandingLeadSubmit}
                    className="bricdev-form-stack"
                    style={{ marginTop: 14 }}
                  >
                    <div>
                      <label className="bricdev-label">
                        Nombre de tu negocio o marca
                      </label>
                      <input
                        type="text"
                        required
                        value={leadForm.business}
                        onChange={(e) =>
                          setLeadForm({ ...leadForm, business: e.target.value })
                        }
                        placeholder="Ej. Negocio 1"
                        className="bricdev-input"
                      />
                    </div>
                    <div>
                      <label className="bricdev-label">
                        WhatsApp o correo de contacto
                      </label>
                      <input
                        type="text"
                        required
                        value={leadForm.emailOrPhone}
                        onChange={(e) =>
                          setLeadForm({
                            ...leadForm,
                            emailOrPhone: e.target.value,
                          })
                        }
                        placeholder="Ej. +591 ... o bricdev.dev@gmail.com"
                        className="bricdev-input"
                      />
                    </div>
                    <div>
                      <label className="bricdev-label">Tipo de proyecto</label>
                      <select
                        value={leadForm.goal}
                        onChange={(e) =>
                          setLeadForm({ ...leadForm, goal: e.target.value })
                        }
                        className="bricdev-select"
                      >
                        <option value="Landing Comercial para captar clientes">
                          Landing Comercial para captar clientes
                        </option>
                        <option value="Sitio Web Corporativo multi-sección">
                          Sitio Web Corporativo multi-sección
                        </option>
                        <option value="Evolucionar a Catálogo o Sistema Web">
                          Evolucionar a Catálogo o Sistema Web
                        </option>
                      </select>
                    </div>
                    <button type="submit" className="bricdev-btn-navy">
                      Enviar Consulta Directa
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        )}
        </div>
      </main>
    </div>
  );
}

export default BricDevMultiDemoShowcase;