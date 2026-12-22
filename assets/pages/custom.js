/* Page logic for custom.html */
(function () {
  const blank = () => ({ itemType: "", l: "", w: "", h: "", qty: "", finish: "Not sure yet", notes: "", name: "", phone: "" });
  document.addEventListener("alpine:init", () => {
    Alpine.data("quote", () => ({
      f: Object.assign(blank(), KK.load("kk_quote_draft", {})),
      err: {}, busy: false, saveErr: "", done: false, ref: "", msg: "", copied: false,
      types: [
        "Custom-size Corrugated Mailer Box",
        "Water-Resistant Paper Mailer Bag (custom size/print)",
        "FSC Paperboard Folding Carton (custom dieline)",
        "Custom Printed Kraft Paper Tape",
        "Bulk Packing Accessories Wholesale Quote"
      ],
      finishes: [
        "Not sure yet",
        "Plain natural brown kraft",
        "1–2 colour water-based logo print on kraft",
        "Full-color CMYK + water-based matte varnish (FSC carton)",
        "Full-color CMYK + water-based satin gloss varnish (FSC carton)",
        "Plant-wax / aqueous water-resistant barrier"
      ],
      init() {
        this.$watch("f", (v) => KK.save("kk_quote_draft", v), { deep: true });
      },
      validate() {
        const e = {};
        if (!this.f.itemType) e.itemType = "Choose an item type.";
        if (!(parseInt(this.f.qty, 10) > 0)) e.qty = "Enter a quantity.";
        if (!this.f.name.trim()) e.name = "Enter your name.";
        const d = KK.digits(this.f.phone);
        if (!/^(60|0)1\d{7,9}$/.test(d)) e.phone = "Enter a Malaysian mobile number, e.g. 012-345 6789.";
        this.err = e;
        return !Object.keys(e).length;
      },
      get dims() { const { l, w, h } = this.f; return [l, w, h].filter((x) => String(x).trim() !== "").join(" × ") + (l || w ? " mm" : ""); },
      async submit() {
        if (!this.validate()) return;
        this.busy = true; this.saveErr = "";
        const ref = KK.refNo("INQ");
        const notes = [this.f.finish !== "Not sure yet" ? "Finish: " + this.f.finish : "", this.f.notes.trim()].filter(Boolean).join(" · ") || "—";
        try {
          await KK.db.saveInquiry({
            inquiry_number: ref, customer_name: this.f.name.trim(), customer_phone: KK.digits(this.f.phone),
            item_type: this.f.itemType, dimensions_mm: this.dims || null,
            estimated_qty: parseInt(this.f.qty, 10), branding_notes: notes
          });
        } catch (e) { this.busy = false; this.saveErr = "We couldn't save your request. Please try again, or WhatsApp us directly."; return; }
        this.ref = ref; KK.lastRef = ref;
        this.msg = `Hi! Custom packaging enquiry (Ref: ${ref}):\n` +
          `- Item: ${this.f.itemType}\n- Dimensions: ${this.dims || "to discuss"}\n` +
          `- Qty: ${parseInt(this.f.qty, 10)} pcs\n- Finish / Notes: ${notes}\n- Name: ${this.f.name.trim()}`;
        this.done = true; this.busy = false;
        KK.save("kk_quote_draft", {});
        try { window.open(KK.waLink(this.msg), "_blank", "noopener"); } catch (e) {}
        this.$nextTick(() => window.scrollTo({ top: 0, behavior: "smooth" }));
      },
      async copy() { try { await navigator.clipboard.writeText(this.msg); this.copied = true; setTimeout(() => (this.copied = false), 1800); } catch (e) {} },
      reset() { this.f = blank(); this.done = false; this.err = {}; }
    }));
  });
})();
