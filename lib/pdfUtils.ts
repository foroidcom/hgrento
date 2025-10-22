import { format, parse } from 'date-fns';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

import { Tenant } from './types';

/**
 * Formats a date string from YYYY-MM-DD to a readable format
 */
export const formatDate = (dateString: string): string => {
  try {
    const date = parse(dateString, 'yyyy-MM-dd', new Date());
    return format(date, 'MMMM dd, yyyy');
  } catch {
    return dateString;
  }
};

/**
 * Generates HTML content for a rent reminder letter
 */
export const generateReminderHTML = (tenant: Tenant): string => {
  const currentDate = format(new Date(), 'MMMM dd, yyyy');
  
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Rent Payment Reminder</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 2px solid #4F46E5;
            padding-bottom: 20px;
          }
          .header h1 {
            color: #4F46E5;
            margin: 0;
            font-size: 24px;
          }
          .date {
            text-align: right;
            margin-bottom: 30px;
            color: #666;
          }
          .content {
            margin-bottom: 30px;
          }
          .greeting {
            margin-bottom: 20px;
            font-size: 16px;
          }
          .details {
            background-color: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
          }
          .detail-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
            padding: 5px 0;
          }
          .detail-label {
            font-weight: bold;
            color: #555;
          }
          .detail-value {
            color: #333;
          }
          .amount {
            font-size: 18px;
            font-weight: bold;
            color: #4F46E5;
          }
          .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            text-align: center;
            color: #666;
          }
          .signature {
            margin-top: 30px;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>RENT PAYMENT REMINDER</h1>
        </div>
        
        <div class="date">
          Date: ${currentDate}
        </div>
        
        <div class="content">
          <div class="greeting">
            <p>Dear ${tenant.name},</p>
          </div>
          
          <p>This is a friendly reminder regarding your annual rent payment that is due soon.</p>
          
          <div class="details">
            <div class="detail-row">
              <span class="detail-label">Tenant Name:</span>
              <span class="detail-value">${tenant.name}</span>
            </div>
            ${tenant.property ? `
            <div class="detail-row">
              <span class="detail-label">Property:</span>
              <span class="detail-value">${tenant.property}</span>
            </div>
            ` : ''}
            <div class="detail-row">
              <span class="detail-label">Annual Rent:</span>
              <span class="detail-value amount">₦${tenant.annualRent.toLocaleString()}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Due Date:</span>
              <span class="detail-value">${formatDate(tenant.dueDate)}</span>
            </div>
            ${tenant.phone ? `
            <div class="detail-row">
              <span class="detail-label">Contact:</span>
              <span class="detail-value">${tenant.phone}</span>
            </div>
            ` : ''}
          </div>
          
          <p>Please ensure that your payment is made by the due date to avoid any late fees or complications.</p>
          
          <p>If you have any questions or concerns regarding this payment, please don't hesitate to contact us.</p>
          
          <div class="signature">
            <p>Thank you for your prompt attention to this matter.</p>
            <p><strong>Property Management</strong></p>
          </div>
        </div>
        
        <div class="footer">
          <p>Generated on ${currentDate} by Rent Flow HQ</p>
        </div>
      </body>
    </html>
  `;
};

/**
 * Generates and shares a PDF reminder letter for a tenant
 */
export const generateAndShareReminder = async (tenant: Tenant): Promise<boolean> => {
  try {
    // Generate HTML content
    const htmlContent = generateReminderHTML(tenant);
    
    // Create PDF
    const { uri } = await Print.printToFileAsync({
      html: htmlContent,
      base64: false,
    });

    // Share PDF
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        dialogTitle: `Rent Reminder - ${tenant.name}`,
      });
      return true;
    } else {
      throw new Error('Sharing is not available on this device');
    }
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};
