const express = require("express");
const router = express.Router();
const path = require("path");

const User = require("../models/User");
const sendEmail = require("../utils/sendEmail");
const Announcement = require("../models/Announcement");

/* Multer */
const multer = require("multer");

/* Storage Configuration */
const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../uploads/pdfs"));
    },

    filename: (req, file, cb) => {
        const uniqueName =
            Date.now() + "-" + file.originalname;

        cb(null, uniqueName);
    }

});

/* Multer Upload */
const upload = multer({
    storage: storage
});


/* ============================
   POST ANNOUNCEMENT
============================ */

router.post("/", upload.single("image"), async (req, res) => {

    try {

        const {
            title,
            description,
            department
        } = req.body;

        let imageUrl = "";
        let fileType = "";

        /* File uploaded */
        if (req.file) {

            imageUrl =
                `/uploads/pdfs/${req.file.filename}`;

            fileType =
                req.file.mimetype;

        }

        /* Create Announcement */
        const newAnnouncement =
            new Announcement({

                title,

                description,

                department:
                    department.toLowerCase(),

                image: imageUrl,

                fileType: fileType

            });

        await newAnnouncement.save();


        /* Find students */
        let students;

        if (
            department.toLowerCase() ===
            "universal"
        ) {

            students = await User.find({});

        } else {

            students = await User.find({
                department:
                    department.toLowerCase()
            });

        }


        /* Email students */
        const emails =
            students.map(user => user.email);

        if (emails.length > 0) {

            sendEmail(
                emails,
                "New Announcement",
                `${title}\n\n${description}\n\n${imageUrl}`
            );

        }


        /* Response */
        res.json({

            message:
                "Announcement saved successfully",

            fileUrl: imageUrl,

            fileType: fileType

        });

    }

    catch (error) {

        console.log(
            "Announcement Error:",
            error
        );

        res.status(500).json({

            error:
                "Failed to save announcement"

        });

    }

});


/* ============================
   GET ANNOUNCEMENTS
============================ */

router.get("/:dept", async (req, res) => {

    try {

        const dept =
            req.params.dept.toLowerCase();

        const posts =
            await Announcement
                .find({
                    department: dept
                })
                .sort({
                    date: -1
                });

        res.json(posts);

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            error:
                "Failed to fetch announcements"

        });

    }

});


/* ============================
   DELETE ANNOUNCEMENT
============================ */

router.delete("/delete/:id", async (req, res) => {

    try {

        await Announcement.findByIdAndDelete(
            req.params.id
        );

        res.json({

            message:
                "Deleted successfully"

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            error:
                "Delete failed"

        });

    }

});


module.exports = router;