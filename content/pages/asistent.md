---
title: Asistent AI
slug: /asistent
sections:
  - type: GenericSection
    title:
      text: Asistent AI despre Fukushima
      color: text-dark
      type: TitleBlock
    subtitle: Pune întrebări și primește răspunsuri detaliate
    text: >
      Folosește asistentul nostru AI pentru a afla mai multe despre dezastrul 
      de la Fukushima. Poți întreba despre cauze, consecințe, tehnologie nucleară, 
      măsuri de siguranță și multe altele.
    badge:
      label: Inteligență Artificială
      color: text-primary
      type: Badge
    elementId: ''
    colors: bg-light-fg-dark
    styles:
      self:
        alignItems: center
        padding:
          - pt-16
          - pl-16
          - pb-8
          - pr-16
  - type: GenericSection
    title:
      text: Chatbot Interactiv
      color: text-dark
      type: TitleBlock
    subtitle: ''
    text: >
      <div id="ai-chat-container" style="max-width: 800px; margin: 0 auto; background: white; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); overflow: hidden;">
        <div id="chat-messages" style="height: 500px; overflow-y: auto; padding: 20px; background: #f8f9fa;">
          <div style="background: #e3f2fd; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
            <strong>Asistent AI:</strong> Bună! Sunt aici să te ajut să înveți despre dezastrul de la Fukushima Daiichi din 2011. Poți să mă întrebi orice despre eveniment, cauzele sale, consecințe, tehnologia nucleară sau lecțiile învățate. Ce te interesează?
          </div>
        </div>
        <form id="chat-form" style="padding: 15px; background: white; border-top: 1px solid #ddd; display: flex; gap: 10px;">
          <input type="text" id="user-message" placeholder="Scrie întrebarea ta aici..." style="flex: 1; padding: 12px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" required />
          <button type="submit" style="padding: 12px 24px; background: #1976d2; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600;">Trimite</button>
        </form>
      </div>
      
      <script>
        const chatForm = document.getElementById('chat-form');
        const chatMessages = document.getElementById('chat-messages');
        const userMessageInput = document.getElementById('user-message');
        
        chatForm.addEventListener('submit', async (e) => {
          e.preventDefault();
          
          const userMessage = userMessageInput.value.trim();
          if (!userMessage) return;
          
          const userDiv = document.createElement('div');
          userDiv.style.cssText = 'background: #fff; padding: 15px; border-radius: 8px; margin-bottom: 15px; border: 1px solid #ddd; text-align: right;';
          userDiv.innerHTML = '<strong>Tu:</strong> ' + userMessage;
          chatMessages.appendChild(userDiv);
          
          userMessageInput.value = '';
          chatMessages.scrollTop = chatMessages.scrollHeight;
          
          const loadingDiv = document.createElement('div');
          loadingDiv.id = 'loading';
          loadingDiv.style.cssText = 'background: #e3f2fd; padding: 15px; border-radius: 8px; margin-bottom: 15px;';
          loadingDiv.innerHTML = '<strong>Asistent AI:</strong> <em>Gândesc...</em>';
          chatMessages.appendChild(loadingDiv);
          chatMessages.scrollTop = chatMessages.scrollHeight;
          
          try {
            const response = await fetch('/.netlify/functions/ai-assistant', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ message: userMessage })
            });
            
            const data = await response.json();
            
            loadingDiv.remove();
            
            const assistantDiv = document.createElement('div');
            assistantDiv.style.cssText = 'background: #e3f2fd; padding: 15px; border-radius: 8px; margin-bottom: 15px;';
            assistantDiv.innerHTML = '<strong>Asistent AI:</strong> ' + data.response;
            chatMessages.appendChild(assistantDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
          } catch (error) {
            loadingDiv.remove();
            const errorDiv = document.createElement('div');
            errorDiv.style.cssText = 'background: #ffebee; padding: 15px; border-radius: 8px; margin-bottom: 15px; color: #c62828;';
            errorDiv.innerHTML = '<strong>Eroare:</strong> Nu am putut procesa cererea. Te rog încearcă din nou.';
            chatMessages.appendChild(errorDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
          }
        });
      </script>
    colors: bg-light-fg-dark
    styles:
      self:
        padding:
          - pt-8
          - pl-16
          - pb-16
          - pr-16
  - type: FeaturedItemsSection
    title:
      text: Exemple de Întrebări
      color: text-dark
      type: TitleBlock
    subtitle: Idei pentru a începe conversația
    items:
      - type: FeaturedItem
        title: Despre Eveniment
        text: >-
          "Care a fost cauza principală a dezastrului?", 
          "Câte reactoare au fost afectate?",
          "Când s-a produs cutremurul?"
        colors: bg-neutralAlt-fg-dark
        styles:
          self:
            padding:
              - pt-8
              - pl-8
              - pb-8
              - pr-8
            borderRadius: large
      - type: FeaturedItem
        title: Despre Consecințe
        text: >-
          "Câte persoane au fost evacuate?",
          "Care a fost impactul asupra mediului?",
          "Cum a afectat industria nucleară?"
        colors: bg-neutralAlt-fg-dark
        styles:
          self:
            padding:
              - pt-8
              - pl-8
              - pb-8
              - pr-8
            borderRadius: large
      - type: FeaturedItem
        title: Despre Tehnologie
        text: >-
          "Ce este un reactor nuclear?",
          "Cum funcționează sistemele de siguranță?",
          "Ce înseamnă topire nucleară?"
        colors: bg-neutralAlt-fg-dark
        styles:
          self:
            padding:
              - pt-8
              - pl-8
              - pb-8
              - pr-8
            borderRadius: large
    variant: three-col-grid
    colors: bg-neutral-fg-dark
    styles:
      self:
        padding:
          - pt-16
          - pl-16
          - pb-16
          - pr-16
seo:
  metaTitle: Asistent AI - Întrebări despre Fukushima
  metaDescription: Pune întrebări asistentului AI despre dezastrul de la Fukushima și primește răspunsuri detaliate și educaționale.
  type: Seo
type: PageLayout
---
