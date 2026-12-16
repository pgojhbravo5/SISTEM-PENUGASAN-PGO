// Panel Super Admin PGO. Muat selepas skrip utama index.html.
(() => {
    const style = document.createElement('style');
    style.textContent = `#superAdminPanel{display:none;max-width:1100px;margin:20px auto;padding:16px}#superAdminPanel .adrow{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}#superAdminPanel button{width:auto}#superAdminPanel .adgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}#superAdminPanel .aditem{padding:14px;border:1px solid var(--bd);border-radius:14px;background:var(--field)}#superAdminPanel .aditem small{display:block;color:var(--mut)}#superAdminPanel .adlist{max-height:420px;overflow:auto}#superAdminPanel .adlist>div{padding:9px 4px;border-bottom:1px solid var(--ln)}`;
    document.head.appendChild(style);
    const el = document.createElement('main');
    el.id = 'superAdminPanel';
    el.innerHTML = `<div class="card"><div class="adrow"><div><h1>Panel Super Admin</h1><p class="mut">Sistem Syif PGO Johor · Akaun pentadbir berasingan</p></div><button type="button" id="adminKeluar">Log keluar</button></div></div><div class="adgrid"><div class="card"><h2>Pengurusan anggota</h2><div id="adminBilangan" class="big">—</div><p class="mut">Senarai anggota aktif dan tidak aktif (baca sahaja)</p></div><div class="card"><h2>Kawalan akses</h2><p>Peranan Super Admin disahkan melalui Supabase.</p><p class="mut">Pengurusan kata laluan dan pendaftaran akaun dibuat melalui Supabase Dashboard.</p></div><div class="card"><h2>Kalendar bersama</h2><p>Super Admin boleh mengurus nota kalendar mengikut polisi RLS.</p><p class="mut">Antara muka pengurusan nota khusus boleh ditambah pada fasa seterusnya.</p></div></div><div class="card"><div class="adrow"><h2>Senarai anggota</h2><button type="button" id="adminMuat">Muat semula</button></div><div id="adminSenarai" class="adlist">Memuatkan...</div></div>`;
    document.body.appendChild(el);
    const escapeHtml = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    async function muatAnggota() {
      const list = document.getElementById('adminSenarai');
      list.textContent = 'Memuatkan...';
      const {data,error} = await db.rpc('admin_senarai_anggota');
      if(error){list.textContent='Gagal memuatkan: '+error.message;return;}
      const arr = Array.isArray(data) ? data : [];
      document.getElementById('adminBilangan').textContent = arr.length;
      list.innerHTML = arr.length ? arr.map(a=>`<div><strong>${escapeHtml(a.kod)}</strong> · ${escapeHtml(a.nama)} <small>Syif ${escapeHtml(a.kumpulan || '-')} · ${a.aktif ? 'Aktif' : 'Tidak aktif'}</small></div>`).join('') : 'Tiada rekod anggota.';
    }
    document.getElementById('adminMuat').onclick = muatAnggota;
    document.getElementById('adminKeluar').onclick = async () => {await db.auth.signOut();location.reload();};
    window.mulaPanelSuperAdmin = async () => {
      document.getElementById('login').style.display='none';
      document.getElementById('app').style.display='none';
      const bomba=document.getElementById('bomba');if(bomba)bomba.style.display='none';
      el.style.display='block';
      await muatAnggota();
    };
  })();
  