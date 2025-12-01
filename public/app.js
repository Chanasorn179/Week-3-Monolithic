 const API = "/api/tasks";

        // Mock Data สำหรับโชว์ใน Preview (เผื่อยังไม่ได้ต่อ Backend)
        // ถ้าคุณมี Backend แล้ว โค้ดจะพยายาม Fetch ก่อน ถ้า error จะใช้ Mock นี้แทนเพื่อให้เห็นภาพ
        let mockTasks = [
            { id: 1, title: "Design UI", description: "Create Figma mockup for task board", status: "Done" },
            { id: 2, title: "Setup Database", description: "Install SQLite and create schema", status: "Done" },
            { id: 3, title: "Build API", description: "Implement GET and POST routes in Node.js", status: "In Progress" },
            { id: 4, title: "Frontend Logic", description: "Connect fetch API with UI", status: "To Do" },
            { id: 5, title: "Testing", description: "Test all CRUD operations", status: "To Do" }
        ];

        let allTasks = []; // ตัวแปรเก็บงานทั้งหมดใน Memory

        document.addEventListener("DOMContentLoaded", () => {
            loadTasks();
            
            // Event Listener สำหรับ Filter
            document.getElementById("filterStatus").addEventListener("change", renderTasks);
        });

        // 1. Add Task Logic
        const taskForm = document.getElementById("taskForm");
        taskForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            
            const newTask = {
                title: document.getElementById("taskTitle").value,
                description: document.getElementById("taskDesc").value,
                status: document.getElementById("taskStatus").value,
            };

            try {
                // พยายามส่งไป API จริง
                const res = await fetch(API, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(newTask),
                });
                
                if (!res.ok) throw new Error("API not found, using mock data");
                
                e.target.reset();
                loadTasks(); // โหลดใหม่จาก Server

            } catch (error) {
                console.warn("API Error (Preview Mode):", error);
                // Fallback: เพิ่มลง Mock Data เพื่อให้ดูผลลัพธ์ได้
                newTask.id = Date.now();
                mockTasks.push(newTask);
                allTasks = mockTasks; 
                e.target.reset();
                renderTasks(); // Render ใหม่ทันที
            }
        });

        // 2. Load Tasks (Fetch & Calculate)
        async function loadTasks() {
            try {
                const res = await fetch(API);
                if (!res.ok) throw new Error("API not found");
                
                const responseData = await res.json();
                allTasks = responseData.data || []; 
                renderTasks();

            } catch (error) {
                console.warn("Using Mock Data for Preview:", error);
                allTasks = mockTasks; // ใช้ข้อมูลจำลองถ้า Fetch ไม่ได้
                renderTasks();
            }
        }

        // 3. Render Logic (Display & Filter)
        function renderTasks() {
            // คำนวณจำนวนงาน (Summary)
            const countTodo = allTasks.filter(t => t.status === 'To Do').length;
            const countProgress = allTasks.filter(t => t.status === 'In Progress').length;
            const countDone = allTasks.filter(t => t.status === 'Done').length;

            // อัปเดตตัวเลข
            document.getElementById('count-todo').innerText = countTodo;
            document.getElementById('count-progress').innerText = countProgress;
            document.getElementById('count-done').innerText = countDone;

            // กรองข้อมูลตาม Dropdown
            const filterValue = document.getElementById("filterStatus").value;
            const filteredData = filterValue === "All" 
                ? allTasks 
                : allTasks.filter(t => t.status === filterValue);

            // สร้าง HTML
            const container = document.getElementById("taskList");
            
            if (filteredData.length === 0) {
                container.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; color: #999; padding: 2rem;">
                        <i class="fas fa-folder-open" style="font-size: 2rem; margin-bottom: 10px;"></i>
                        <p>No tasks found in this category.</p>
                    </div>
                `;
                return;
            }

            container.innerHTML = filteredData.map((task) => {
                // เลือก Class สีให้ตรงกับ Status
                let borderClass = "border-todo";
                let badgeClass = "badge-todo";
                
                if (task.status === "In Progress") {
                    borderClass = "border-progress";
                    badgeClass = "badge-progress";
                } else if (task.status === "Done") {
                    borderClass = "border-done";
                    badgeClass = "badge-done";
                }

                return `
                    <div class="task-item ${borderClass}">
                        <span class="task-badge ${badgeClass}">${task.status}</span>
                        <div>
                            <h3>${task.title}</h3>
                            <p>${task.description || "-"}</p>
                        </div>
                        <button class="btn-delete" onclick="deleteTask(${task.id})">
                            <i class="fas fa-trash-alt"></i> Delete
                        </button>
                    </div>
                `;
            }).join("");
        }

        // 4. Delete Task Logic
        async function deleteTask(id) {
            if (!confirm("Are you sure you want to delete this task?")) return;

            try {
                const res = await fetch(`${API}/${id}`, { method: "DELETE" });
                if (!res.ok) throw new Error("API not found");
                loadTasks();
            } catch (error) {
                console.warn("API Error (Preview Mode):", error);
                // ลบจาก Mock Data
                mockTasks = mockTasks.filter(t => t.id !== id);
                allTasks = mockTasks;
                renderTasks();
            }
        }
