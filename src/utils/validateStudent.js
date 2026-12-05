/**
 * Validate and normalize incoming student registration/update payloads.
 */
export function validateStudentPayload(body = {}) {
  const errors = {};

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const rollNumber =
    typeof body.rollNumber === "string"
      ? body.rollNumber.trim().toUpperCase()
      : typeof body.roll_number === "string"
        ? body.roll_number.trim().toUpperCase()
        : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const department =
    typeof body.department === "string" ? body.department.trim() : "";
  const academicYear =
    typeof body.academicYear === "string"
      ? body.academicYear.trim()
      : typeof body.academic_year === "string"
        ? body.academic_year.trim()
        : typeof body.year === "string"
          ? body.year.trim()
          : "";
  const cgpa = Number(body.cgpa);

  if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }
  if (!/^[A-Z0-9-]{4,30}$/.test(rollNumber)) {
    errors.rollNumber = "Roll number must be 4-30 alphanumeric characters.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Valid email address is required.";
  }
  if (!/^\d{10}$/.test(phone)) {
    errors.phone = "Valid 10-digit phone number is required.";
  }
  if (!department) {
    errors.department = "Department is required.";
  }
  if (!academicYear) {
    errors.academicYear = "Academic year is required.";
  }
  if (body.cgpa === undefined || body.cgpa === "" || Number.isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
    errors.cgpa = "CGPA must be a number between 0 and 10.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: {
      name,
      rollNumber,
      email,
      phone,
      department,
      academicYear,
      cgpa: Number.isNaN(cgpa) ? 0 : Number(cgpa.toFixed(2)),
    },
  };
}
