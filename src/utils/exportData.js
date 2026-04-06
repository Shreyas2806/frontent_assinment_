/**
 * Export utilities for transactions data.
 * Handles CSV and JSON download generation.
 */

import { formatDate } from './formatters';

/**
 * Convert transactions array to a CSV string
 */
const transactionsToCSV = (transactions) => {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount (USD)'];
  const rows = transactions.map((t) => [
    formatDate(t.date),
    `"${t.description.replace(/"/g, '""')}"`, // escape quotes
    t.category,
    t.type.charAt(0).toUpperCase() + t.type.slice(1),
    t.type === 'income' ? t.amount.toFixed(2) : (-t.amount).toFixed(2),
  ]);

  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
};

/**
 * Trigger a file download in the browser
 */
const downloadFile = (content, filename, mimeType) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

/**
 * Export transactions as CSV
 */
export const exportCSV = (transactions) => {
  const csv = transactionsToCSV(transactions);
  const date = new Date().toISOString().split('T')[0];
  downloadFile(csv, `finflow-transactions-${date}.csv`, 'text/csv;charset=utf-8;');
};

/**
 * Export transactions as JSON
 */
export const exportJSON = (transactions) => {
  const json = JSON.stringify(transactions, null, 2);
  const date = new Date().toISOString().split('T')[0];
  downloadFile(json, `finflow-transactions-${date}.json`, 'application/json');
};
