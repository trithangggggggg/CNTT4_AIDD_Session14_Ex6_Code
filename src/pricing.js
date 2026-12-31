// Tính tiền đơn giặt và dòng hóa đơn in ở quầy.
// Viết từ 2024, sửa nhiều lần theo bảng giá dán ở quầy. Chưa có test.
// order = { service, kg, item_count, rush, member }
const { vnd } = require('./utils/money');

const KG_SERVICES = {
  wash_dry: { label: 'Giặt sấy', minKg: 3, unitPrice: 15000, rushRate: 50 },
  wash_iron: { label: 'Giặt ủi', minKg: 3, unitPrice: 25000, rushRate: 50 },
  iron: { label: 'Ủi', minKg: 2, unitPrice: 12000, rushRate: 30 },
};

const DRY_CLEAN_SERVICE = { label: 'Giặt khô', unitPrice: 60000, rushRate: 50 };

function normalizeBillableKg(kg, minKg) {
  let billableKg = kg;
  if (billableKg < minKg) billableKg = minKg;
  return Math.ceil(billableKg * 2) / 2;
}

function applyDiscountsAndRounding(subtotal, quantity, member, rush, rushRate) {
  let total = subtotal;
  if (member && quantity > 5) total = total - total * 10 / 100;
  if (rush) total = total + total * rushRate / 100;
  return Math.round(total / 1000) * 1000;
}

function calculatePrice(order) {
  const kgService = KG_SERVICES[order.service];
  if (kgService) {
    const billableKg = normalizeBillableKg(order.kg, kgService.minKg);
    return applyDiscountsAndRounding(
      billableKg * kgService.unitPrice,
      billableKg,
      order.member,
      order.rush,
      kgService.rushRate
    );
  }
  if (order.service === 'dry_clean') {
    const itemCount = order.item_count || 0;
    return applyDiscountsAndRounding(
      itemCount * DRY_CLEAN_SERVICE.unitPrice,
      itemCount,
      order.member,
      order.rush,
      DRY_CLEAN_SERVICE.rushRate
    );
  }
  return -1;
}

function formatInvoiceModifiers(quantity, member, rush, rushRate) {
  let modifiers = '';
  if (member && quantity > 5) modifiers += ', thành viên -10%';
  if (rush) modifiers += `, gấp +${rushRate}%`;
  return modifiers;
}

function invoiceLine(order) {
  const kgService = KG_SERVICES[order.service];
  if (kgService) {
    const billableKg = normalizeBillableKg(order.kg, kgService.minKg);
    const kgText = String(billableKg).replace('.', ',');
    const modifiers = formatInvoiceModifiers(billableKg, order.member, order.rush, kgService.rushRate);
    return `${kgService.label} ${kgText} kg x ${vnd(kgService.unitPrice)}${modifiers} = ${vnd(calculatePrice(order))}`;
  }
  if (order.service === 'dry_clean') {
    const itemCount = order.item_count || 0;
    const modifiers = formatInvoiceModifiers(itemCount, order.member, order.rush, DRY_CLEAN_SERVICE.rushRate);
    return `${DRY_CLEAN_SERVICE.label} ${itemCount} món x ${vnd(DRY_CLEAN_SERVICE.unitPrice)}${modifiers} = ${vnd(calculatePrice(order))}`;
  }
  return 'Dịch vụ không rõ: ' + order.service;
}

module.exports = { calculatePrice, invoiceLine };
