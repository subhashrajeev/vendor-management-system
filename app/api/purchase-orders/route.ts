import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Generate PO number
    const { data: poNumber } = await supabase.rpc('generate_po_number');

    const poData = {
      po_number: poNumber,
      vendor_id: body.vendor_id,
      project_name: body.project_name,
      items: body.items,
      subtotal: body.subtotal,
      tax_amount: body.tax_amount,
      total_amount: body.total_amount,
      status: body.status || 'draft',
      expected_delivery_date: body.expected_delivery_date,
      notes: body.notes,
      created_by: 'admin', // In production, get from auth session
    };

    // @ts-ignore - Supabase type mismatch with JSONB fields
    const { data, error } = (await supabase
      .from('purchase_orders')
      .insert([poData])
      .select()
      .single()) as { data: any; error: any };

    if (error) throw error;

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('Error creating purchase order:', error);
    return NextResponse.json(
      { error: 'Failed to create purchase order' },
      { status: 500 }
    );
  }
}
