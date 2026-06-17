export const createRoleQuery = `
        CREATE TYPE role_type AS ENUM 
            ('Developer','DevOps','Cloud','Pharmacist','Dentist');
            
`;

export const createEmployeeTableQuery = `
CREATE TABLE employee_details(
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(50) UNIQUE NOT NULL,
    age SMALLINT NOT NULL CHECK (age > 18),
    role role_type NOT NULL,
    salary DECIMAL(10, 2) NOT NULL
);
`
export const getAllEmployeeQuery =`
SELECT * FROM employee_details;


`

export const createEmployeeQuery = `
INSERT INTO employee_details (name, email, age, role, salary) VALUES ($1, $2, $3, $4, $5) RETURNING *;
`;

export const getEmployeeQuery = `
SELECT * FROM employee_details WHERE id = $1;
`;

export const deleteEmployeeQuery = `
DELETE FROM employee_details WHERE id = $1;
`;

export const updateEmployeeQuery = `
UPDATE employee_details SET name = $1, email = $2, age = $3, role = $4, salary = $5 WHERE id = $6 RETURNING *;
`;




