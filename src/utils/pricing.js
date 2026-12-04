// Чистая функция расчёта: её можно использовать в интерфейсе и покрывать тестами.
export function calculateEstimate(values, config) {
  const service = config.services.find((item) => item.id === values.serviceId) || config.services[0];
  const calculator = config.calculator;
  const propertyFactor = calculator.propertyFactors[values.property] || 1;
  const frequency = calculator.frequencies.find((item) => item.value === values.frequency);
  const discountRate = frequency?.discount || 0;

  const base = (
    service.calculatorBase
    + values.area * calculator.area.rate
    + values.rooms * calculator.rooms.rate
    + values.bathrooms * calculator.bathrooms.rate
  ) * propertyFactor;

  const extrasTotal = config.extras
    .filter((extra) => values.extras.includes(extra.id))
    .reduce((sum, extra) => sum + extra.price, 0);

  const subtotal = base + extrasTotal;
  const discount = subtotal * discountRate;
  const afterDiscount = subtotal - discount;
  const urgentCharge = values.urgency === 'urgent'
    ? afterDiscount * (calculator.urgentMultiplier - 1)
    : 0;
  const total = Math.max(0, afterDiscount + urgentCharge);
  const range = calculator.estimateRange;
  const workHours = Math.max(
    calculator.minimumHours,
    values.area * calculator.hoursPerSquareMeter + values.rooms * calculator.hoursPerRoom,
  );

  return {
    ...values,
    serviceName: service.name,
    base,
    extrasTotal,
    discount,
    urgentCharge,
    total,
    low: total * (1 - range),
    high: total * (1 + range),
    workHours,
  };
}
