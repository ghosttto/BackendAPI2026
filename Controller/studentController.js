const Result = require("../models/REsult");
class StudentController {
  //student apna result dekhega
  static async myResults(req, res) {
    try {
      // Role Check
      if (req.user.role !== "user") {
        return res.status(403).json({ message: "Access Denied" });
      }
      const results = await Result.find({
        student: req.user.id,
      });
      res.json(results);
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "server error", error });
    }
  }
}
module.exports = StudentController;
