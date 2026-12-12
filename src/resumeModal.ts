export function openResumeModal(): void {
    const existing = document.getElementById('resume-modal');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'resume-modal';
    overlay.className =
        'fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm print:static print:bg-white print:p-0';

    overlay.innerHTML = `
    <div class="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl print:max-h-none print:overflow-visible print:rounded-none print:shadow-none">
      <div class="flex items-center justify-between border-b border-slate-100 px-6 py-5 print:hidden">
        <div>
          <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary">Serviço Gratuito • Folha Serrana TV</p>
          <h3 class="mt-0.5 font-display text-lg font-extrabold text-brand-ink">Gerador de Currículo Profissional</h3>
        </div>
        <button id="close-resume-modal" class="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-brand-forest hover:bg-brand-light transition cursor-pointer" aria-label="Fechar">✕</button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 print:block print:p-0">
        <form id="resume-form" class="space-y-3.5 print:hidden">
          <div>
            <label class="block text-xs font-semibold text-brand-muted mb-1">Nome completo</label>
            <input name="name" type="text" placeholder="Ex: Maria da Silva" class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-primary" />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-brand-muted mb-1">WhatsApp / Telefone</label>
              <input name="phone" type="text" placeholder="(88) 9 9999-9999" class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-primary" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-brand-muted mb-1">Cidade</label>
              <input name="city" type="text" value="Iracema - CE" class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-primary" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold text-brand-muted mb-1">E-mail (opcional)</label>
            <input name="email" type="email" placeholder="seuemail@email.com" class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-primary" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-brand-muted mb-1">Objetivo profissional</label>
            <input name="objective" type="text" placeholder="Ex: Atendimento ao público, vendas ou administrativo" class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-primary" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-brand-muted mb-1">Escolaridade</label>
            <input name="education" type="text" placeholder="Ex: Ensino Médio Completo" class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-primary" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-brand-muted mb-1">Experiências profissionais</label>
            <textarea name="experience" rows="3" placeholder="Ex: Atendente na Loja X (2023-2025) - vendas e caixa" class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-primary"></textarea>
          </div>
          <div>
            <label class="block text-xs font-semibold text-brand-muted mb-1">Cursos e Habilidades</label>
            <textarea name="skills" rows="2" placeholder="Ex: Informática básica, boa comunicação, CNH AB" class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-primary"></textarea>
          </div>

          <div class="flex flex-wrap gap-2.5 pt-2">
            <button type="button" id="print-resume-btn" class="rounded-full bg-brand-night px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-forest transition cursor-pointer">
              Salvar PDF / Imprimir
            </button>
            <a id="wa-resume-btn" href="#" target="_blank" rel="noopener" class="rounded-full bg-brand-primary px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-forest transition">
              Enviar no WhatsApp
            </a>
          </div>
        </form>

        <div id="resume-preview" class="rounded-2xl border border-brand-primary/15 bg-brand-soft p-6 text-brand-ink print:border-0 print:bg-white print:p-8">
          <div class="border-b-2 border-brand-primary pb-3">
            <h4 id="pv-name" class="font-display text-2xl font-extrabold text-brand-ink">Seu Nome Completo</h4>
            <p id="pv-contact" class="mt-1 text-xs text-brand-muted">Iracema - CE • (88) 9 9999-9999</p>
          </div>
          <div class="mt-5 space-y-4 text-sm">
            <div>
              <h5 class="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-primary">Objetivo</h5>
              <p id="pv-objective" class="mt-1 text-brand-ink/85">Atuar com responsabilidade e dedicação no comércio ou serviços da região.</p>
            </div>
            <div>
              <h5 class="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-primary">Escolaridade</h5>
              <p id="pv-education" class="mt-1 text-brand-ink/85">Ensino Médio Completo</p>
            </div>
            <div>
              <h5 class="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-primary">Experiência Profissional</h5>
              <p id="pv-experience" class="mt-1 whitespace-pre-line text-brand-ink/85">Preencha suas experiências ao lado para atualizar automaticamente.</p>
            </div>
            <div>
              <h5 class="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-primary">Cursos e Habilidades</h5>
              <p id="pv-skills" class="mt-1 whitespace-pre-line text-brand-ink/85">Boa comunicação, trabalho em equipe e disponibilidade imediata.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

    document.body.appendChild(overlay);

    const form = overlay.querySelector<HTMLFormElement>('#resume-form');
    const waBtn = overlay.querySelector<HTMLAnchorElement>('#wa-resume-btn');

    const updatePreview = () => {
        if (!form) return;
        const data = new FormData(form);
        const name = String(data.get('name') || '').trim() || 'Seu Nome Completo';
        const phone = String(data.get('phone') || '').trim() || '(88) 9 9999-9999';
        const city = String(data.get('city') || '').trim() || 'Iracema - CE';
        const email = String(data.get('email') || '').trim();
        const objective = String(data.get('objective') || '').trim() || 'Atuar com dedicação na vaga disponível.';
        const education = String(data.get('education') || '').trim() || 'Ensino Médio Completo';
        const experience = String(data.get('experience') || '').trim() || 'Em busca de nova oportunidade profissional.';
        const skills = String(data.get('skills') || '').trim() || 'Boa comunicação, proatividade e trabalho em equipe.';

        const contactLine = [city, phone, email].filter(Boolean).join(' • ');
        overlay.querySelector('#pv-name')!.textContent = name;
        overlay.querySelector('#pv-contact')!.textContent = contactLine;
        overlay.querySelector('#pv-objective')!.textContent = objective;
        overlay.querySelector('#pv-education')!.textContent = education;
        overlay.querySelector('#pv-experience')!.textContent = experience;
        overlay.querySelector('#pv-skills')!.textContent = skills;

        const waText = `*CURRÍCULO — ${name}*\n${contactLine}\n\n*Objetivo:* ${objective}\n*Escolaridade:* ${education}\n*Experiência:* ${experience}\n*Cursos/Habilidades:* ${skills}\n\n_Gerado gratuitamente no portal Folha Serrana TV_`;
        if (waBtn) waBtn.href = `https://wa.me/?text=${encodeURIComponent(waText)}`;
    };

    form?.addEventListener('input', updatePreview);
    updatePreview();

    overlay.querySelector('#print-resume-btn')?.addEventListener('click', () => window.print());
    overlay.querySelector('#close-resume-modal')?.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.remove();
    });
}