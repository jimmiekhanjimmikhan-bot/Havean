/* Haven Realty floating WhatsApp contact — shared by every page. */
(()=> {
  const phone="92304791349".replace("92304791349","923047391349");
  const style=document.createElement("style");
  style.textContent=`
  #haven-whatsapp{position:fixed;right:22px;bottom:22px;z-index:99999;display:flex;align-items:center;gap:10px;padding:13px 18px;border-radius:999px;background:#25D366;color:#073b20;text-decoration:none;font:700 14px/1.2 Arial,sans-serif;box-shadow:0 8px 26px #0003;transition:transform .2s,box-shadow .2s}
  #haven-whatsapp:hover{transform:translateY(-3px);box-shadow:0 12px 30px #0004}
  #haven-whatsapp svg{width:22px;height:22px;fill:currentColor;flex:none}
  @media(max-width:520px){#haven-whatsapp{right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));padding:13px;border-radius:50%;width:54px;height:54px;justify-content:center}#haven-whatsapp span{display:none}}
  @media(prefers-reduced-motion:reduce){#haven-whatsapp{transition:none}}
  `;
  document.head.appendChild(style);
  const link=document.createElement("a");
  link.id="haven-whatsapp";
  link.href="https://wa.me/"+phone+"?text="+encodeURIComponent("Hello Haven Realty, I would like to know more about your properties and services.");
  link.target="_blank";link.rel="noopener noreferrer";link.setAttribute("aria-label","Chat with Haven Realty on WhatsApp");
  link.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 .8A15 15 0 0 0 3.1 23.5L1 31l7.7-2A15.2 15.2 0 1 0 16 .8zm0 27.5a12.4 12.4 0 0 1-6.3-1.7l-.5-.3-4.6 1.2 1.2-4.5-.3-.5A12.4 12.4 0 1 1 16 28.3zm6.8-9.3c-.4-.2-2.2-1.1-2.6-1.2-.4-.1-.6-.2-.9.2-.3.4-1 1.2-1.2 1.5-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6.1-.2.1-.5 0-.7-.1-.2-.9-2.1-1.3-2.9-.3-.7-.7-.6-.9-.6h-.8c-.3 0-.7.1-1.1.5-.4.4-1.4 1.3-1.4 3.2s1.4 3.7 1.6 4c.2.3 2.8 4.3 6.8 6 .9.4 1.6.6 2.1.7.9.3 1.8.2 2.4.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.7.2-1.8-.1-.2-.4-.3-.8-.5z"/></svg><span>WhatsApp us</span>';
  document.body.appendChild(link);
})();