import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

/**
 * Integration webhook for Inventory Management System
 *
 * When a PO is marked as "received", this endpoint can be called to:
 * 1. Retrieve PO details
 * 2. Send item data to inventory system
 *
 * Usage:
 * POST /api/integrations/inventory
 * Body: { po_id: "uuid", action: "receive" }
 */

export async function POST(request: NextRequest) {
  try {
    const { po_id, action } = await request.json();

    if (action !== 'receive') {
      return NextResponse.json(
        { error: 'Invalid action. Use "receive"' },
        { status: 400 }
      );
    }

    // Fetch PO details
    const { data, error } = await supabase
      .from('purchase_orders')
      .select('*, vendors(*)')
      .eq('id', po_id)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: 'Purchase order not found' },
        { status: 404 }
      );
    }

    const po = data as any; // Type assertion for complex joined data

    // Transform PO items for inventory system
    const items = po.items || [];
    const inventoryItems = items.map((item: any) => ({
      sku: item.sku,
      description: item.description,
      quantity: item.qty,
      unit: item.unit,
      cost: item.price,
      vendor: po.vendors?.name || 'Unknown',
      po_number: po.po_number,
      received_date: new Date().toISOString(),
    }));

    // Return data that can be sent to inventory system
    // In production, you would POST this to your inventory API
    return NextResponse.json({
      success: true,
      po_id: po.id,
      po_number: po.po_number,
      vendor: po.vendors?.name || 'Unknown',
      items: inventoryItems,
      total_items: inventoryItems.length,
      message: 'Ready to sync with inventory system',
    });

  } catch (error) {
    console.error('Error processing inventory integration:', error);
    return NextResponse.json(
      { error: 'Failed to process inventory integration' },
      { status: 500 }
    );
  }
}

/**
 * GET endpoint to check integration status
 */
export async function GET(request: NextRequest) {
  return NextResponse.json({
    service: 'Vendor Management - Inventory Integration',
    status: 'active',
    endpoints: {
      receive_po: {
        method: 'POST',
        path: '/api/integrations/inventory',
        body: {
          po_id: 'uuid',
          action: 'receive',
        },
      },
    },
    documentation: 'See README.md for integration details',
  });
}
