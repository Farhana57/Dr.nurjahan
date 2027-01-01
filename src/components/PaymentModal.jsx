export default function PaymentModal({ open, onClose, method }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-lg">
        <h3 className="text-base font-bold text-slate-900">Confirm {method} Payment</h3>
        <p className="mt-2 text-xs text-slate-600">Serial booking verification for Dr. Nurjahan Mukti.</p>
        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full rounded-lg bg-[#1b439b] py-2 text-xs font-semibold text-white"
        >
          Close
        </button>
      </div>
    </div>
  )
}
