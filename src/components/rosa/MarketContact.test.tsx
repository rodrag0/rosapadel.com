import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { siteCopy } from "@/lib/siteCopy";
import { marketPages } from "@/lib/markets";
import ContactCTA from "./ContactCTA";

vi.mock("./LanguageProvider", () => ({ useLanguage: () => ({ copy: siteCopy.en, language: "en" }) }));
vi.mock("sonner", () => ({ toast: { error: vi.fn() } }));
const confirmed = vi.fn();
const fill = () => {
  for (const [id, value] of Object.entries({ name: "Test Manager", email: "test@example.com", organization: "Test Club", city: "Test City", courts: "4" })) {
    fireEvent.change(document.getElementById(`contact-${id}`)!, { target: { value } });
  }
  fireEvent.click(screen.getByRole("checkbox"));
};
beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: "true" }) }));
  window.addEventListener("rosa:demo-confirmed", confirmed);
  confirmed.mockClear();
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); window.removeEventListener("rosa:demo-confirmed", confirmed); });

describe("localized demo enquiries", () => {
  it.each(marketPages)("confirms one enquiry with editable market and local language for $code", async market => {
    render(<ContactCTA market={market} />);
    expect(screen.queryByRole("tab", { name: /recommendation/ })).not.toBeInTheDocument();
    expect(screen.getByLabelText(market.form.market)).toHaveValue(market.code);
    fill();
    fireEvent.change(screen.getByLabelText(market.form.market), { target: { value: "DE" } });
    const form = document.querySelector("form")!;
    fireEvent.submit(form);
    fireEvent.submit(form);
    await screen.findByText(market.form.successTitle);
    expect(fetch).toHaveBeenCalledTimes(1);
    const payload = JSON.parse(vi.mocked(fetch).mock.calls[0][1]!.body as string);
    expect(payload).toMatchObject({ requestType: "demo", market: "DE", locale: market.locale, city: "Test City", courts: 4, _replyto: "test@example.com", _subject: "rosa Demo Request" });
    expect(payload.submissionId).toBeTruthy();
    expect(confirmed).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("status")).toHaveFocus();
    expect((confirmed.mock.calls[0][0] as CustomEvent).detail).not.toHaveProperty("email");
    expect((confirmed.mock.calls[0][0] as CustomEvent).detail.submissionId).toBe(payload.submissionId);
  });

  it("keeps validation local, requires consent, and rejects invalid court counts", () => {
    const market = marketPages[0];
    render(<ContactCTA market={market} />);
    expect(screen.getByRole("button", { name: market.form.submit })).toBeDisabled();
    fill();
    fireEvent.change(screen.getByLabelText(market.form.city), { target: { value: "   " } });
    fireEvent.submit(document.querySelector("form")!);
    expect(screen.getByRole("alert")).toHaveTextContent(market.form.required);
    expect(screen.getByLabelText(market.form.city)).toHaveFocus();
    fireEvent.change(screen.getByLabelText(market.form.city), { target: { value: "Puebla" } });
    fireEvent.change(document.getElementById("contact-courts")!, { target: { value: "1.5" } });
    fireEvent.submit(document.querySelector("form")!);
    expect(screen.getByRole("alert")).toHaveTextContent(market.form.courtsError);
    expect(fetch).not.toHaveBeenCalled();
    expect(confirmed).not.toHaveBeenCalled();
  });

  it.each([null, { success: false }])("retains the request and emits no success for %s", async result => {
    const market = marketPages[0];
    vi.mocked(fetch).mockResolvedValue({ ok: true, json: async () => result } as Response);
    render(<ContactCTA market={market} />);
    fill();
    fireEvent.submit(document.querySelector("form")!);
    await waitFor(() => expect(screen.getByRole("button", { name: market.form.submit })).toBeEnabled());
    expect(document.getElementById("contact-city")).toHaveValue("Test City");
    expect(confirmed).not.toHaveBeenCalled();
    vi.mocked(fetch).mockResolvedValue({ ok: true, json: async () => ({ success: true }) } as Response);
    fireEvent.submit(document.querySelector("form")!);
    await screen.findByText(market.form.successTitle);
    expect(confirmed).toHaveBeenCalledTimes(1);
    const calls = vi.mocked(fetch).mock.calls;
    expect(JSON.parse(calls[0][1]!.body as string).submissionId).toBe(JSON.parse(calls[1][1]!.body as string).submissionId);
  });
});
