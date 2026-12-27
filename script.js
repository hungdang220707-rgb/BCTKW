
console.log("JavaScript đã được tải thành công!");


// 1. MENU ĐIỆN THOẠI

let menuToggle = document.getElementById("menu-toggle");
let navMenu = document.querySelector("header nav");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("open");

        let isOpen = navMenu.classList.contains("open");

        menuToggle.textContent = isOpen ? "Đóng menu" : "Menu";
        menuToggle.setAttribute("aria-expanded", isOpen);

        console.log("Menu:", isOpen ? "Đã mở" : "Đã Đóng");
    });
}

// Đóng menu khi chọn liên kết
let navLinks = document.querySelectorAll("header nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        menuToggle.textContent = "Menu";
        menuToggle.setAttribute("aria-expanded", "false");

        console.log("Menu đã đóng sau khi chọn liên kết");
    });
});


// 2. CHUYỂN ĐỔI GIAO DIỆN SÁNG / TỐI

let themeToggle = document.getElementById("theme-toggle");

// Kiểm tra giao diện đã lưu
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");

    if (themeToggle) {
        themeToggle.textContent = "Giao diện tối";
    }

    console.log("Đã khôi phục giao diện sáng");
}

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("light");

        let isLight = document.body.classList.contains("light");

        themeToggle.textContent = isLight
            ? "Giao diện tối"
            : "Giao diện sáng";

        localStorage.setItem("theme", isLight ? "light" : "dark");

        console.log("Đã chuyển sang:", isLight ? "Giao diện sáng" : "Giao diện tối");
    });
}


// 3. LỌC DỰ ÁN

let filterButtons = document.querySelectorAll("#project-filter button");
let projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        let category = button.dataset.filter;

        // Xóa trạng thái active ở các nút
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Thêm active cho nút đang chọn
        button.classList.add("active");

        // Lọc dự án
        projectCards.forEach(function (project) {
            if (
                category === "all" ||
                project.dataset.category === category
            ) {
                project.hidden = false;
            } else {
                project.hidden = true;
            }
        });

        console.log("Đã lọc dự án:", category);
    });
});


// 4. DỮ LIỆU CHI TIẾT DỰ ÁN

let projectData = {
    project1: {
        title: "Website Bán Đồ Điện Tử",
        problem: "Bài toán: Xây dựng website hỗ trợ kinh doanh và giới thiệu các sản phẩm điện tử, giúp khách hàng dễ dàng tìm kiếm và tham khảo sản phẩm.",
        features: "Chức năng: Hiển thị danh sách sản phẩm, cung cấp thông tin chi tiết sản phẩm, phân loại sản phẩm và hỗ trợ khách hàng tìm kiếm sản phẩm.",
        role: "Đóng góp: Xây dựng giao diện website, thiết kế bố cục các trang và lập trình các chức năng bằng HTML, CSS, JavaScript.",
        difficulty: "Khó khăn: Thiết kế giao diện phù hợp, sắp xếp thông tin sản phẩm khoa học và xử lý các chức năng tương tác.",
        result: "Bài học: Nâng cao kỹ năng xây dựng website, thiết kế giao diện và vận dụng HTML, CSS, JavaScript vào dự án thực tế."
    },

    project2: {
        title: "Website FLOW AI",
        problem: "Bài toán: Xây dựng nền tảng website giới thiệu và hỗ trợ người dùng tiếp cận các công cụ trí tuệ nhân tạo (AI).",
        features: "Chức năng: Giới thiệu các tính năng AI, trình bày thông tin dịch vụ, thiết kế giao diện trực quan và hỗ trợ người dùng tương tác với website.",
        role: "Đóng góp: Xây dựng cấu trúc website, thiết kế giao diện, trình bày nội dung và lập trình các thành phần tương tác bằng HTML, CSS, JavaScript.",
        difficulty: "Khó khăn: Thiết kế giao diện phù hợp với chủ đề AI, sắp xếp nội dung khoa học và tạo trải nghiệm sử dụng thuận tiện.",
        result: "Bài học: Nâng cao kỹ năng thiết kế giao diện, xây dựng website và tìm hiểu cách ứng dụng trí tuệ nhân tạo trong công nghệ."
    },

    project3: {
        title: "Thiết kế giao diện Website Bán Phụ Kiện Máy Tính",
        problem: "Bài toán: Thiết kế giao diện website bán phụ kiện máy tính với bố cục rõ ràng, giúp khách hàng dễ dàng tiếp cận và lựa chọn sản phẩm.",
        features: "Chức năng: Hiển thị danh sách phụ kiện máy tính, hình ảnh sản phẩm, thông tin chi tiết, danh mục sản phẩm và các khu vực điều hướng.",
        role: "Đóng góp: Thiết kế bố cục website, lựa chọn màu sắc, hình ảnh, xây dựng các thành phần giao diện bằng HTML và CSS.",
        difficulty: "Khó khăn: Sắp xếp nhiều loại sản phẩm hợp lý, lựa chọn màu sắc phù hợp và đảm bảo giao diện hiển thị tốt trên nhiều kích thước màn hình.",
        result: "Bài học: Nâng cao kỹ năng thiết kế giao diện website, sử dụng HTML, CSS và hiểu rõ hơn về trải nghiệm người dùng."
    }
};

