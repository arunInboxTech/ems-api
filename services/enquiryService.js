const EnquiryModel = require('../models/enquiryModel');

class EnquiryService {
    async getAll() {
        return await EnquiryModel.findAll();
    }

    async filterByDate(from, to) {
        return await EnquiryModel.filterByDate(from, to);
    }

    async search(params) {
        return await EnquiryModel.search(params);
    }

    async addEnquiry(enquiryData) {
        const last_id = await EnquiryModel.create(enquiryData);

        if (enquiryData.enq_status === 'Visited') {
            await EnquiryModel.logVisit(last_id);
        }

        const log_status = enquiryData.enq_final_status || enquiryData.enq_status;
        await EnquiryModel.logEnquiry(
            last_id,
            log_status,
            enquiryData.enq_comments,
            enquiryData.enq_by,
            enquiryData.enq_date,
            enquiryData.enq_next_flw_dt
        );

        return { message: "Enquiry Added Successfully", enquiry_id: last_id };
    }

    async update(id, enquiryData) {
        await EnquiryModel.update(id, enquiryData);
        return { message: "Enquiry Updated Successfully" };
    }

    async delete(id) {
        await EnquiryModel.delete(id);
        return { message: "Enquiry Deleted Successfully" };
    }
}

module.exports = new EnquiryService();