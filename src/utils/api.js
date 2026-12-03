export const submitRSVP = async (data) => {
  try {
    const res = await fetch("/api/submit-rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      throw new Error("Respons server bukan JSON (routing API bermasalah)");
    }
    const result = await res.json();
    if (!res.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Gagal menyimpan ucapan ke server.",
      };
    }
    return result;
  } catch (err) {
    console.warn("Gagal mengirim RSVP:", err);
    return {
      success: false,
      message: "Gagal terhubung ke server. Mohon coba lagi.",
    };
  }
};

export const getRSVPs = async () => {
  try {
    const res = await fetch("/api/get-rsvps", { cache: "no-store" });
    const contentType = res.headers.get("content-type") || "";
    if (!res.ok || !contentType.includes("application/json")) return [];
    const data = await res.json();
    return data?.rsvps || [];
  } catch {
    return [];
  }
};
