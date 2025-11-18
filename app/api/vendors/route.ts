import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { encryptData, BankInfo } from '@/lib/encryption';

export async function GET(request: NextRequest) {
  try {
    const { data, error } = await supabase
      .from('vendors')
      .select('*')
      .order('name', { ascending: true });

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching vendors:', error);
    return NextResponse.json(
      { error: 'Failed to fetch vendors' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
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
      .insert([vendorData])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('Error creating vendor:', error);
    return NextResponse.json(
      { error: 'Failed to create vendor' },
      { status: 500 }
    );
  }
}
