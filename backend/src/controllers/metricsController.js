
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
  // 1. Total Customers, Products, Orders
  async getTotals(req, res) {
    try {
      const customersCount = await prisma.customer.count();
      const productsCount = await prisma.product.count();
      const ordersCount = await prisma.order.count();
      res.json({ customers: customersCount, products: productsCount, orders: ordersCount });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // 2. Average Order Value (AOV)
  async getAOV(req, res) {
    try {
      const orders = await prisma.order.findMany({ select: { total_price: true } });
      const totalRevenue = orders.reduce((sum, order) => sum + order.total_price, 0);
      const aov = orders.length ? totalRevenue / orders.length : 0;
      res.json({ aov });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // 3. Repeat Customers
  async getRepeatCustomers(req, res) {
    try {
      // Get all orders with a customer_id
      const orders = await prisma.order.findMany({
        where: { customer_id: { not: null } },
        select: { customer_id: true }
      });

      // Count orders per customer_id
      const orderCounts = {};
      orders.forEach(order => {
        const id = order.customer_id;
        orderCounts[id] = (orderCounts[id] || 0) + 1;
      });

      // Count how many customers have more than 1 order
      const repeatCustomerCount = Object.values(orderCounts).filter(count => count > 1).length;

      res.json({ repeatCustomerCount });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // 4. Revenue Over Time (monthly)
  async getRevenueOverTime(req, res) {
    try {
      const orders = await prisma.order.findMany({ select: { total_price: true, created_at: true } });
      const revenueByMonth = {};
      orders.forEach(order => {
        const month = order.created_at.toISOString().slice(0,7); // YYYY-MM
        revenueByMonth[month] = (revenueByMonth[month] || 0) + order.total_price;
      });
      res.json({ revenueByMonth });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // 5. New Customers Per Month
  async getNewCustomersPerMonth(req, res) {
    try {
      const customers = await prisma.customer.findMany({ select: { created_at: true } });
      const newCustomersByMonth = {};
      customers.forEach(customer => {
        const month = customer.created_at.toISOString().slice(0,7); // YYYY-MM
        newCustomersByMonth[month] = (newCustomersByMonth[month] || 0) + 1;
      });
      res.json({ newCustomersByMonth });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

    // 6. Top 5 Customers by Spend
  async getTopCustomersBySpend(req, res) {
    try {
      // Aggregate total spend per customer_id from orders only
      const orders = await prisma.order.findMany({
        where: { customer_id: { not: null } },
        select: { customer_id: true, total_price: true }
      });

      // Sum spend per customer_id
      const spendMap = {};
      orders.forEach(order => {
        const id = order.customer_id;
        spendMap[id] = (spendMap[id] || 0) + order.total_price;
      });

      // Sort customer_ids by spend descending
      const topIds = Object.entries(spendMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([id]) => BigInt(id));

      // Get customer names only
      const customers = await prisma.customer.findMany({
        where: { shopify_id: { in: topIds } },
        select: { first_name: true, last_name: true }
      });

      // Attach spend to each customer
      const result = customers.map((cust, idx) => ({
        name: `${cust.first_name}`,
        total_spent: spendMap[topIds[idx]]
      }));

      res.json({ topCustomers: result });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
};
