// Tính tiền đơn giặt và dòng hóa đơn in ở quầy.
// Viết từ 2024, sửa nhiều lần theo bảng giá dán ở quầy. Chưa có test.
// order = { service, kg, item_count, rush, member }
const { vnd } = require('./utils/money');

const KG_SERVICES = {
  wash_dry: { label: 'Giặt sấy', minKg: 3, unitPrice: 15000, rushRate: 50 },
  wash_iron: { label: 'Giặt ủi', minKg: 3, unitPrice: 25000, rushRate: 50 },
  iron: { label: 'Ủi', minKg: 2, unitPrice: 12000, rushRate: 30 },
};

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
    return applyDiscountsAndRounding(itemCount * 60000, itemCount, order.member, order.rush, 50);
  }
  return -1;
}

function invoiceLine(order) {
  let line = '';
  let billableKg = order.kg;
  if (order.service === 'wash_dry') {
    if (billableKg < 3) billableKg = 3;
    billableKg = Math.ceil(billableKg * 2) / 2;
    line = 'Giặt sấy ' + String(billableKg).replace('.', ',') + ' kg x ' + vnd(15000);
    if (order.member && billableKg > 5) line = line + ', thành viên -10%';
    if (order.rush) line = line + ', gấp +50%';
    line = line + ' = ' + vnd(calculatePrice(order));
    return line;
  }
  if (order.service === 'wash_iron') {
    if (billableKg < 3) billableKg = 3;
    billableKg = Math.ceil(billableKg * 2) / 2;
    line = 'Giặt ủi ' + String(billableKg).replace('.', ',') + ' kg x ' + vnd(25000);
    if (order.member && billableKg > 5) line = line + ', thành viên -10%';
    if (order.rush) line = line + ', gấp +50%';
    line = line + ' = ' + vnd(calculatePrice(order));
    return line;
  }
  if (order.service === 'iron') {
    if (billableKg < 2) billableKg = 2;
    billableKg = Math.ceil(billableKg * 2) / 2;
    line = 'Ủi ' + String(billableKg).replace('.', ',') + ' kg x ' + vnd(12000);
    if (order.member && billableKg > 5) line = line + ', thành viên -10%';
    if (order.rush) line = line + ', gấp +30%';
    line = line + ' = ' + vnd(calculatePrice(order));
    return line;
  }
  if (order.service === 'dry_clean') {
    let itemCount = order.item_count;
    if (!itemCount) itemCount = 0;
    line = 'Giặt khô ' + itemCount + ' món x ' + vnd(60000);
    if (order.member && itemCount > 5) line = line + ', thành viên -10%';
    if (order.rush) line = line + ', gấp +50%';
    line = line + ' = ' + vnd(calculatePrice(order));
    return line;
  }
  return 'Dịch vụ không rõ: ' + order.service;
}

module.exports = { calculatePrice, invoiceLine };
