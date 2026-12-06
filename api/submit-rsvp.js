function formatSupabaseUrl(url) {
  if (!url) return "";
  let clean = url.trim().replace(/\/$/, "");
  if (clean.includes("supabase.com/dashboard/project/")) {
    const projectId = clean.split("/project/")[1]?.split("/")[0];
    if (projectId) return `https://${projectId}.supabase.co`;
  }
  return clean;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ message: "Invalid JSON" });
    }
  }

  const { name, attendance, pax, side, slug, message, timestamp } = body || {};
  if (!name || !message) {
    return res.status(400).json({ message: "Nama dan ucapan wajib diisi" });
  }

  const rawUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

  if (!rawUrl || !supabaseKey) {
    return res.status(500).json({
      success: false,
      message: "Konfigurasi Supabase belum tersedia di server.",
    });
  }

  const supabaseUrl = formatSupabaseUrl(rawUrl);
  const attendanceLabel =
    attendance === "hadir"
      ? "Hadir"
      : attendance === "tidak_hadir"
        ? "Tidak Hadir"
        : attendance || "Hadir";

  const baseRecord = {
    name: name.trim().slice(0, 60),
    attendance: attendanceLabel,
    message: message.trim().slice(0, 500),
    created_at: timestamp || new Date().toISOString(),
  };

  const fullRecord = {
    ...baseRecord,
    pax: Number.isFinite(Number(pax)) ? Number(pax) : 1,
    side: side ? String(side).slice(0, 20) : null,
  };

  try {
    // Cek duplikat (nama + pesan sama persis) sebelum insert agar tidak spam ke Supabase & Sheets
    const dupCheckUrl = `${supabaseUrl}/rest/v1/rsvps?select=id,name,attendance,message,created_at&name=eq.${encodeURIComponent(baseRecord.name)}&message=eq.${encodeURIComponent(baseRecord.message)}&limit=1`;
    const dupRes = await fetch(dupCheckUrl, {
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
      },
    });
    if (dupRes.ok) {
      const existing = await dupRes.json();
      if (Array.isArray(existing) && existing.length > 0) {
        return res.status(200).json({
          success: true,
          duplicate: true,
          message: "Ucapan Anda sudah tercatat. Terima kasih!",
          rsvp: existing[0],
        });
      }
    }

    let response = await fetch(`${supabaseUrl}/rest/v1/rsvps`, {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify(fullRecord),
    });

    // Fallback aman jika kolom pax / side belum ditambahkan di skema tabel Supabase
    if (!response.ok) {
      const errBody = await response.text();
      if (
        response.status === 400 &&
        (errBody.includes("pax") ||
          errBody.includes("side") ||
          errBody.includes("column"))
      ) {
        response = await fetch(`${supabaseUrl}/rest/v1/rsvps`, {
          method: "POST",
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            "Content-Type": "application/json",
            Prefer: "return=representation",
          },
          body: JSON.stringify(baseRecord),
        });
      } else {
        console.warn("[RSVP Supabase Error]:", response.status, errBody);
        return res.status(502).json({
          success: false,
          message: "Gagal menyimpan ucapan ke database.",
        });
      }
    }

    if (!response.ok) {
      const errBody = await response.text();
      console.warn("[RSVP Supabase Error]:", response.status, errBody);
      return res.status(502).json({
        success: false,
        message: "Gagal menyimpan ucapan ke database.",
      });
    }

    const saved = await response.json();

    // Tujuan 2: Kirim ke Google Sheets Webhook dari server (bebas CORS & adblocker browser)
    const rawWebhookUrl =
      process.env.GOOGLE_SHEETS_WEBHOOK_URL ||
      process.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL;
    const sheetsWebhookUrl = rawWebhookUrl
      ? rawWebhookUrl.trim().replace(/^["']|["']$/g, "")
      : "";
    let sheetSynced = false;
    let sheetStatus = null;
    let sheetError = null;
    if (sheetsWebhookUrl) {
      try {
        const sheetRes = await fetch(sheetsWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          redirect: "follow",
          body: JSON.stringify({
            timestamp: baseRecord.created_at,
            slug: slug || "",
            side: fullRecord.side || "",
            name: baseRecord.name,
            attendance: attendanceLabel,
            pax: fullRecord.pax,
            message: baseRecord.message,
          }),
        });
        sheetStatus = sheetRes.status;
        sheetSynced = sheetRes.ok;
        console.log("[RSVP Google Sheets]:", sheetRes.status);
      } catch (sheetErr) {
        sheetError = sheetErr?.message || String(sheetErr);
        console.warn("[RSVP Google Sheets Error]:", sheetError);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Terima kasih atas doa dan konfirmasinya!",
      sheetSynced,
      sheetStatus,
      sheetError,
      hasSheetEnv: Boolean(sheetsWebhookUrl),
      rsvp: Array.isArray(saved) && saved[0] ? saved[0] : fullRecord,
    });
  } catch (err) {
    console.warn("[RSVP Supabase Error]:", err);
    return res.status(500).json({
      success: false,
      message: "Terjadi kesalahan saat menyimpan ucapan.",
    });
  }
}
