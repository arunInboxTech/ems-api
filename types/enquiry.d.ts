export interface Enquiry {
    enq_id?: number;
    enq_branch_id: number;
    enq_batch_id: number;
    enq_name: string;
    enq_phone1: string;
    enq_phone2?: string;
    enq_landline?: string;
    enq_email?: string;
    enq_experience?: string;
    enq_current_company?: string;
    enq_passedout?: string;
    enq_source?: string;
    enq_present_location?: string;
    enq_course_id?: number;
    enq_trainer?: string;
    enq_course_type?: string;
    enq_visited?: number;
    enq_status?: string;
    enq_expected_joiner?: string;
    enq_final_status?: string;
    enq_called_option?: string;
    enq_called_reason?: string;
    enq_reach?: string;
    enq_comments?: string;
    enq_fee_cmts?: string;
    enq_by?: string;
    enq_date?: string;
    enq_next_flw_dt?: string;
    enq_date1?: string;
    enq_next_flw_dt1?: string;
    enq_sent_det?: string;
    joined_date?: string;
}

export interface EnquiryResponse {
    message: string;
    enquiry_id?: number;
}