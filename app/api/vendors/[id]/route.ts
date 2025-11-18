import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { encryptData, BankInfo } from '@/lib/encryption';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { data, error } = await supabase
      .from('vendors')
      .select('*')
      .eq('id', params.id)
      .single();

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching vendor:', error);
    return NextResponse.json(
      { error: 'Failed to fetch vendor' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    // Extract bank info and encrypt if provided
    let bankInfoEncrypted = null;
    if (body.account_no || body.ifsc || body.bank_name || body.upi_id) {
      const bankInfo: BankInfo = {
        account_no: body.account_no,
        ifsc: body.ifsc,
        bank_name: body.bank_name,
        upi_id: body.upi_id,
      };
      bankInfoEncrypted = encryptData(bankInfo);
    }

    // Prepare vendor data
    const vendorData = {
      name: body.name,
      contact_person: body.contact_person,
      phone: body.phone,
      email: body.email,
      categories: body.categories || [],
      address: body.address,
      city: body.city,
      state: body.state,
      pincode: body.pincode,
      gst_no: body.gst_no,
      bank_info_encrypted: bankInfoEncrypted,
      notes: body.notes,
      is_favorite: body.is_favorite || false,
    };

    const { data, error } = await supabase
      .from('vendors')
      .update(vendorData)
      .eq('id', params.id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error updating vendor:', error);
    return NextResponse.json(
      { error: 'Failed to update vendor' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { error } = await supabase
      .from('vendors')
      .delete()
      .eq('id', params.id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting vendor:', error);
    return NextResponse.json(
      { error: 'Failed to delete vendor' },
      { status: 500 }
    );
  }
}
