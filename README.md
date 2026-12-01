# Student Gate Pass Management System

Roles: Student, HOD, Principal, Guard.
Flow: Student requests pass with reason -> HOD/Principal approves or rejects -> Guard scans QR -> pass completed.

## Run
    npm install
    npm run dev

Open the URL shown (usually http://localhost:5173). Camera QR scanning works on localhost or https.

Demo: student college ID CE2101 (Computer Engg) shows sample passes.
Data is kept in React state only (resets on refresh). Next step: Spring Boot + SQL backend.
