export interface Trainee {
    trnee_id?: number;
    trnee_id_branch: number;
    trnee_id_batch: number;
    trnee_id_trainer: number;
    trnee_enq_id: number;
    trnee_name: string;
    trnee_phone1: string;
    trnee_phone2: string;
    trnee_landline: string;
    trnee_email: string;
    trnee_course_id: number;
    trnee_course_fee: number;
    trnee_discount_offer: number;
    trnee_dis_off_desc: string;
    trnee_fee_final: number;
    trnee_fee_paid: number;
    trnee_trainer_share_percent: number;
    trnee_trainer_share_amt: number;
    trnee_spl_req: string;
    trnee_referral: string;
    trnee_candidate_id: string;
    trnee_photo: string;
    trnee_occupation: string;
    trnee_organization: string;
    trnee_joining_date: string;
    trnee_joining_date1: string;
    trnee_end_date: string;
}

export interface TraineeResponse {
    message: string;
    trnee_id?: number;
}