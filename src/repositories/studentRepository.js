function mapRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    rollNumber: row.roll_number,
    email: row.email,
    phone: row.phone,
    department: row.department,
    academicYear: row.academic_year,
    cgpa: Number(row.cgpa),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function createMysqlStudentRepository(pool) {
  return {
    async findAll({ search = "", department = "" } = {}) {
      const conditions = [];
      const params = [];

      if (search.trim()) {
        const pattern = `%${search.trim()}%`;
        conditions.push(
          "(name LIKE ? OR roll_number LIKE ? OR email LIKE ? OR department LIKE ?)"
        );
        params.push(pattern, pattern, pattern, pattern);
      }

      if (department.trim() && department.trim().toLowerCase() !== "all") {
        conditions.push("department = ?");
        params.push(department.trim());
      }

      const whereClause =
        conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
      const [rows] = await pool.execute(
        `SELECT * FROM students ${whereClause} ORDER BY id DESC`,
        params
      );
      return rows.map(mapRow);
    },

    async findById(id) {
      const [rows] = await pool.execute("SELECT * FROM students WHERE id = ?", [
        id,
      ]);
      return mapRow(rows[0]);
    },

    async create(student) {
      const [result] = await pool.execute(
        `INSERT INTO students (name, roll_number, email, phone, department, academic_year, cgpa)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          student.name,
          student.rollNumber,
          student.email,
          student.phone,
          student.department,
          student.academicYear,
          student.cgpa,
        ]
      );
      return this.findById(result.insertId);
    },

    async update(id, student) {
      const [result] = await pool.execute(
        `UPDATE students
         SET name = ?, roll_number = ?, email = ?, phone = ?, department = ?, academic_year = ?, cgpa = ?
         WHERE id = ?`,
        [
          student.name,
          student.rollNumber,
          student.email,
          student.phone,
          student.department,
          student.academicYear,
          student.cgpa,
          id,
        ]
      );
      if (result.affectedRows === 0) return null;
      return this.findById(id);
    },

    async remove(id) {
      const [result] = await pool.execute("DELETE FROM students WHERE id = ?", [
        id,
      ]);
      return result.affectedRows > 0;
    },
  };
}
