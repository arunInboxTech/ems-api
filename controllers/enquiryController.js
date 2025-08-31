const enquiryService = require('../services/enquiryService');

/**
 * @typedef {import('../models/enquiry').Enquiry} Enquiry
 * @typedef {import('../models/enquiry').EnquiryResponse} EnquiryResponse
 */
class EnquiryController {
    /**
     * Get all enquiries
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     */
    async getAllEnquiries(req, res) {
        try {
            const rows = await enquiryService.getAll();
            res.json(rows);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Filter enquiries by date
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     */
    async filterEnquiriesByDate(req, res) {
        const { from, to } = req.query;
        if (!from || !to) return res.status(400).json({ message: "from & to required" });
        try {
            const rows = await enquiryService.filterByDate(from, to);
            res.json(rows);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Search enquiries
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     */
    async searchEnquiries(req, res) {
        try {
            const rows = await enquiryService.search(req.query);
            res.json(rows);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Add a new enquiry
     * @param {import('express').Request & { body: Enquiry }} req
     * @param {import('express').Response} res
     */
    async addEnquiry(req, res) {
        try {
            // Prepare and format fields as needed
            const {
                enq_name = '',
                enq_phone1 = '',
                enq_phone2 = '',
                enq_landline = '',
                enq_email = '',
                enq_exp = '',
                enq_preferred_branch = '',
                enq_source = [],
                enq_present_location = '',
                enq_present_location2 = '',
                enq_cource = '',
                enq_trainer = '',
                enq_ctype = '',
                enq_status = '',
                expected_joiner = '',
                enq_final_status = '',
                ccompany = '',
                enq_called_option = '',
                enq_called_reason = '',
                enq_comments = '',
                enq_fee_comments = '',
                enq_by = '',
                enq_on = '',
                enq_next_flw_dt = '',
                enq_sent_det = [],
                batch_id = 0,
                joined_date = null
            } = req.body;

            // Prepare fields
            const enq_yop = '';
            const enq_prefer_branch = enq_preferred_branch;
            const enq_source_str = Array.isArray(enq_source) ? enq_source.join(',') : enq_source;
            const enq_present_loc = (enq_present_location === 'Other') ? enq_present_location2 : enq_present_location;
            const enq_course = enq_cource;
            const enq_course_type = enq_ctype;
            const enq_expected_joiner = expected_joiner;
            const enq_current_company = ccompany;
            const enq_reach = '';
            const today_prefix = new Date().toLocaleDateString('en-GB').replace(/\//g, '/') + ': ';
            const enq_comments_full = today_prefix + (enq_comments || '');
            const enq_batch = batch_id ? batch_id : 0;
            const enq_sent_det_str = Array.isArray(enq_sent_det) ? enq_sent_det.join(',') : enq_sent_det;
            const enq_visited = enq_status === 'Visited' ? 1 : 0;

            // Date formatting
            //const enq_date1 = this.formatDateString(enq_on);
            let enq_next_flw_dt1 = (enq_next_flw_dt && enq_next_flw_dt !== 'Called')
                ? this.formatDateString(enq_next_flw_dt)
                : '00/00/0000 00:00';

            // Build the enquiry object
            const enquiryData = {
                enq_branch_id: enq_prefer_branch,
                enq_batch_id: enq_batch,
                enq_name,
                enq_phone1,
                enq_phone2,
                enq_landline,
                enq_email,
                enq_experience: enq_exp,
                enq_current_company,
                enq_passedout: enq_yop,
                enq_source: enq_source_str,
                enq_present_location: enq_present_loc,
                enq_course_id: enq_course,
                enq_trainer,
                enq_course_type,
                enq_visited,
                enq_status,
                enq_expected_joiner,
                enq_final_status,
                enq_called_option,
                enq_called_reason,
                enq_reach,
                enq_comments: enq_comments_full,
                enq_fee_cmts: enq_fee_comments,
                enq_by,
                enq_date: enq_on,
                enq_next_flw_dt,
                enq_date1,
                enq_next_flw_dt1,
                enq_sent_det: enq_sent_det_str,
                joined_date
            };

            // Call the service to handle DB logic and business rules
            const result = await enquiryService.addEnquiry(enquiryData);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Update an enquiry
     * @param {import('express').Request & { body: Enquiry, params: { id: string } }} req
     * @param {import('express').Response} res
     */
    async updateEnquiry(req, res) {
        try {
            const result = await enquiryService.update(req.params.id, req.body);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Delete an enquiry
     * @param {import('express').Request & { params: { id: string } }} req
     * @param {import('express').Response} res
     */
    async deleteEnquiry(req, res) {
        try {
            const result = await enquiryService.delete(req.params.id);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // Utility to format date from dd/mm/yyyy to yyyy/mm/dd
    formatDateString(dateStr) {
        if (!dateStr) return '';
        const parts = dateStr.split(/[\/\-]/);
        if (parts.length !== 3) return '';
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
}

module.exports = new EnquiryController();
