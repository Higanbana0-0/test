function checkEmpty(username, email) {
    if (username === "" || email === "") {
        return "กรุณากรอกให้ครบถ้วน";
    }
    return "ครบถ้วน";
}
// เปลี่ยนจาก && เป็น || เพราะ ถ้าใช้ || ต้องกรอกให้ครบเฉพาะเมื่อทั้งสองช่องว่างเท่านั้น 