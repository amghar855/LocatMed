"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import useSWR from "swr";
import { useDebounce } from "@/hooks/use-debounce";
import { 
  Search, ScanBarcode, BadgeCheck, MoonStar, Clock, Truck, 
  MapPin, Phone, Navigation, Map, Compass, Activity, User, Frown, Loader2
} from "lucide-react";
import { createReservation } from "@/app/actions/reservation";
import { createNotificationRequest } from "@/app/actions/notification-request";

// Fallback Tangier location
const TANGIER_CENTER = { lat: 35.7595, lon: -5.8340 };

function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; 
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function SearchClient() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);
  const [selectedMed, setSelectedMed] = useState<any>(null);
  
  // Reservation Modal States
  const [reserveInv, setReserveInv] = useState<any>(null);
  const [notifyInv, setNotifyInv] = useState<any>(null);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [citName, setCitName] = useState("");
  const [citPhone, setCitPhone] = useState("");
  const [rSubmitting, setRSubmitting] = useState(false);
  const [nSubmitting, setNSubmitting] = useState(false);
  const [citizenToast, setCitizenToast] = useState<string | null>(null);
  
  // Filter States
  const [filterGarde, setFilterGarde] = useState(false);
  const [userLoc, setUserLoc] = useState<{lat: number, lon: number} | null>(null);

  // SWR for API fetching
  const { data, isValidating } = useSWR<{data: any[]}>(
    debouncedQuery ? `/api/medications/search?q=${encodeURIComponent(debouncedQuery)}` : null,
    fetcher,
    { keepPreviousData: true }
  );

  const searchResults = data?.data || [];

  useEffect(() => {
    if (!citizenToast) return;
    const t = window.setTimeout(() => setCitizenToast(null), 5000);
    return () => window.clearTimeout(t);
  }, [citizenToast]);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLoc({ lat: position.coords.latitude, lon: position.coords.longitude });
        },
        () => {
          setUserLoc(TANGIER_CENTER);
        }
      );
    } else {
      setUserLoc(TANGIER_CENTER);
    }
  }, []);

  // When query changes, unselect medication to show new search results
  useEffect(() => {
    if (query !== (selectedMed?.name_fr || '')) {
      setSelectedMed(null);
    }
  }, [query, selectedMed]);

  // Handle clicking a medication
  const handleSelectMedication = (med: any) => {
    setQuery(med.name_fr); // Fill input
    setSelectedMed(med);
  };

  // Compile pharmacies if med is selected
  let pharmaciesList: any[] = [];
  if (selectedMed) {
    let sorted = selectedMed.inventory.map((inv: any) => {
      const pLat = inv.pharmacy.latitude;
      const pLon = inv.pharmacy.longitude;
      let distance = 9999;
      if (userLoc && pLat && pLon) {
        distance = getDistanceFromLatLonInKm(userLoc.lat, userLoc.lon, pLat, pLon);
      }
      return { ...inv, distance };
    });
    
    // Sort
    sorted.sort((a: any, b: any) => a.distance - b.distance);
    
    // Filter
    if (filterGarde) {
      sorted = sorted.filter((inv: any) => inv.pharmacy.is_garde);
    }
    
    pharmaciesList = sorted;
  }

  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary/30 min-h-screen pb-32">
      {citizenToast && (
        <div className="fixed top-24 left-1/2 z-[110] max-w-md -translate-x-1/2 rounded-2xl border border-secondary/30 bg-surface-container-high px-5 py-3 text-center text-sm text-on-surface shadow-xl">
          {citizenToast}
        </div>
      )}
      {/* TopAppBar Shell */}
      <header className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-[#0b1326]/80 backdrop-blur-lg shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/20">
            <img alt="Medical Professional Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGNcynAucHwt5B5btreAJRoxxWLxOOCH3ptNN1cm3mucJLNI1F71zFiPSAzLluZjMNB-6_kRBAiL9d-2l4DWd1e3wf8XyC5EhDu1N-LXbwKpgY74-1w5wXPIAlygAabXZZx09pVEzu_Kpb_1QklRe-rzxrtouwh2df-Kknly2Yh47MbcVS0mwfccdinrPApptLbBrB57BLgB5w0hCIhEOG2RGWDPQK05M2176gHoO47AX087HPxwXELQUxDhV6hW0sSsmjS3axxZo"/>
          </div>
          <h1 className="text-lg font-bold bg-gradient-to-br from-[#2563eb] to-[#b4c5ff] bg-clip-text text-transparent font-headline tracking-tight">LocatMed</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-high hover:bg-[#222a3d] transition-colors active:scale-95 text-[#b4c5ff]">
          {/* Replaced material-symbols tune with Lucide setting equivalent or SlidersHorizontal */}
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="21" y2="21"/><line x1="4" x2="20" y1="14" y2="14"/><line x1="4" x2="20" y1="7" y2="7"/></svg>
        </button>
      </header>
      
      <main className="pt-24 px-6 md:max-w-2xl md:mx-auto">
        {/* Hero & Search Section */}
        <section className="mb-8">
          <div className="mb-6">
            <h2 className="text-3xl font-extrabold tracking-tight text-white mb-2 leading-tight">Find medication in Tangier...</h2>
            <p className="text-on-surface-variant text-sm">Access real-time stock levels across local pharmacies.</p>
          </div>
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-primary">
              <Search size={22} strokeWidth={2.5} />
            </div>
            <input 
              className="w-full bg-surface-container-lowest border-none text-on-surface placeholder:text-outline py-4 pl-12 pr-14 rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all shadow-inner" 
              placeholder="Enter medicine name (e.g. Paracetamol)" 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="absolute inset-y-0 right-3 flex items-center text-primary-fixed-dim hover:text-primary px-2 transition-colors">
              <ScanBarcode size={22} strokeWidth={2} />
            </button>
          </div>
        </section>

        {/* Filter Chips */}
        <section className="mb-10 -mx-6">
          <div className="flex gap-3 overflow-x-auto px-6 custom-scrollbar">
            <button className="flex-none bg-primary-container text-on-primary-container px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 whitespace-nowrap shadow-lg shadow-primary-container/20">
              <BadgeCheck size={18} strokeWidth={2.5} />
              Available Now
            </button>
            <button 
              onClick={() => setFilterGarde(!filterGarde)}
              className={`flex-none px-5 py-2.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap flex items-center gap-2 ${filterGarde ? 'bg-tertiary text-on-tertiary font-bold shadow-lg shadow-tertiary/20' : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-bright'}`}
            >
              <MoonStar size={16} strokeWidth={2.5} className={filterGarde ? 'fill-tertiary text-tertiary bg-white rounded-full' : ''} />
              Pharmacie de Garde
            </button>
            <button className="flex-none bg-surface-container-high text-on-surface-variant px-5 py-2.5 rounded-full text-sm font-medium hover:bg-surface-bright transition-colors whitespace-nowrap flex items-center gap-2">
              <Clock size={16} strokeWidth={2.5} />
              Open 24h
            </button>
            <button className="flex-none bg-surface-container-high text-on-surface-variant px-5 py-2.5 rounded-full text-sm font-medium hover:bg-surface-bright transition-colors whitespace-nowrap flex items-center gap-2">
              <Truck size={16} strokeWidth={2.5} />
              Home Delivery
            </button>
          </div>
        </section>

        {/* Dynamic Display Logic */}
        {!selectedMed ? (
          <section className="space-y-4">
             {isValidating && searchResults.length === 0 && (
                <div className="flex justify-center p-8">
                  <Loader2 size={32} className="text-primary animate-spin" />
                </div>
             )}

             {!isValidating && debouncedQuery && searchResults.length === 0 && (
                <div className="text-center p-8 bg-surface-container-high rounded-3xl">
                  <Frown size={40} className="mx-auto text-outline mb-3" />
                  <p className="text-on-surface-variant font-medium">No medications found matching "{query}".</p>
                </div>
             )}

             {searchResults.map((med: any) => (
               <div 
                 key={med.id} 
                 onClick={() => handleSelectMedication(med)}
                 className="bg-surface-container-high p-5 rounded-3xl shadow-md flex items-center justify-between cursor-pointer active:scale-95 transition-transform border border-outline-variant/10 hover:bg-surface-container-highest"
                >
                 <div>
                   <h4 className="font-extrabold text-white text-[16px] mb-1">{med.name_fr}</h4>
                   <div className="flex flex-wrap gap-2">
                     {med.dci && <span className="text-[10px] font-bold text-tertiary bg-tertiary/10 px-2 py-0.5 rounded uppercase">{med.dci}</span>}
                     {med.form && <span className="text-[10px] text-on-surface-variant">{med.form}</span>}
                   </div>
                 </div>
                 <div className="flex items-center gap-1 text-xs font-bold text-secondary bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">
                   {med.inventory.length} pharmacies
                   <Navigation size={12} />
                 </div>
               </div>
             ))}
          </section>
        ) : (
          <section className="space-y-6">
            <div className="flex justify-between items-end mb-2">
              <h3 className="text-sm font-bold text-outline-variant uppercase tracking-widest">{pharmaciesList.length} pharmacies found nearby</h3>
              <div className="flex items-center gap-1 text-xs text-secondary font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
                Live Stock
              </div>
            </div>

            {pharmaciesList.length === 0 && (
               <div className="text-center p-8 bg-surface-container-high rounded-3xl">
                 <Frown size={40} className="mx-auto text-outline mb-3" />
                 <p className="text-on-surface-variant font-medium">No pharmacies match your filters for this medication.</p>
               </div>
            )}

            {/* Results Mapping matching user UI strictly */}
            {pharmaciesList.map((inv, idx) => {
              const isOutOfStock =
                inv.quantity <= 0 || inv.status === "OUT_OF_STOCK";
              const isAvailable = !isOutOfStock;

              return (
                <div key={idx} className="bg-surface-container-high rounded-3xl p-6 shadow-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-6 opacity-10">
                    <Activity size={72} />
                  </div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                         <h4 className="text-xl font-bold text-white">{inv.pharmacy.name_fr}</h4>
                         {inv.pharmacy.is_garde && <MoonStar size={16} className="text-tertiary fill-tertiary" />}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-wider">Open Now</span>
                        <span className="text-on-surface-variant text-xs">• {inv.distance < 9000 ? `${inv.distance.toFixed(1)} km away` : 'N/A'}</span>
                      </div>
                    </div>
                    <div className="text-right z-10">
                      <div className={`font-bold text-lg leading-tight ${isAvailable ? 'text-secondary' : 'text-error'}`}>
                        {inv.quantity > 0 ? `${inv.quantity} units` : '0 units'}
                      </div>
                      <div className="text-on-surface-variant text-[10px] uppercase font-semibold">
                        {isAvailable ? 'In Stock' : 'Out of Stock'}
                      </div>
                    </div>
                  </div>
                  <div className="mb-6 space-y-1.5 z-10 relative">
                    <div className="flex items-center gap-2 text-on-surface-variant">
                      <MapPin size={16} />
                      <span className="text-sm font-arabic" dir="rtl">{inv.pharmacy.name_ar}</span>
                    </div>
                    <p className="text-on-surface-variant text-sm pl-6 max-w-[250px] truncate">{inv.pharmacy.address}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 relative z-10">
                    <button className="col-span-1 flex items-center justify-center gap-2 bg-secondary-container text-on-secondary-container py-3.5 rounded-2xl font-bold text-sm active:scale-95 transition-transform border-none outline-none">
                      <Phone size={18} />
                      Call
                    </button>
                    {inv.pharmacy.latitude && inv.pharmacy.longitude ? (
                       <a 
                         href={`https://www.google.com/maps/dir/?api=1&destination=${inv.pharmacy.latitude},${inv.pharmacy.longitude}`}
                         target="_blank" rel="noreferrer"
                         className="col-span-1 flex items-center justify-center gap-2 bg-primary-container text-on-primary-container py-3.5 rounded-2xl font-bold text-sm active:scale-95 transition-transform shadow-lg shadow-primary-container/10 border-none outline-none"
                        >
                         <Navigation size={18} />
                         Directions
                       </a>
                    ) : (
                       <button disabled className="col-span-1 flex items-center justify-center gap-2 bg-surface-container-highest text-outline py-3.5 rounded-2xl font-bold text-sm cursor-not-allowed">
                         <MapPin size={18} />
                         No Map
                       </button>
                    )}
                    {isOutOfStock ? (
                      <button
                        type="button"
                        onClick={() => setNotifyInv(inv)}
                        className="col-span-2 flex items-center justify-center gap-2 border border-brand-sky/40 bg-brand-sky/15 py-3.5 font-extrabold text-brand-sky rounded-2xl text-sm transition-transform hover:scale-[1.02] hover:bg-brand-sky/25 active:scale-95"
                      >
                        M&apos;en informer
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setReserveInv(inv)}
                        className="col-span-2 flex items-center justify-center gap-2 bg-tertiary text-on-tertiary font-extrabold py-3.5 rounded-2xl text-sm hover:scale-[1.02] active:scale-95 transition-transform border-none outline-none"
                      >
                        Reserve Medication
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Notify when available — modal */}
            {notifyInv && selectedMed && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                <div className="bg-surface-container-low w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-outline-variant/20">
                  <div className="px-6 py-5 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-lowest/50">
                    <h3 className="text-lg font-bold text-white font-headline">
                      Alerte disponibilité
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setNotifyInv(null);
                        setNotifyEmail("");
                      }}
                      className="p-2 bg-surface-container hover:bg-surface-container-high rounded-full text-outline hover:text-white transition-colors active:scale-95"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        close
                      </span>
                    </button>
                  </div>
                  <div className="p-6">
                    <div className="bg-surface-container p-4 rounded-2xl mb-6">
                      <p className="text-sm font-bold text-white">
                        {selectedMed.name_fr}
                      </p>
                      <p className="text-xs text-outline font-medium mt-1">
                        {notifyInv.pharmacy.name_fr}
                      </p>
                    </div>
                    <p className="text-sm text-on-surface-variant mb-4">
                      Nous vous enverrons un e-mail dès que ce médicament sera
                      de nouveau disponible dans cette pharmacie.
                    </p>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-outline uppercase tracking-widest block">
                        E-mail
                      </label>
                      <input
                        type="email"
                        value={notifyEmail}
                        onChange={(e) => setNotifyEmail(e.target.value)}
                        placeholder="vous@exemple.com"
                        className="w-full bg-surface-container-highest border border-outline-variant/30 text-white font-bold rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-sky/50 focus:outline-none transition-all"
                      />
                    </div>
                    <div className="mt-8">
                      <button
                        type="button"
                        onClick={async () => {
                          const email = notifyEmail.trim();
                          if (!email || !selectedMed?.id) return;
                          setNSubmitting(true);
                          try {
                            const res = await createNotificationRequest({
                              medicationId: selectedMed.id,
                              pharmacyId: notifyInv.pharmacy_id,
                              email,
                            });
                            if (res.ok) {
                              setCitizenToast(
                                "Vous serez notifié par e-mail lorsque le produit sera disponible."
                              );
                              setNotifyInv(null);
                              setNotifyEmail("");
                            } else {
                              setCitizenToast(res.error ?? "Une erreur est survenue.");
                            }
                          } catch (e) {
                            console.error(e);
                            setCitizenToast("Une erreur est survenue.");
                          }
                          setNSubmitting(false);
                        }}
                        disabled={!notifyEmail.trim() || nSubmitting}
                        className="w-full px-6 py-3.5 rounded-xl font-bold text-sm bg-brand-sky text-slate-950 shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center disabled:opacity-50"
                      >
                        {nSubmitting ? "Enregistrement…" : "Confirmer"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Reservation Modal Overlay */}
            {reserveInv && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                <div className="bg-surface-container-low w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-outline-variant/20">
                  <div className="px-6 py-5 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-lowest/50">
                    <h3 className="text-lg font-bold text-white font-headline">Reserve Medication</h3>
                    <button onClick={() => { setReserveInv(null); setCitName(''); setCitPhone(''); }} className="p-2 bg-surface-container hover:bg-surface-container-high rounded-full text-outline hover:text-white transition-colors active:scale-95">
                      <span className="material-symbols-outlined text-[20px]">close</span>
                    </button>
                  </div>
                  <div className="p-6">
                    <div className="bg-surface-container p-4 rounded-2xl mb-6">
                      <p className="text-sm font-bold text-white">{selectedMed.name_fr}</p>
                      <p className="text-xs text-outline font-medium mt-1">at {reserveInv.pharmacy.name_fr}</p>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-outline uppercase tracking-widest block">Full Name</label>
                        <input 
                          type="text"
                          value={citName}
                          onChange={(e) => setCitName(e.target.value)}
                          placeholder="Your legal name"
                          className="w-full bg-surface-container-highest border border-outline-variant/30 text-white font-bold rounded-xl px-4 py-3 focus:ring-2 focus:ring-tertiary/50 focus:outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-outline uppercase tracking-widest block">Phone Number</label>
                        <input 
                          type="tel"
                          value={citPhone}
                          onChange={(e) => setCitPhone(e.target.value)}
                          placeholder="06 XX XX XX XX"
                          className="w-full bg-surface-container-highest border border-outline-variant/30 text-white font-bold rounded-xl px-4 py-3 focus:ring-2 focus:ring-tertiary/50 focus:outline-none transition-all"
                        />
                      </div>
                    </div>
                    <div className="mt-8">
                       <button 
                          onClick={async () => {
                            if(!citName || !citPhone) return;
                            setRSubmitting(true);
                            try {
                              await createReservation({
                                medicationId: selectedMed.id,
                                pharmacyId: reserveInv.pharmacy_id,
                                citizenName: citName,
                                citizenPhone: citPhone
                              });
                              setReserveInv(null);
                              setCitName('');
                              setCitPhone('');
                            } catch (e) {
                              console.error(e);
                            }
                            setRSubmitting(false);
                          }}
                          disabled={!citName || !citPhone || rSubmitting}
                          className="w-full px-6 py-3.5 rounded-xl font-bold text-sm bg-tertiary text-on-tertiary shadow-lg shadow-tertiary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center disabled:opacity-50"
                        >
                          {rSubmitting ? 'Confirming...' : 'Confirm Reservation'}
                       </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Map View Teaser */}
            {pharmaciesList.length > 0 && (
              <div className="relative h-48 rounded-3xl overflow-hidden shadow-2xl group mt-6">
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent z-10"></div>
                <img alt="Map view of Tangier" className="w-full h-full object-cover grayscale opacity-50 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwlFCezL3lMVkjEadHSH3db1ZhM8OfZ1GSTQBI78fZ8eWlRalp4XqE8WNApq74522YGgPjHwBJTu8Lkl7IoE-Wpsdr1QnCPuxNtGeX1tXrvc-Uv1cu7YoEseXkylQrN754CuyWgje6FGwja_I_klTQ3NGc3GjADXcK170HETXEkGbgm5Eu5vioQwjAXPxiGQ-VjFBZlHsNdNeuSok2b7bCciHZnV76PzNKGLXBnGAGUadVZ5QrLDIeWrWYicMLB9mf2wAWXCiN8XI"/>
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center">
                  <p className="text-primary font-bold mb-2">View more options on map</p>
                  <button className="bg-white text-surface px-6 py-2 rounded-full font-bold text-sm shadow-xl flex items-center gap-2 border-none">
                    <Map size={16} /> Explore Map
                  </button>
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Floating Action Button (FAB) */}
      <button className="fixed bottom-28 right-6 z-50 w-16 h-16 bg-primary-container text-on-primary-container rounded-2xl shadow-[0_20px_40px_rgba(37,99,235,0.4)] flex items-center justify-center active:scale-90 transition-transform border-none outline-none">
        <Map size={30} strokeWidth={2.5} />
      </button>

      {/* BottomNavBar Shell */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-[#0b1326]/90 backdrop-blur-2xl shadow-[0_-10px_30px_rgba(0,0,0,0.3)] border-t border-[#434655]/15 rounded-t-3xl md:max-w-2xl md:mx-auto md:left-1/2 md:-translate-x-1/2">
        <a className="flex flex-col items-center justify-center text-[#c3c6d7] px-4 py-2 hover:text-white transition-all active:scale-90 duration-150 relative" href="#">
          <Compass size={22} className="mb-1" />
          <span className="font-['Inter'] text-[11px] font-medium">Discover</span>
        </a>
        <a className="flex flex-col items-center justify-center text-[#b4c5ff] bg-[#222a3d] rounded-2xl px-4 py-2 hover:text-white transition-all active:scale-90 duration-150 relative" href="#">
          <Search size={22} strokeWidth={3} className="mb-1" />
          <span className="font-['Inter'] text-[11px] font-medium">Search</span>
        </a>
        <a className="flex flex-col items-center justify-center text-[#c3c6d7] px-4 py-2 hover:text-white transition-all active:scale-90 duration-150 relative" href="#">
          <Activity size={22} className="mb-1" />
          <span className="font-['Inter'] text-[11px] font-medium">Vitals</span>
        </a>
        <a className="flex flex-col items-center justify-center text-[#c3c6d7] px-4 py-2 hover:text-white transition-all active:scale-90 duration-150 relative" href="#">
          <User size={22} className="mb-1" />
          <span className="font-['Inter'] text-[11px] font-medium">Account</span>
        </a>
      </nav>
    </div>
  );
}
