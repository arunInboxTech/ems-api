const express = require("express");
const router = express.Router();
const enquiryController = require("../controllers/enquiryController");

/**
 * @swagger
 * tags:
 *   name: Enquiries
 *   description: Enquiry management
 */

/**
 * @swagger
 * /api/enquiries:
 *   get:
 *     summary: Get all enquiries
 *     tags: [Enquiries]
 *     responses:
 *       200:
 *         description: List of all enquiries
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 */
router.get("/", enquiryController.getAllEnquiries);

/**
 * @swagger
 * /api/enquiries/filter:
 *   get:
 *     summary: Filter enquiries by date
 *     tags: [Enquiries]
 *     parameters:
 *       - in: query
 *         name: from
 *         schema:
 *           type: string
 *         required: true
 *         description: Start date (yyyy-mm-dd)
 *       - in: query
 *         name: to
 *         schema:
 *           type: string
 *         required: true
 *         description: End date (yyyy-mm-dd)
 *     responses:
 *       200:
 *         description: Filtered enquiries
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 */
router.get("/filter", enquiryController.filterEnquiriesByDate);

/**
 * @swagger
 * /api/enquiries/search:
 *   get:
 *     summary: Search enquiries with multiple filters
 *     tags: [Enquiries]
 *     parameters:
 *       - in: query
 *         name: from
 *         schema:
 *           type: string
 *         description: Start date
 *       - in: query
 *         name: to
 *         schema:
 *           type: string
 *         description: End date
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *         description: Enquiry status
 *       - in: query
 *         name: mobile
 *         schema:
 *           type: string
 *         description: Mobile number
 *       - in: query
 *         name: source
 *         schema:
 *           type: string
 *         description: Source
 *       - in: query
 *         name: course_id
 *         schema:
 *           type: string
 *         description: Course ID
 *       - in: query
 *         name: branch_id
 *         schema:
 *           type: string
 *         description: Branch ID
 *       - in: query
 *         name: assigned_to
 *         schema:
 *           type: string
 *         description: Assigned user
 *     responses:
 *       200:
 *         description: Search results
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 */
router.get("/search", enquiryController.searchEnquiries);

/**
 * @swagger
 * /api/enquiries:
 *   post:
 *     summary: Add a new enquiry (lead)
 *     tags: [Enquiries]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               enq_name:
 *                 type: string
 *               enq_phone1:
 *                 type: string
 *               enq_phone2:
 *                 type: string
 *               enq_landline:
 *                 type: string
 *               enq_email:
 *                 type: string
 *               enq_exp:
 *                 type: string
 *               enq_preferred_branch:
 *                 type: string
 *               enq_source:
 *                 type: array
 *                 items:
 *                   type: string
 *               enq_present_location:
 *                 type: string
 *               enq_present_location2:
 *                 type: string
 *               enq_cource:
 *                 type: string
 *               enq_trainer:
 *                 type: string
 *               enq_ctype:
 *                 type: string
 *               enq_status:
 *                 type: string
 *               expected_joiner:
 *                 type: string
 *               enq_final_status:
 *                 type: string
 *               ccompany:
 *                 type: string
 *               enq_called_option:
 *                 type: string
 *               enq_called_reason:
 *                 type: string
 *               enq_comments:
 *                 type: string
 *               enq_fee_comments:
 *                 type: string
 *               enq_by:
 *                 type: string
 *               enq_on:
 *                 type: string
 *               enq_next_flw_dt:
 *                 type: string
 *               enq_sent_det:
 *                 type: array
 *                 items:
 *                   type: string
 *               batch_id:
 *                 type: integer
 *               joined_date:
 *                 type: string
 *     responses:
 *       200:
 *         description: Enquiry Added Successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 enquiry_id:
 *                   type: integer
 */
router.post("/", enquiryController.addEnquiry);

/**
 * @swagger
 * /api/enquiries/{id}:
 *   put:
 *     summary: Update an enquiry
 *     tags: [Enquiries]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Enquiry ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               enq_name:
 *                 type: string
 *               enq_phone1:
 *                 type: string
 *               enq_phone2:
 *                 type: string
 *               enq_landline:
 *                 type: string
 *               enq_email:
 *                 type: string
 *               enq_exp:
 *                 type: string
 *               enq_preferred_branch:
 *                 type: string
 *               enq_source:
 *                 type: array
 *                 items:
 *                   type: string
 *               enq_present_location:
 *                 type: string
 *               enq_present_location2:
 *                 type: string
 *               enq_cource:
 *                 type: string
 *               enq_trainer:
 *                 type: string
 *               enq_ctype:
 *                 type: string
 *               enq_status:
 *                 type: string
 *               expected_joiner:
 *                 type: string
 *               enq_final_status:
 *                 type: string
 *               ccompany:
 *                 type: string
 *               enq_called_option:
 *                 type: string
 *               enq_called_reason:
 *                 type: string
 *               enq_comments:
 *                 type: string
 *               enq_fee_comments:
 *                 type: string
 *               enq_by:
 *                 type: string
 *               enq_on:
 *                 type: string
 *               enq_next_flw_dt:
 *                 type: string
 *               enq_sent_det:
 *                 type: array
 *                 items:
 *                   type: string
 *               batch_id:
 *                 type: integer
 *               joined_date:
 *                 type: string
 *     responses:
 *       200:
 *         description: Enquiry Updated Successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */
router.put("/:id", enquiryController.updateEnquiry.bind(enquiryController));

/**
 * @swagger
 * /api/enquiries/{id}:
 *   delete:
 *     summary: Delete an enquiry
 *     tags: [Enquiries]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Enquiry ID
 *     responses:
 *       200:
 *         description: Enquiry Deleted Successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */
router.delete("/:id", enquiryController.deleteEnquiry.bind(enquiryController));

module.exports = router;