console.log("Đã khai báo dữ liệu 3 dự án:", projectData);


// 5. HIỂN THỊ CHI TIẾT DỰ ÁN

let projectModal = document.getElementById("project-modal");

let modalTitle = document.getElementById("modal-title");
let modalProblem = document.getElementById("modal-problem");
let modalFeatures = document.getElementById("modal-features");
let modalRole = document.getElementById("modal-role");
let modalDifficulty = document.getElementById("modal-difficulty");
let modalResult = document.getElementById("modal-result");

let modalClose = document.getElementById("modal-close");

let detailButtons = document.querySelectorAll(".project-detail");

detailButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        let projectId = button.dataset.project;
        let project = projectData[projectId];

        if (project && projectModal) {
            modalTitle.textContent = project.title;
            modalProblem.textContent = project.problem;
            modalFeatures.textContent = project.features;
            modalRole.textContent = project.role;
            modalDifficulty.textContent = project.difficulty;
            modalResult.textContent = project.result;

            projectModal.classList.add("show");

            console.log("Đang hiển thị chi tiết:", project.title);
        }
    });
});

// Đóng modal bằng nút
if (modalClose && projectModal) {
    modalClose.addEventListener("click", function () {
        projectModal.classList.remove("show");

        console.log("Đã đóng cửa sổ chi tiết dự án");
    });
}

// Đóng modal khi bấm bên ngoài
if (projectModal) {
    projectModal.addEventListener("click", function (event) {
        if (event.target === projectModal) {
            projectModal.classList.remove("show");

            console.log("Đã đóng modal khi nhấn bên ngoài");
        }
    });
}

// Đóng modal bằng phím Escape
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && projectModal) {
        projectModal.classList.remove("show");

        console.log("Đã đóng modal bằng phím Escape");
    }
});


// 6. FORM LIÊN HỆ

let contactForm = document.getElementById("contact-form");

let fullname = document.getElementById("fullname");
let email = document.getElementById("email");
let subject = document.getElementById("subject");
let message = document.getElementById("message");

let fullnameError = document.getElementById("fullname-error");
let emailError = document.getElementById("email-error");
let subjectError = document.getElementById("subject-error");
let messageError = document.getElementById("message-error");

let formResult = document.getElementById("form-result");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Xóa lỗi cũ
        fullnameError.textContent = "";
        emailError.textContent = "";
        subjectError.textContent = "";
        messageError.textContent = "";
        formResult.textContent = "";

        let isValid = true;

        // Kiểm tra họ tên
        if (fullname.value.trim() === "") {
            fullnameError.textContent = "Vui lòng nhập họ tên.";
            isValid = false;
        }

        // Kiểm tra email
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.value.trim())) {
            emailError.textContent = "Email không hợp lệ.";
            isValid = false;
        }

        // Kiểm tra chủ đề
        if (subject.value.trim().length < 5) {
            subjectError.textContent = "Chủ đề phải có ít nhất 5 ký tự.";
            isValid = false;
        }

        // Kiểm tra nội dung
        if (message.value.trim().length < 20) {
            messageError.textContent = "Nội dung phải có ít nhất 20 ký tự.";
            isValid = false;
        }

        // Nếu hợp lệ
        if (isValid) {
            formResult.textContent = "Gửi liên hệ thành công! (Đây là thông báo mô phỏng)";
            formResult.style.color = "var(--accent)";

            console.log("Form hợp lệ!");
            console.log("Họ tên:", fullname.value);
            console.log("Email:", email.value);
            console.log("Chủ đề:", subject.value);
            console.log("Nội dung:", message.value);

            contactForm.reset();
        } else {
            console.log("Form không hợp lệ, vui lòng kiểm tra lại!");
        }
    });
}


// 7. HIỂN THỊ NĂM HIỆN TẠI

let year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();

    console.log("Đã cập nhật năm Footer:", year.textContent);
}


// 8. NÚT QUAY VỀ ĐẦU TRANG

let backToTop = document.getElementById("back-to-top");

if (backToTop) {
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        console.log("Đang cuộn về đầu trang");
    });
}
