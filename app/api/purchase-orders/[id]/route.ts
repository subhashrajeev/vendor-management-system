import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const poData = {
      vendor_id: body.vendor_id,
      project_name: body.project_name,
      items: body.items,
      subtotal: body.subtotal,
      tax_amount: body.tax_amount,
      total_amount: body.total_amount,
      status: body.status,
      expected_delivery_date: body.expected_delivery_date,
      actual_delivery_date: body.actual_delivery_date,
      notes: body.notes,
    };

    // @ts-ignore - Supabase type mismatch with JSONB fields
    const { data, error } = (await supabase
      .from('purchase_orders')
      .update(poData)
      .eq('id', params.id)
      .select()
      .single()) as { data: any; error: any };

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error updating purchase order:', error);
    return NextResponse.json(
      { error: 'Failed to update purchase order' },
      { status: 500 }
    );
  }
}
