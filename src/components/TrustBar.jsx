export default function TrustBar() {
  const items = [
    { value: '10,000+', label: 'Patients treated' },
    { value: '16 yrs', label: 'serving Gachibowli' },
    { value: 'X-Ray & Pharmacy', label: 'on site, no referrals needed' },
    { value: 'Every day', label: 'including Sundays & holidays' },
  ]
  return (
    <div className="trustbar">
      <div className="wrap trust-row">
        {items.map((item) => (
          <div className="trust-item" key={item.label}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
